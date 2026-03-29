---
title: "Character count"
source: "https://designsystem.digital.gov/components/character-count/"
final_url: "https://designsystem.digital.gov/components/character-count/"
lastmod: "2026-03-25T20:42:30+00:00"
scraped_at: "2026-03-29T21:43:13.094Z"
---
# Character count

Character count helps users know how much text they can enter when there is a limit on the number of characters.

Passed WCAG 2.1 AA

**Testing has revealed some issues with this component.** Learn more in the [known issues section](#known-issues) on this page.

## Component preview

Text input This is an input with a character counter. 

You can enter up to 25 characters

25 characters allowed

25 characters allowed

Textarea This is a textarea with a character counter.

You can enter up to 50 characters

50 characters allowed

50 characters allowed

## Component code

```text
<form class="usa-form">
  <div class="usa-character-count">
    <div class="usa-form-group">
      <label class="usa-label" for="with-hint-input">Text input</label>
      <span id="with-hint-input-hint" class="usa-hint"
        >This is an input with a character counter.</span
      >
      <input
        class="usa-input usa-character-count__field"
        id="with-hint-input"
        maxlength="25"
        name="with-hint-input"
        aria-describedby="with-hint-input-info with-hint-input-hint"
      />
    </div>
    <span id="with-hint-input-info" class="usa-character-count__message"
      >You can enter up to 25 characters</span
    >
  </div>
</form>
<form class="usa-form">
  <div class="usa-character-count">
    <div class="usa-form-group">
      <label class="usa-label" for="with-hint-textarea">Textarea</label>
      <span id="with-hint-textarea-hint" class="usa-hint"
        >This is a textarea with a character counter.</span
      >
      <textarea
        class="usa-textarea usa-character-count__field"
        id="with-hint-textarea"
        maxlength="50"
        name="with-hint-textarea"
        rows="5"
        aria-describedby="with-hint-textarea-info with-hint-textarea-hint"
      ></textarea>
    </div>
    <span id="with-hint-textarea-info" class="usa-character-count__message"
      >You can enter up to 50 characters</span
    >
  </div>
</form>
```

```html
<form class="usa-form">
  <div class="usa-character-count">
    <div class="usa-form-group">
      <label class="usa-label" for="with-hint-input">Text input</label>
      <span id="with-hint-input-hint" class="usa-hint"
        >This is an input with a character counter.</span
      >
      <input
        class="usa-input usa-character-count__field"
        id="with-hint-input"
        maxlength="25"
        name="with-hint-input"
        aria-describedby="with-hint-input-info with-hint-input-hint"
      />
    </div>
    <span id="with-hint-input-info" class="usa-character-count__message"
      >You can enter up to 25 characters</span
    >
  </div>
</form>
<form class="usa-form">
  <div class="usa-character-count">
    <div class="usa-form-group">
      <label class="usa-label" for="with-hint-textarea">Textarea</label>
      <span id="with-hint-textarea-hint" class="usa-hint"
        >This is a textarea with a character counter.</span
      >
      <textarea
        class="usa-textarea usa-character-count__field"
        id="with-hint-textarea"
        maxlength="50"
        name="with-hint-textarea"
        rows="5"
        aria-describedby="with-hint-textarea-info with-hint-textarea-hint"
      ></textarea>
    </div>
    <span id="with-hint-textarea-info" class="usa-character-count__message"
      >You can enter up to 50 characters</span
    >
  </div>
</form>
```

Copy

## Guidance

### When to use the character count component

-   **Brevity is desired.** When users are likely to provide more detail than is needed, and you want to force them to use fewer words. Note: this will likely increase the amount of time it takes users to submit the form because editing requires thinking. In the words of Mark Twain, “I didn’t have time to write a short letter, so I wrote a long one instead.”
-   **Legal requirement.** When there is a legal reason where an entry must be under a certain number of characters.

### When to consider something else

-   **Backend limitations.** If your users keep hitting the character limit imposed by the backend of your service then try to increase the limit rather than use a character count.
-   **Already implied.** If the character length is apparent or implied by the data type (i.e. phone number or zip code).
-   **Exceeding the character limit is highly unlikely.** If the vast majority of users (well over 99%) are very unlikely to run afoul of backend validation, such as an address field that has a database field limit of 250 characters.

### Accessibility guidance

Test the character count component in your own project.

USWDS tested the character count component for accessibility. You should test your implementation, too.

[Use character count accessibility tests](accessibility-tests/index.md)

-   **Associate the character count message to the input.** Use `aria-describedby` on the input to allow the message to be announced to those using screen readers.

### Using the character count component

-   **Add component classes.** The structure should include a base element with the class `usa-character-count`. Inside of that base element there should be an input element (input or textarea) with the class `usa-character-count__field` and an message element (span or div) with the class `usa-character-count__message`.
-   **Add a `maxlength` attribute to the input element.** This will be used as the limit referenced in the message and for validation.
-   **Provide a backup message for environments without JavaScript.** In your markup, add a default message in the `usa-character-count__message` element that refers to the character limit. This will appear in instances when JavaScript does not load.

#### Character count settings

_This component has no settings._

#### Character count variants

_This component has no variants._

## Accessibility test status

The USWDS team did 9 tests based on WCAG 2.1 AA success criteria.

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
| 9 | 7 | 1 | 1 | 0 |

Overview of recent accessibility test results:

-   **Passed:** 7
    
-   **Passed with exceptions:** 1
    
-   **Conditional:** 1
    
-   **Failed:** 0
    

Learn more on the [character count accessibility tests page](accessibility-tests/index.md).

## Known issues

All known issues for character count are tracked in [GitHub](https://github.com/uswds/uswds/issues?q=is%3Aissue+is%3Aopen+label%3A%22Package%3A+Character+count%22) . Notable usability issues are tracked below:

-   **Screen reader and screen magnifier users had trouble recognizing when they exceeded the character count limit.** More information on GitHub: [uswds#5574](https://github.com/uswds/uswds/pull/5574)

Help fix these issues or add details on GitHub. Don't have an account? Please [join our community](https://designsystem.digital.gov/about/community/) to share feedback and contribute to USWDS.

## Package

-   **Package usage:** `@forward "usa-character-count";`
-   **Dependencies:** `uswds-core`
