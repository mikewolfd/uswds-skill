---
title: "Select"
source: "https://designsystem.digital.gov/components/select/"
final_url: "https://designsystem.digital.gov/components/select/"
lastmod: "2026-03-25T20:42:30+00:00"
scraped_at: "2026-03-29T21:43:17.095Z"
---
# Select

A select component allows users to choose one option from a temporary modal menu.

Passed WCAG 2.1 AA

## Component preview

Dropdown label \- Select - Option A Option B Option C

## Component code

```text
<form class="usa-form">
  <label class="usa-label" for="options">Dropdown label</label>
  <select class="usa-select" name="options" id="options">
    <option value>- Select -</option>
    <option value="value1">Option A</option>
    <option value="value2">Option B</option>
    <option value="value3">Option C</option>
  </select>
</form>
```

```html
<form class="usa-form">
  <label class="usa-label" for="options">Dropdown label</label>
  <select class="usa-select" name="options" id="options">
    <option value>- Select -</option>
    <option value="value1">Option A</option>
    <option value="value2">Option B</option>
    <option value="value3">Option C</option>
  </select>
</form>
```

Copy

## Guidance

### When to use the select component

-   **Use sparingly.** Use the select component only when a user needs to choose from about seven to 15 possible options and you have limited space to display the options.

### When to consider something else

-   **Fewer than seven options.** Use radio buttons instead.
-   **More than 15 options.** If the list of options is very long, consider using a [combo box](../combo-box/index.md).
-   **Multi-select.** If you need to allow users to choose more than one option at once. Users often don’t understand how to choose multiple items from select elements. Use checkboxes instead.
-   **Site navigation.** Use the navigation components instead.

### Usability guidance

-   **Make sure to test.** Test select menus thoroughly with members of your target audience. Several usability experts suggest they should be the “UI of last resort.” Many users find them confusing and difficult to use.
-   **Avoid dependent options.** Avoid making options in one select menu change based on the input to another. Users often don’t understand how choosing an item in one impacts another.
-   **Use a good default.** When most users will (or should) pick a particular option, make it the default: `<option selected="selected">Default</option>`
-   **Avoid auto-submission.** Don’t use JavaScript to automatically submit the form (or do anything else) when an option is chosen. Offer a “submit” button at the end of the form instead. Users often change their choices multiple times. Auto-submission is also less accessible.

### Accessibility guidance

Test the select component in your own project.

USWDS tested the select component for accessibility. You should test your implementation, too.

[Use select accessibility tests](accessibility-tests/index.md)

-   **Customize form controls accessibly.** If you customize this component, ensure that it continues to meet the [accessibility requirements that apply to all form controls](../form/index.md).
-   **Always use a label.** Make sure your select element has a label. Don’t replace it with the default menu option (for example, removing the “State” label and just having the menu read “Select a state” by default).
-   **Avoid auto-submission.** Don’t use JavaScript to automatically submit the form (or do anything else) when an option is selected. Auto-submission disrupts screen readers because they select each option as they read them.

## Accessibility test status

The USWDS team did 13 tests based on WCAG 2.1 AA success criteria.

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
| 13 | 10 | 0 | 3 | 0 |

Overview of recent accessibility test results:

-   **Passed:** 10
    
-   **Passed with exceptions:** 0
    
-   **Conditional:** 3
    
-   **Failed:** 0
    

Learn more on the [select accessibility tests page](accessibility-tests/index.md).

## Package

-   **Package usage:** `@forward "usa-select";`
-   **Dependencies:** `uswds-fonts`, `usa-icon`, `usa-input`
