---
title: "Language selector"
source: "https://designsystem.digital.gov/components/language-selector/"
final_url: "https://designsystem.digital.gov/components/language-selector/"
lastmod: "2026-03-25T20:42:30+00:00"
scraped_at: "2026-03-29T21:43:16.181Z"
---
# Language selector

The consistent placement, interface, and behavior of the language selection component allows users to easily find and access content in the language the user is most comfortable in.

Passed WCAG 2.1 AA

## Language selector pattern guidance

For more specific guidance about language selection design patterns, see the [Select a language](https://designsystem.digital.gov/patterns/select-a-language/) pattern family. This pattern family includes several language selection patterns that use this component:

-   [Select between two languages](https://designsystem.digital.gov/patterns/select-a-language/two-languages/)
-   [Select from three or more languages](https://designsystem.digital.gov/patterns/select-a-language/three-or-more-languages/)
-   [Find selected content in other languages](https://designsystem.digital.gov/patterns/select-a-language/selected-content/)

## Language selector with two languages

Allow users to select their preferred language when visiting a website in two languages.

### Guidance

#### When to use the language selector with two languages component

-   **Two languages are available.** Help users find information in their preferred language when equivalent translated content is available in two languages.

#### When to consider something else

-   **Limited translated content is available.** Consider using something else if the entirety of your content is not translated to a second language.

#### Accessibility guidance

-   **There should be enough color contrast between the button, the text inside the button, and the background to ensure readability.**
-   **The language of each page should be identified using the HTML lang attribute** (`<html lang="en">`, for example). Please see [H57: Using the language attribute on the HTML element](https://www.w3.org/WAI/WCAG21/Techniques/html/H57.html).

### Package

-   **Package usage:** `@forward "usa-language-selector";`

## Language selector with three or more languages

Give users the ability to select their preferred language when visiting a website available in three or more languages.

### Guidance

#### When to use the language selector with three or more languages component

-   **Content is available in three or more languages.** Use this component if your site offers equivalent content in three or more languages.

#### When to consider something else

-   **Incomplete content translations.** If your site includes content in three or more languages but the majority of content is not available in each language.

#### Accessibility guidance

-   **There should be enough color contrast between the button, the text inside the button, and the background to ensure readability.**
-   **The language of each page should be identified using the HTML lang attribute (`<html lang="en">`, for example).** Please see [H57: Using the language attribute on the HTML element](https://www.w3.org/WAI/WCAG21/Techniques/html/H57.html).
-   **All logically related items/links must be presented as an HTML unordered list.** Please see [H48: Using ol, ul and dl for lists or groups of links](https://www.w3.org/WAI/WCAG21/Techniques/html/H48.html).
-   **Language links should contain a span element with the lang attribute.** Every language link in the language selector dropdown that is different from content of the current page, should be defined using the lang attribute on a `<span>` tag wrapping the relevant text (e.g., `<span lang="es">Hola</span> means Hello.`). Please see [H58: Using language attributes to identify changes in the human language](https://www.w3.org/WAI/WCAG21/Techniques/html/H58.html).

#### Using the language selector with three or more languages component

-   **The language button uses the `.usa-button` class** and can be customized using the many available [button variants](../button/index.md#component-variants-button).
-   **For the in-header example**, the language button uses the `usa-button--small` variant to match the size of the search button.
-   **The language selector dropdown utilizes the [accordion component](../accordion/index.md)** which is also a dependency in the [header component](../header/index.md) and is used by the navigation dropdowns in all example headers.
-   **Customize the language button as needed for your implementation.**

### Package

-   **Package usage:** `@forward "usa-language-selector";`

## Language selector unstyled

Use the unstyled version of the language button if your implementation calls for a link, or must be placed in a secondary navigation section with other links.

### Guidance

#### When to use the language selector unstyled component

-   **Limited space.** The unstyled version of the language button is good solution if you have limited space in your area of placement.
-   **Secondary navigation.** You may also use it in a secondary or maintenance navigation section as long as the navigation remains visible on desktop and mobile.

#### When to consider something else

-   **Button groupings.** Consider using a styled language button if your area of placement contains other buttons.

#### Accessibility guidance

-   **There should be enough color contrast between the text of the link and the background to ensure readability.**
-   **Provide a visual element that shows when the text is a link.** For example, permanently underline text or when hovering.
-   **The language of each page should be identified using the HTML lang attribute (`<html lang="en">`, for example).** Please see [H57: Using the language attribute on the HTML element](https://www.w3.org/WAI/WCAG21/Techniques/html/H57.html).
-   **All logically related items/links must be presented as an HTML unordered list.** Please see [H48: Using ol, ul and dl for lists or groups of links](https://www.w3.org/WAI/WCAG21/Techniques/html/H48.html).
-   **Language links should contain a span element with the lang attribute.** Every language link in the language selector dropdown, that is different from content of the current page, should be defined using the lang attribute on a `<span>` tag wrapping the relevant text (e.g., `<span lang="es">Hola</span> means Hello.`). Please see [H58: Using language attributes to identify changes in the human language](https://www.w3.org/WAI/WCAG21/Techniques/html/H58.html).

#### Using the language selector unstyled component

-   **The unstyled language button utilizes the [unstyled button class](../button/index.md#button-preview) and is easy to implement or customize further.**

### Package

-   **Package usage:** `@forward "usa-language-selector";`
