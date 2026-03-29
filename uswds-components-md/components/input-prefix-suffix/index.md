---
title: "Input prefix/suffix"
source: "https://designsystem.digital.gov/components/input-prefix-suffix/"
final_url: "https://designsystem.digital.gov/components/input-prefix-suffix/"
lastmod: "2026-03-25T20:42:30+00:00"
scraped_at: "2026-03-29T21:43:16.094Z"
---
# Input prefix/suffix

Use input prefixes and suffixes to show symbols or abbreviations that help users enter the right type of information in a form’s text input.

Passed WCAG 2.1 AA

## Component preview

Credit card number

Credit card number (Error)

Weight, in pounds

lbs.

## Component code

```text
<form class="usa-form">
  <label class="usa-label" for="example-input-prefix">Credit card number</label>
  <div class="usa-input-group">
    <div class="usa-input-prefix" aria-hidden="true">
      <svg aria-hidden="true" role="img" focusable="false" class="usa-icon">
        <use href="/assets/img/sprite.svg#credit_card"></use>
      </svg>
    </div>
    <input
      id="example-input-prefix"
      class="usa-input"
      pattern="[0-9]*"
      inputmode="numeric"
    />
  </div>
  <label class="usa-label" for="example-input-prefix-error"
    >Credit card number (Error)</label
  >
  <div class="usa-input-group usa-input-group--error">
    <div class="usa-input-prefix" aria-hidden="true">
      <svg aria-hidden="true" role="img" focusable="false" class="usa-icon">
        <use href="/assets/img/sprite.svg#credit_card"></use>
      </svg>
    </div>
    <input
      id="example-input-prefix-error"
      class="usa-input"
      pattern="[0-9]*"
      inputmode="numeric"
    />
  </div>
</form>
<form class="usa-form">
  <label class="usa-label" for="example-input-suffix">Weight, in pounds</label>
  <div class="usa-input-group usa-input-group--sm">
    <input
      id="example-input-suffix"
      class="usa-input"
      pattern="[0-9]*"
      inputmode="numeric"
    />
    <div class="usa-input-suffix" aria-hidden="true">lbs.</div>
  </div>
</form>
```

```html
<form class="usa-form">
  <label class="usa-label" for="example-input-prefix">Credit card number</label>
  <div class="usa-input-group">
    <div class="usa-input-prefix" aria-hidden="true">
      <svg aria-hidden="true" role="img" focusable="false" class="usa-icon">
        <use href="/assets/img/sprite.svg#credit_card"></use>
      </svg>
    </div>
    <input
      id="example-input-prefix"
      class="usa-input"
      pattern="[0-9]*"
      inputmode="numeric"
    />
  </div>
  <label class="usa-label" for="example-input-prefix-error"
    >Credit card number (Error)</label
  >
  <div class="usa-input-group usa-input-group--error">
    <div class="usa-input-prefix" aria-hidden="true">
      <svg aria-hidden="true" role="img" focusable="false" class="usa-icon">
        <use href="/assets/img/sprite.svg#credit_card"></use>
      </svg>
    </div>
    <input
      id="example-input-prefix-error"
      class="usa-input"
      pattern="[0-9]*"
      inputmode="numeric"
    />
  </div>
</form>
<form class="usa-form">
  <label class="usa-label" for="example-input-suffix">Weight, in pounds</label>
  <div class="usa-input-group usa-input-group--sm">
    <input
      id="example-input-suffix"
      class="usa-input"
      pattern="[0-9]*"
      inputmode="numeric"
    />
    <div class="usa-input-suffix" aria-hidden="true">lbs.</div>
  </div>
</form>
```

Copy

## Guidance

### When to use the input prefix/suffix component

-   **Highlight the type of information.** Prefixes and suffixes are useful when there’s a commonly understood symbol or abbreviation for the type of information the user needs to enter. Some common examples include units of measurement (like lbs or ft), symbols (like $ or %), or even icons (like showing an eye for password visibility).
    
-   **Input cannot include units.** Use prefixes and suffixes if the input refers to a unit or currency amount (like a length or dollar amount), but the user’s input must include digits only, not units or a currency symbol.
    
-   **Reduce mental load.** Adding a prefix or suffix can help the user more quickly understand what kind of information is requested.
    

### When to consider something else

-   **Open-ended form fields.** If there aren’t specific parameters around the information the user needs to enter, a prefix or suffix may be incorrect. For example, don’t use a $ prefix for a form field asking “What’s a fair resolution?” if the user could enter either “$1,000” or “a full refund” as the answer.
    
-   **Explanation requires additional words.** Don’t use prefixes or suffixes if a symbol or abbreviation is insufficient to convey the meaning. There shouldn’t be any confusion between what type of information a prefix or suffix represents. This is especially true when using icons that could have multiple meanings.
    

### Usability guidance

-   **Follow best practices when using an icon.** If you include an [icon](../icon/index.md) as a prefix or suffix, follow the design system’s icon guidance.
    
-   **Use common abbreviations.** Only use commonly understood abbreviations when indicating a text prefix or suffix. Don’t use the full word.
    

### Accessibility guidance

Test the input prefix/suffix component in your own project.

USWDS tested the input prefix/suffix component for accessibility. You should test your implementation, too.

[Use input prefix/suffix accessibility tests](accessibility-tests/index.md)

-   **Hide from screen readers.** Prefixes and suffixes are hidden from screen readers using `aria-hidden`.
    
-   **Use descriptive labels.** Labels should clearly indicate what type of data to enter since prefixes and suffixes are hidden from screen readers. For example, if you’re requesting someone’s height in inches, you have “in.” appear in a suffix, but your form label should say “Height, in inches.”
    

### Using the input prefix/suffix component

-   **Placement matters.** Place the `.usa-input-prefix` element _before_ the `.usa-input` element, and place the `.usa-input-suffix` element _after_ `.usa-input`. Both elements should be placed inside `.usa-input-group`.
    
-   **Use text or icons.** Input prefixes and suffixes can accept either plain text or [icons](../icon/index.md).
    
-   **Use validation styles.** Place [input validation classes](#component-variants-input-prefix-suffix) on `usa-input-group`.
    

#### Input prefix/suffix settings

_This component has no settings._

#### Input prefix/suffix variants

| Variant | Description |
| --- | --- |
| 
`.usa-input-group--error`

 | 

Displays an input group error state.

 |
| 

`.usa-input-group--success`

 | 

Displays an input group success state.

 |
| 

`.usa-input-group--[width]`

 | 

Displays an input group at a specific width. Accepts `2xs` (5ex), `xs` (9ex), `sm` or `small` (13ex), `md` or `medium` (20ex), `lg` (30ex), `xl` (40ex), and `2xl` (50ex).

 |

## Accessibility test status

The USWDS team did 12 tests based on WCAG 2.1 AA success criteria.

Overview of recent accessibility test results:
| Total tests | 
Passed

 | 

Passed with exceptions

 | 

Conditional

 | 

Failed

 |
| --- | --- | --- | --- | --- |
| 12 | 11 | 0 | 1 | 0 |

Overview of recent accessibility test results:

-   **Passed:** 11
    
-   **Passed with exceptions:** 0
    
-   **Conditional:** 1
    
-   **Failed:** 0
    

Learn more on the [input prefix/suffix accessibility tests page](accessibility-tests/index.md).

## Package

-   **Package usage:** `@forward "usa-input-prefix-suffix";`
-   **Dependencies:** `usa-input`, `usa-icon`
