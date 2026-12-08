# Internationalization and RTL

## Goal

The product should read and lay out correctly in every language it claims to
support, including right-to-left languages and locales with different number,
date, and plural rules.

## First rule: treat language as data, not as layout

Keep translated text separate from markup, and never build sentences by
concatenating fragments. Word order, length, and direction change between
languages, so the layout must follow the content rather than the other way
around.

## Text and messages

- Store user-facing strings in a translation source; use stable keys instead of
  source English as the key.
- Use ICU MessageFormat for interpolation, `plural`, `select`, and
  `selectordinal` instead of manual string building.
- Never concatenate sentence fragments. A translator needs the whole sentence
  and its placeholders.
- Name placeholders by meaning (`{count}`, `{name}`) and keep them typed.
- Do not translate product names, code identifiers, file paths, or commands.
- Allow for text expansion; short English labels often grow in other languages.
- Give translators context: where the string appears and what it controls.
- Fall back to the source locale explicitly. Never render a raw key to users.

## Formatting with `Intl`

- Format numbers with `Intl.NumberFormat`; do not hand-insert separators or
  convert digits.
- Format currency with `style: "currency"` and the ISO code. Symbol position
  and spacing vary by locale.
- Format dates and times with `Intl.DateTimeFormat` and an explicit locale and
  `timeZone`. A bare `toLocaleString()` depends on the runtime and breaks
  server/client consistency.
- Use `Intl.RelativeTimeFormat` for "3 days ago" style copy.
- Use `Intl.ListFormat` for natural lists with the right conjunction.
- Sort with `Intl.Collator`, including `numeric` when ordering numbered names.
- Select plural forms with `Intl.PluralRules` or ICU. Categories vary: Arabic
  uses `zero`, `one`, `two`, `few`, `many`, and `other`; Polish distinguishes
  `few` and `many`; Japanese uses `other`.
- Convert case with `toLocaleLowerCase(locale)` / `toLocaleUpperCase(locale)`
  where locale rules matter, such as Turkish dotted and dotless i.

## Locale routing and document language

- Put the locale in the URL. It is shareable, cacheable, and indexable, and it
  keeps server and client on the same locale.
- Set `lang` on `<html>` to the page's actual language using a BCP 47 tag.
- Set `dir="rtl"` on `<html>` for right-to-left locales such as Arabic, Hebrew,
  Persian, Urdu, Pashto, Sindhi, Uyghur, and Yiddish.
- Set `lang` on inline spans that contain a different language, so assistive
  technology pronounces them correctly.
- Resolve the locale on the server. Do not rely on `navigator.language` alone,
  and do not let the server and client disagree, or hydration will mismatch.
- Coordinate locale URLs with `hreflang` as described in
  [seo-metadata.md](seo-metadata.md).

## Framework notes

- SvelteKit: use `%lang%` in `src/app.html` and replace it in the `handle` hook
  with `transformPageChunk`; set `dir` through the same transform.
- Angular: mark templates with `i18n` and use `$localize` for strings in code.
  `$localize` does not support ICU expressions, so keep ICU messages in
  templates with an `i18n` marker, and configure locales in `angular.json`.
- Next.js, React, and Vue: follow the project's routing and head mechanism, and
  keep one locale source of truth for server rendering and the client.

## RTL layout

- Prefer logical properties: `margin-inline`, `padding-inline`, `inset-inline`,
  `border-inline`, and `text-align: start` or `end`.
- Avoid `left` and `right` for layout spacing and positioning; use
  `inline-start` and `inline-end`.
- Flexbox and grid follow the writing direction. Do not hardcode `row-reverse`
  to simulate RTL.
- Mirror directional icons such as back and forward arrows, undo and redo, and
  progress indicators. Do not mirror logos, media controls, clocks, checkmarks,
  or numbers.
- `transform`, `box-shadow`, and `background-position` offsets are physical.
  Override them with `:dir(rtl)` when the visual meaning must flip.
- Check fixed positioning, scrollbars, and gutters in both directions.

## Bidirectional text

- Wrap user-generated content in `<bdi>` or `dir="auto"` so one message cannot
  change the direction of the surrounding page.
- Use `dir="auto"` for names, search results, and mixed-language messages.
- Keep email, URL, phone, and code inputs `dir="ltr"` inside an RTL interface,
  and align them deliberately.
- Use `unicode-bidi: isolate` for inline fragments instead of inserting manual
  direction marks.
- Test strings that begin or end with punctuation, numbers, and emoji.

## Forms and input

- Do not assume name order; use neutral labels such as given name and family
  name.
- Postal codes, phone numbers, and addresses vary. Do not hardcode one country's
  format as universal validation.
- Accept local digits where users type them, and normalize at the boundary.
- Localize validation messages and keep them associated with their fields.
- Preserve the chosen locale when navigating or submitting.

## Content and design

- Do not embed text in images. Provide localized alt text and captions.
- Plan for significant text expansion; avoid fixed-width buttons and single-line
  labels that cannot wrap.
- Avoid `text-transform: uppercase` for languages without case, and check that
  letter spacing does not break connected scripts.
- Choose fonts with the required glyph coverage, and test Arabic and Hebrew
  shaping rather than assuming a Latin font works.
- Use locale-appropriate examples in placeholders and documentation.

## Testing

- Test with a real RTL locale, not only a manual `dir="rtl"` toggle.
- Pseudo-localize to expose hardcoded strings, truncation, and layout that only
  fits English.
- Check numbers, dates, currencies, and plurals in locales with different rules,
  such as Arabic, Polish, Russian, and Japanese.
- Inspect the rendered UI for truncation, icon direction, alignment, and mixed
  bidirectional text.
- Verify `lang` and `dir` in the served HTML, not only in the source files.
- Check keyboard order and screen-reader language switching.

## Anti-patterns

- Building sentences by concatenating translated fragments.
- Using English display text as the translation key.
- Formatting with the runtime default locale or time zone.
- Hardcoding `$`, comma grouping, 12-hour time, or `MM/DD/YYYY`.
- Using `margin-left` and `margin-right` for all spacing.
- Mirroring logos and media controls along with directional icons.
- Hardcoding `dir="rtl"` on a component instead of deriving it from the locale.
- Fixed-width buttons that clip longer translations.
- Shipping untranslated validation errors or raw message keys.
- Assuming every locale has only `one` and `other` plural forms.

## Review checklist

- [ ] All user-facing strings come from a translation source.
- [ ] Messages use ICU; no sentence is assembled from fragments.
- [ ] Numbers, currencies, dates, and lists use `Intl` with an explicit locale.
- [ ] Plurals and ordinals follow `Intl.PluralRules` or ICU rules.
- [ ] `<html lang>` and `dir` match the rendered locale.
- [ ] The locale is in the URL and consistent between server and client.
- [ ] Layout uses logical properties, and RTL was checked rather than assumed.
- [ ] Directional icons mirror; non-directional icons do not.
- [ ] User content is isolated with `<bdi>` or `dir="auto"`.
- [ ] The longest and RTL locales were tested for truncation and bidi.
