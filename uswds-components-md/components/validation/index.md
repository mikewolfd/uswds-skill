---
title: "Validation"
source: "https://designsystem.digital.gov/components/validation/"
final_url: "https://designsystem.digital.gov/components/validation/"
lastmod: "2026-03-25T20:42:30+00:00"
scraped_at: "2026-03-29T21:43:18.066Z"
---
# Validation

Stating validation requirements up front, with live feedback, means users won’t be left guessing.

## About the validation component

**Note:** USWDS testing and research recently uncovered major usability and accessibility issues with this component. Due to these issues, we’re slating it for removal from future versions, and won’t be supporting it after USWDS v3.12.0. To learn more about how we made this decision, you can [read more about this testing and research](https://github.com/uswds/uswds/issues/5750) and [follow the steps we took](https://github.com/uswds/uswds/issues/6155).

**Testing has revealed some issues with this component.** Learn more in the [known issues section](#known-issues) on this page.

## Component preview

### Default

Enter a code

#### Code requirements

-   Use at least one uppercase character
-   Use at least one number

Code  

## Component code

```text
<h3 class="site-preview-heading">Default</h3>
<form class="usa-form">
  <fieldset class="usa-fieldset">
    <legend class="usa-legend usa-legend--large">Enter a code</legend>
    <div class="usa-alert usa-alert--info usa-alert--validation">
      <div class="usa-alert__body">
        <h4 class="usa-alert__heading">Code requirements</h4>
        <ul class="usa-checklist" id="validate-code">
          <li class="usa-checklist__item" data-validator="uppercase">
            Use at least one uppercase character
          </li>
          <li class="usa-checklist__item" data-validator="numerical">
            Use at least one number
          </li>
        </ul>
      </div>
    </div>
    <label class="usa-label" for="code">Code</label>
    <input
      class="usa-input"
      id="code"
      name="code"
      data-validate-uppercase="[A-Z]"
      data-validate-numerical="\d"
      data-validation-element="validate-code"
    />
    <input class="usa-button" type="submit" value="Submit code" />
  </fieldset>
</form>
```

```html
<h3 class="site-preview-heading">Default</h3>
<form class="usa-form">
  <fieldset class="usa-fieldset">
    <legend class="usa-legend usa-legend--large">Enter a code</legend>
    <div class="usa-alert usa-alert--info usa-alert--validation">
      <div class="usa-alert__body">
        <h4 class="usa-alert__heading">Code requirements</h4>
        <ul class="usa-checklist" id="validate-code">
          <li class="usa-checklist__item" data-validator="uppercase">
            Use at least one uppercase character
          </li>
          <li class="usa-checklist__item" data-validator="numerical">
            Use at least one number
          </li>
        </ul>
      </div>
    </div>
    <label class="usa-label" for="code">Code</label>
    <input
      class="usa-input"
      id="code"
      name="code"
      data-validate-uppercase="[A-Z]"
      data-validate-numerical="\d"
      data-validation-element="validate-code"
    />
    <input class="usa-button" type="submit" value="Submit code" />
  </fieldset>
</form>
```

Copy

## Guidance

### When to use the validation component

**Provide helpful validation feedback.** Use the validation component to give immediate feedback on which validation requirements have been successfully met, and which are not completed yet.

### Using the validation component

-   **Validate on the server side as well.** The validation component is intended primarily for usability, not as a robust security solution, since all the validation logic occurs on the client side. The validation should be “mirrored” on the server-side for security purposes.
-   **Connect the input element to your validation checklist.** Set the value of your input’s `data-validation-element` to the `id` of its related `.usa-checklist`. For example, if the `.usa-checklist` element has an `id` of `validate-code`, use `data-validation-element="validate-code"`.
-   **Customize the validation attributes.** For each type of validation you’d like to provide feedback on:
    
    1.  Come up with a custom name for your validator, e.g. `uppercase`. This name shouldn’t have any spaces in it.
    2.  On the appropriate list item in `.usa-checklist`, set the `data-validator` attribute to the name of your custom validator, e.g. `data-validator="uppercase"`. This is the list item that will appear “checked” when the validator’s condition is met.
    3.  On the input element, add an attribute called `data-validate-[validator name]`, where `[validator name]` is the custom name you created in step 1. Define this attribute with a [regular expression](https://regexone.com/) (described on RegexOne) that represents whether the validator’s condition is met. For example, if your custom validator is called `uppercase`, use `data-validate-uppercase="[A-Z]"`.
    
    For reference, you can find the complete implementation of this configuration in the “Component code” accordion panel at the top of this page.
    

#### Validation settings

_This component has no settings._

#### Validation variants

_This component has no variants._

## Known issues

All known issues for validation are tracked in [GitHub](https://github.com/uswds/uswds/issues?q=is%3Aissue+is%3Aopen+label%3A%22Package%3A+Validation%22) . Notable usability issues are tracked below:

-   **Screen reader and screen magnification users did not notice when the validation status changed.** More information on GitHub: [uswds#5642](https://github.com/uswds/uswds/pull/5642)
-   **Some users are confused about the purpose of the validation component.** The component does not match user expectations of how their information should be validated in a form input. More information on GitHub: [uswds#5750](https://github.com/uswds/uswds/pull/5750)

Help fix these issues or add details on GitHub. Don't have an account? Please [join our community](https://designsystem.digital.gov/about/community/) to share feedback and contribute to USWDS.

## Package

-   **Package usage:** `@forward "usa-validation";`
-   **Dependencies:** `usa-form`, `usa-fieldset`, `usa-legend`, `usa-alert`, `usa-checklist`, `usa-label`, `usa-input`, `usa-button`
