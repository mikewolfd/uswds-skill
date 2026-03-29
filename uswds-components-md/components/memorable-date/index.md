---
title: "Memorable date"
source: "https://designsystem.digital.gov/components/memorable-date/"
final_url: "https://designsystem.digital.gov/components/memorable-date/"
lastmod: "2026-03-25T20:42:30+00:00"
scraped_at: "2026-03-29T21:43:16.434Z"
---
# Memorable date

A select for month followed by two text fields is the easiest way for users to enter most dates.

Passed WCAG 2.1 AA

**Testing has revealed some issues with this component.** Learn more in the [known issues section](#known-issues) on this page.

## Component preview

Date of Birth For example: January 19 2000

Month \- Select - January February March April May June July August September October November December

Day 

Year 

## Component code

```text
<fieldset class="usa-fieldset">
  <legend class="usa-legend">Date of Birth</legend>
  <span class="usa-hint" id="mdHint">For example: January 19 2000</span>
  <div class="usa-memorable-date">
    <div class="usa-form-group usa-form-group--month usa-form-group--select">
      <label class="usa-label" for="date_of_birth_month">Month</label>
      <select
        class="usa-select"
        id="date_of_birth_month"
        name="date_of_birth_month"
        aria-describedby="mdHint"
      >
        <option value>- Select -</option>
        <option value="1">January</option>
        <option value="2">February</option>
        <option value="3">March</option>
        <option value="4">April</option>
        <option value="5">May</option>
        <option value="6">June</option>
        <option value="7">July</option>
        <option value="8">August</option>
        <option value="9">September</option>
        <option value="10">October</option>
        <option value="11">November</option>
        <option value="12">December</option>
      </select>
    </div>
    <div class="usa-form-group usa-form-group--day">
      <label class="usa-label" for="date_of_birth_day">Day</label>
      <input
        class="usa-input"
        aria-describedby="mdHint"
        id="date_of_birth_day"
        name="date_of_birth_day"
        maxlength="2"
        pattern="[0-9]*"
        inputmode="numeric"
        value=""
      />
    </div>
    <div class="usa-form-group usa-form-group--year">
      <label class="usa-label" for="date_of_birth_year">Year</label>
      <input
        class="usa-input"
        aria-describedby="mdHint"
        id="date_of_birth_year"
        name="date_of_birth_year"
        minlength="4"
        maxlength="4"
        pattern="[0-9]*"
        inputmode="numeric"
        value=""
      />
    </div>
  </div>
</fieldset>
```

```html
<fieldset class="usa-fieldset">
  <legend class="usa-legend">Date of Birth</legend>
  <span class="usa-hint" id="mdHint">For example: January 19 2000</span>
  <div class="usa-memorable-date">
    <div class="usa-form-group usa-form-group--month usa-form-group--select">
      <label class="usa-label" for="date_of_birth_month">Month</label>
      <select
        class="usa-select"
        id="date_of_birth_month"
        name="date_of_birth_month"
        aria-describedby="mdHint"
      >
        <option value>- Select -</option>
        <option value="1">January</option>
        <option value="2">February</option>
        <option value="3">March</option>
        <option value="4">April</option>
        <option value="5">May</option>
        <option value="6">June</option>
        <option value="7">July</option>
        <option value="8">August</option>
        <option value="9">September</option>
        <option value="10">October</option>
        <option value="11">November</option>
        <option value="12">December</option>
      </select>
    </div>
    <div class="usa-form-group usa-form-group--day">
      <label class="usa-label" for="date_of_birth_day">Day</label>
      <input
        class="usa-input"
        aria-describedby="mdHint"
        id="date_of_birth_day"
        name="date_of_birth_day"
        maxlength="2"
        pattern="[0-9]*"
        inputmode="numeric"
        value=""
      />
    </div>
    <div class="usa-form-group usa-form-group--year">
      <label class="usa-label" for="date_of_birth_year">Year</label>
      <input
        class="usa-input"
        aria-describedby="mdHint"
        id="date_of_birth_year"
        name="date_of_birth_year"
        minlength="4"
        maxlength="4"
        pattern="[0-9]*"
        inputmode="numeric"
        value=""
      />
    </div>
  </div>
</fieldset>
```

Copy

## Guidance

### When to use the memorable date component

-   **Appropriate for most dates.** This component is appropriate for most dates.

### When to consider something else

-   **Consider a date picker for scheduling.** If users are trying to schedule something, the [date picker](../date-picker/index.md) might make more sense. Be sure to also provide an option for text entry as well.

### Usability guidance

-   **Label each field.** Be sure each field is properly labeled — some countries enter dates in day, month, year order
-   **Avoid select elements for day or year.** It may be tempting to switch all or some of these text fields to select elements, but these tend to be more difficult to use than text inputs.

### Accessibility guidance

Test the memorable date component in your own project.

USWDS tested the memorable date component for accessibility. You should test your implementation, too.

[Use memorable date accessibility tests](accessibility-tests/index.md)

-   **Follow input guidance.** These text fields should follow the accessibility [guidelines for all text inputs](../text-input/index.md).
-   **Don’t auto-advance focus.** Do not use JavaScript to auto advance the focus from one field to the next. This makes it difficult for keyboard-only users to navigate and correct mistakes.
-   **Use “text” instead of “number” inputs.** Research indicates that [numeric inputs still carry many usability problems](https://technology.blog.gov.uk/2020/02/24/why-the-gov-uk-design-system-team-changed-the-input-type-for-numbers/), according to the gov.uk Technology in Government blog.

### Related

-   [Date of Birth](https://designsystem.digital.gov/patterns/create-a-user-profile/date-of-birth/) pattern
-   [Phone Number](https://designsystem.digital.gov/patterns/create-a-user-profile/phone-number/) pattern
-   [Social Security Number](https://designsystem.digital.gov/patterns/create-a-user-profile/social-security-number/) pattern

### Using the memorable date component

-   The year input is set to accept only a four-digit number while the month and day inputs can accept up to a two-digit number.
-   Always use back-end validation on dates for correctness.

#### Memorable date settings

_This component has no settings._

#### Memorable date variants

_This component has no variants._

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
    

Learn more on the [memorable date accessibility tests page](accessibility-tests/index.md).

## Known issues

All known issues for memorable date are tracked in [GitHub](https://github.com/uswds/uswds/issues?q=is%3Aissue+is%3Aopen+label%3A%22Package%3A+Memorable+date%22) . Notable usability issues are tracked below:

-   **Screen reader users experienced friction understanding formatting requirements for each input.** More information on GitHub: [uswds#5902](https://github.com/uswds/uswds/pull/5902)

Help fix these issues or add details on GitHub. Don't have an account? Please [join our community](https://designsystem.digital.gov/about/community/) to share feedback and contribute to USWDS.

## Package

-   **Package usage:** `@forward "usa-memorable-date";`
-   **Dependencies:** `uswds-fonts`, `usa-form-group`, `usa-input`
