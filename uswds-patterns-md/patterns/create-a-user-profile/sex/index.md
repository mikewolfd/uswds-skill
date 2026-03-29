---
title: "Sex"
source: "https://designsystem.digital.gov/patterns/create-a-user-profile/sex/"
final_url: "https://designsystem.digital.gov/patterns/create-a-user-profile/sex/"
lastmod: null
scraped_at: "2026-03-29T21:43:32.600Z"
---
# Sex

Help users select their sex.

This helps users to provide sex information.

## About this pattern

Services collect sex information as part of a user profile, to match documents for identity proofing purposes, and to provide biological information in a clinical context.

By [Executive Order](https://www.federalregister.gov/documents/2025/01/30/2025-02090/defending-women-from-gender-ideology-extremism-and-restoring-biological-truth-to-the-federal), “it is the policy of the United States to recognize two sexes, male and female \[…\] ‘Sex’ is not a synonym for and does not include the concept of ‘gender identity.’ \[…\] When administering or enforcing sex-based distinctions, every agency and all Federal employees acting on an official capacity on behalf of their agency shall use the term ‘sex’ and not ‘gender’ in all applicable Federal policies and documents.”

Some states have policies that differ, which may be reflected on state identity documents.

### When to use this pattern

Follow this pattern when you need to ask for a user’s sex as a part of your service. Only ask for sex if you need that information.

### What’s the solution?

Understand why you are collecting this information. When asking for sex information, include only “Male” and “Female” as options.

### Guidance

#### What to do

-   Do determine if you need to collect sex data.
-   Do understand that collecting sex information for identity proofing purposes may be complicated by state identity document approaches.
-   Do provide helper text that explains why you are asking for this data and who it will be shared with.
-   Do provide a controlled vocabulary when collecting sex data (`Male` and `Female`)
-   Do use fieldset and legend to group related radio buttons together, and clear labels and attributes on these form elements.

#### What not to do

-   Do not use the word "gender" when you are asking for sex data.
-   Do not include “prefer not to answer.” If you are considering adding this option, then consider whether the question is needed at all.
-   Do not include `X` as an option when collecting sex data.

#### Pattern preview

Sex Please select your sex from the follwing options. [Why do we ask for sex information?](#sex-data-transparency-statement)

 Male

 Female

#### Pattern code

```text
<form class="usa-form usa-form--large">
  <fieldset class="usa-fieldset">
    <legend class="usa-legend">Sex</legend>
    <span class="usa-hint" id="slabHint">Please select your sex from the follwing options. <a href="#sex-data-transparency-statement" aria-controls="sex-data-transparency-statement" data-open-modal>Why do we ask for sex information?</a></span>
    <div class="usa-radio">
      <input class="usa-radio__input" id="input-male" type="radio" name="sex" value="male" />
      <label class="usa-radio__label" for="input-male">Male</label>
    </div>
    <div class="usa-radio">
      <input class="usa-radio__input" id="input-female" type="radio" name="sex" value="female" />
      <label class="usa-radio__label" for="input-female">Female</label>
    </div>
  </fieldset>
</form>

<div
class="usa-modal"
id="sex-data-transparency-statement"
aria-labelledby="sex-data-transparency-statement-heading"
aria-describedby="sex-data-transparency-statement-description"
>
  <div class="usa-modal__content">
    <div class="usa-modal__main">
      <h4 class="usa-modal__heading" id="sex-data-transparency-statement-heading">
        Why do we ask for [type] information?
      </h4>
      <div class="usa-prose">
        <p id="sex-data-transparency-statement-description">
          Include a description of why your service collects [type] information and how this data will be shared.
        </p>
      </div>
      <div class="usa-modal__footer">
        <button type="button" class="usa-button" data-close-modal>
          Return to the form
        </button>
      </div>
    </div>
    <button
      type="button"
      class="usa-button usa-modal__close"
      aria-label="Close this window"
      data-close-modal
    >
      <svg class="usa-icon" aria-hidden="true" focusable="false" role="img">
        <use href="/assets/img/sprite.svg#close"></use>
      </svg>
    </button>
  </div>
</div>
```

```html
<form class="usa-form usa-form--large">
  <fieldset class="usa-fieldset">
    <legend class="usa-legend">Sex</legend>
    <span class="usa-hint" id="slabHint">Please select your sex from the follwing options. <a href="#sex-data-transparency-statement" aria-controls="sex-data-transparency-statement" data-open-modal>Why do we ask for sex information?</a></span>
    <div class="usa-radio">
      <input class="usa-radio__input" id="input-male" type="radio" name="sex" value="male" />
      <label class="usa-radio__label" for="input-male">Male</label>
    </div>
    <div class="usa-radio">
      <input class="usa-radio__input" id="input-female" type="radio" name="sex" value="female" />
      <label class="usa-radio__label" for="input-female">Female</label>
    </div>
  </fieldset>
</form>

<div
class="usa-modal"
id="sex-data-transparency-statement"
aria-labelledby="sex-data-transparency-statement-heading"
aria-describedby="sex-data-transparency-statement-description"
>
  <div class="usa-modal__content">
    <div class="usa-modal__main">
      <h4 class="usa-modal__heading" id="sex-data-transparency-statement-heading">
        Why do we ask for [type] information?
      </h4>
      <div class="usa-prose">
        <p id="sex-data-transparency-statement-description">
          Include a description of why your service collects [type] information and how this data will be shared.
        </p>
      </div>
      <div class="usa-modal__footer">
        <button type="button" class="usa-button" data-close-modal>
          Return to the form
        </button>
      </div>
    </div>
    <button
      type="button"
      class="usa-button usa-modal__close"
      aria-label="Close this window"
      data-close-modal
    >
      <svg class="usa-icon" aria-hidden="true" focusable="false" role="img">
        <use href="/assets/img/sprite.svg#close"></use>
      </svg>
    </button>
  </div>
</div>
```

Copy

#### Considerations

-   **Confirm you need this information.** As with all personal information, consider whether you need to collect it at all. Clearly explain the reason for asking for the information and what will be done to secure the user’s privacy and safety.
-   **Make sure the data you collect match what’s required by your system.** Be aware that for identity proofing, especially when integrating state information, there may be data that differs from the federal requirements.

#### Accessibility

-   **Customization.** As you customize, make sure you follow [accessibility guidelines for form templates](https://designsystem.digital.gov/templates/form-templates/) and the [accessibility guidelines for form controls](https://designsystem.digital.gov/components/form/).

## Related components, patterns, and templates

-   [Radio buttons](https://designsystem.digital.gov/components/radio-buttons/) component

## References

-   Defending Women from Gender Ideology Extremism And Restoring Biological Truth To The Federal Government (January 20, 2025) Retrieved on January 30, 2025 from [https://www.federalregister.gov/documents/2025/01/30/2025-02090/defending-women-from-gender-ideology-extremism-and-restoring-biological-truth-to-the-federal](https://www.federalregister.gov/documents/2025/01/30/2025-02090/defending-women-from-gender-ideology-extremism-and-restoring-biological-truth-to-the-federal). [Archive of Defending Women EO](https://web.archive.org/web/20250130100632/https://www.federalregister.gov/documents/2025/01/30/2025-02090/defending-women-from-gender-ideology-extremism-and-restoring-biological-truth-to-the-federal)
-   Initial Guidance Regarding President Trump’s Executive Order Defending Women (January 29, 2025) Retrieved on January 30, 2025 from [https://www.opm.gov/media/yvlh1r3i/opm-memo-initial-guidance-regarding-trump-executive-order-defending-women-1-29-2025-final.pdf](https://www.opm.gov/media/yvlh1r3i/opm-memo-initial-guidance-regarding-trump-executive-order-defending-women-1-29-2025-final.pdf). [Archive of initial guidance](https://web.archive.org/web/20250131125317/https://www.opm.gov/media/yvlh1r3i/opm-memo-initial-guidance-regarding-trump-executive-order-defending-women-1-29-2025-final.pdf).

## Disclaimer

Links to nongovernment sources are made for educational or source citation purposes only, and do not represent an endorsement of the organizations by the General Services Administration. The General Services Administration does not assume any responsibility for the content, operation, or policies of other entities’ websites.
