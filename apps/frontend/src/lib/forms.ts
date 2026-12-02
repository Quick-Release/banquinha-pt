// Headless Gravity Forms (gq-platform ADR 0009; docs/guides/forms.md in
// @getquick/site): a page's `gravityforms/form` blocks render as plain HTML
// forms that post to the managed /gq/forms/<id> route, which hands them to
// Gravity Forms. The "avise-me" signup on the front page is one.
import type { DesignBlock, DesignBlockRenderer } from "@getquick/content";
import {
  blockFormId,
  clearFormStateCookie,
  findForm,
  GRAVITY_FORMS_BLOCK,
  readFormState,
  renderGravityForm,
  type FormDescriptor,
} from "@getquick/content/forms/astro";

interface FormContext {
  url: URL;
  cookie: string | null;
  /** Response headers: the outcome cookie is cleared once it is shown. */
  headers: Headers;
  /** The page's BCP 47 language (pt-PT). */
  language: string;
  forms: readonly FormDescriptor[] | null | undefined;
  legal?: { roles: ReadonlyArray<{ role: string; url: string; title?: string | null }> } | null;
}

/** Whether any block in the tree is a Gravity Forms form. */
export function hasFormBlock(blocks: readonly DesignBlock[] | null | undefined): boolean {
  return (blocks ?? []).some(
    (block) => block.name === GRAVITY_FORMS_BLOCK || hasFormBlock(block.children),
  );
}

/** Turnstile's public site key, bound to the deployed Worker; none outside workerd. */
export async function turnstileSiteKey(): Promise<string | undefined> {
  if (!import.meta.env.SSR) return undefined;
  const workers = await import("cloudflare:workers").catch(() => null);
  const key = (workers?.env as { TURNSTILE_SITE_KEY?: unknown } | undefined)?.TURNSTILE_SITE_KEY;
  return typeof key === "string" && key.trim() ? key.trim() : undefined;
}

/** The block renderers that turn this page's form blocks into forms. */
export function formRenderers(
  context: FormContext,
  siteKey: string | undefined,
): Record<string, DesignBlockRenderer> {
  // GQ Design's block serializer (getquickBlocksJson) keeps only the
  // attributes of blocks it knows, so a gravityforms/form block can arrive
  // without its formId. gq-content lists a page's descriptors in the order
  // its blocks reference them, so the nth form block without an id is the
  // nth descriptor.
  let position = 0;
  const render: DesignBlockRenderer = (block) => {
    const index = position++;
    const id = blockFormId(block.attributes) ?? context.forms?.[index]?.id ?? 0;
    const descriptor = findForm(context.forms, id);
    const state = descriptor
      ? readFormState({ url: context.url, cookie: context.cookie }, descriptor.id)
      : null;
    if (state) {
      context.headers.append(
        "Set-Cookie",
        clearFormStateCookie(state.formId, { secure: context.url.protocol === "https:" }),
      );
    }
    return renderGravityForm({
      descriptor,
      source: context.url.pathname,
      language: context.language,
      legal: context.legal,
      state,
      turnstile: siteKey ? { siteKey } : null,
      showTitle: block.attributes.title !== false,
      showDescription: block.attributes.description !== false,
    });
  };
  return { [GRAVITY_FORMS_BLOCK]: render };
}
