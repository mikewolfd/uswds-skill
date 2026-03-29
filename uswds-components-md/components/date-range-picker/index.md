---
title: "Date range picker"
source: "https://designsystem.digital.gov/components/date-range-picker/"
final_url: "https://designsystem.digital.gov/components/date-range-picker/"
lastmod: "2026-03-25T20:42:30+00:00"
scraped_at: "2026-03-29T21:43:13.674Z"
---
# Date range picker

A date range picker helps users select a range between two dates.

Passed WCAG 2.1 AA

**Testing has revealed some issues with this component.** Learn more in the [known issues section](#known-issues) on this page.

## Component preview

Event start date

mm/dd/yyyy

Event end date

mm/dd/yyyy

## Component code

```text
<div class="usa-date-range-picker">
  <div class="usa-form-group">
    <label class="usa-label" id="event-date-start-label" for="event-date-start"
      >Event start date</label
    >
    <div class="usa-hint" id="event-date-start-hint">mm/dd/yyyy</div>
    <div class="usa-date-picker">
      <input
        class="usa-input"
        id="event-date-start"
        name="event-date-start"
        aria-labelledby="event-date-start-label"
        aria-describedby="event-date-start-hint"
      />
    </div>
  </div>
  <div class="usa-form-group">
    <label class="usa-label" id="event-date-end-label" for="event-date-end"
      >Event end date</label
    >
    <div class="usa-hint" id="event-date-end-hint">mm/dd/yyyy</div>
    <div class="usa-date-picker">
      <input
        class="usa-input"
        id="event-date-end"
        name="event-date-end"
        aria-labelledby="event-date-end-label"
        aria-describedby="event-date-end-hint"
      />
    </div>
  </div>
</div>
```

```html
<div class="usa-date-range-picker">
  <div class="usa-form-group">
    <label class="usa-label" id="event-date-start-label" for="event-date-start"
      >Event start date</label
    >
    <div class="usa-hint" id="event-date-start-hint">mm/dd/yyyy</div>
    <div class="usa-date-picker">
      <input
        class="usa-input"
        id="event-date-start"
        name="event-date-start"
        aria-labelledby="event-date-start-label"
        aria-describedby="event-date-start-hint"
      />
    </div>
  </div>
  <div class="usa-form-group">
    <label class="usa-label" id="event-date-end-label" for="event-date-end"
      >Event end date</label
    >
    <div class="usa-hint" id="event-date-end-hint">mm/dd/yyyy</div>
    <div class="usa-date-picker">
      <input
        class="usa-input"
        id="event-date-end"
        name="event-date-end"
        aria-labelledby="event-date-end-label"
        aria-describedby="event-date-end-hint"
      />
    </div>
  </div>
</div>
```

Copy

## Guidance

### When to use the date range picker component

-   **Scheduling.** When users need to schedule or record an event and benefit from the context of a calendar.
-   **When the day of the week is important.** When knowing the day of the week helps users choose a specific date.

### When to consider something else

-   **When the day of the week is irrelevant.** If there’s no benefit to knowing the day of the week for a date or range, consider [memorable date](../memorable-date/index.md) fields.

### Usability guidance

-   **Describe the date format.** Provide a hint of `mm/dd/yyyy` to help users enter the proper date format if they opt not to use the date picker.
-   **Always allow a user to type in the date manually.** Usability testing suggests some people prefer manually typing the date rather than using the calendar picker. Whenever possible, keep the keyboard active so people can enter in the date information without having to use the picker.

### Accessibility guidance

Test the date range picker component in your own project.

USWDS tested the date range picker component for accessibility. You should test your implementation, too.

[Use date range picker accessibility tests](accessibility-tests/index.md)

-   **Customize form controls accessibly.** If you customize this component, ensure that it continues to meet the [accessibility requirements that apply to all form controls](../form/index.md).
-   **Avoid auto-submission.** Don’t use JavaScript to automatically submit the form (or do anything else) when an option is selected. Auto-submission disrupts screen readers because they select each option as they read them.

### Using the date range picker component

-   **Properties.** The following properties modify component functionality. These properties can be set or adjusted at any time before or after initialization in order to have an effect.
    
    | Property | Element | Description |
    | --- | --- | --- |
    | 
    `data-min-date`
    
     | 
    
    .usa-date-range-picker
    
     | 
    
    The date range picker will not allow a date selection before this date. The date should be in the format `YYYY-MM-DD`. Typing in an earlier date will cause native form validation error. A default min date or `0000-01-01` is used as a default.
    
     |
    | 
    
    `data-max-date`
    
     | 
    
    .usa-date-range-picker
    
     | 
    
    The date range picker will not allow a date selection after this date. The date should be in the format `YYYY-MM-DD`. Typing in an later date will cause native form validation error. There is no default maximum date.
    
     |
    
-   **Initialization properties.** The following properties update the component during initialization. These properties must be set before the component is initialized in order to have an effect.
    
    | Property | Element | Description |
    | --- | --- | --- |
    | 
    `required`
    
     | 
    
    input
    
     | 
    
    The date picker component will be required in terms of native form validation.
    
     |
    | 
    
    `disabled`
    
     | 
    
    input
    
     | 
    
    The date picker component will be disabled/readonly. You can re-enable by executing the enable procedure on the component.
    
     |
    | 
    
    `data-default-value`
    
     | 
    
    .usa-date-picker
    
     | 
    
    The date picker input will set this value if it is a valid date. The date should be in the format `YYYY-MM-DD`.
    
     |
    
-   **Procedures.** The following static procedures update the component after initialization. These are in addition to the primary methods referenced in the [JS customization documentation](https://designsystem.digital.gov/documentation/developers/#js-customization).
    
    | Procedure | Parameters | Description |
    | --- | --- | --- |
    | 
    `enable`
    
     | 
    
    .usa-date-picker element
    
     | 
    
    The date picker component will be enabled.
    
     |
    | 
    
    `disable`
    
     | 
    
    .usa-date-picker element
    
     | 
    
    The date picker component will be disabled / read-only.
    
     |
    

#### Date range picker settings

_This component has no settings._

#### Date range picker variants

_This component has no variants._

## Accessibility test status

The USWDS team did 16 tests based on WCAG 2.1 AA success criteria.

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
| 16 | 13 | 1 | 2 | 0 |

Overview of recent accessibility test results:

-   **Passed:** 13
    
-   **Passed with exceptions:** 1
    
-   **Conditional:** 2
    
-   **Failed:** 0
    

Learn more on the [date range picker accessibility tests page](accessibility-tests/index.md).

## Known issues

All known issues for date range picker are tracked in [GitHub](https://github.com/uswds/uswds/issues?q=is%3Aissue+is%3Aopen+label%3A%22Package%3A+date+picker%22) . Notable usability issues are tracked below:

-   **Users had trouble correctly typing dates in the input field.** More information on GitHub: [uswds#5534](https://github.com/uswds/uswds/pull/5534)

Help fix these issues or add details on GitHub. Don't have an account? Please [join our community](https://designsystem.digital.gov/about/community/) to share feedback and contribute to USWDS.

## Package

-   **Package usage:** `@forward "usa-date-range-picker";`
-   **Dependencies:** `usa-date-picker`
