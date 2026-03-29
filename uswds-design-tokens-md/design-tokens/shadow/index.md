---
title: "Shadow"
source: "https://designsystem.digital.gov/design-tokens/shadow/"
final_url: "https://designsystem.digital.gov/design-tokens/shadow/"
lastmod: null
scraped_at: "2026-03-29T21:43:24.778Z"
---
# Shadow

Often used to indicate elevation, shadow tokens determine the size of a drop shadow (or `box-shadow`) around an item.

## Shadow tokens

Output values are shown in `px` below but are output in `rem` in the final CSS, based on the base font size in your project settings.

| Token | Example | Value |
| --- | --- | --- |
| `'none'` | 
 | none |
| `1` | 

 | 0 1px 4px 0 rgba(0, 0, 0, 0.1) |
| `2` | 

 | 0 4px 8px 0 rgba(0, 0, 0, 0.1) |
| `3` | 

 | 0 8px 16px 0 rgba(0, 0, 0, 0.1) |
| `4` | 

 | 0 12px 24px 0 rgba(0, 0, 0, 0.1) |
| `5` | 

 | 0 16px 32px 0 rgba(0, 0, 0, 0.1) |

## Using shadow tokens

Your context and coding style determine how you access USWDS shadow tokens in code.

| Context | Usage | Example |
| --- | --- | --- |
| function | shadow([shadow](https://designsystem.digital.gov/design-tokens/shadow/)) | box-shadow: shadow(`2`) |
| mixin | u-shadow([shadow](https://designsystem.digital.gov/design-tokens/shadow/)) | @include u-shadow(`2`)  
 |
| setting | [shadow](https://designsystem.digital.gov/design-tokens/shadow/) | $theme-subnav-shadow: `2` |
| utility | .shadow-[shadow](https://designsystem.digital.gov/design-tokens/shadow/) | .shadow-`2` |
