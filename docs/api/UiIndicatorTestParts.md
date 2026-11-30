# UiIndicatorTestParts

Public type from `@uninterface/testing/playwright`, returned by
`ui.indicator(indicator)`.

| Member | Rendered part |
| --- | --- |
| `marker: Locator` | The visual dot or count. Inspect count text and accessibility attributes here. |
| `surface: Locator` | The element that paints the dot or count. Use its bounds for alignment checks. |

Both locators resolve against the live indicator. They match nothing when the
indicator omits the marker. Use a visibility assertion for hidden states.
Check the host's accessible description and focus through its own locator.

[Presentation mappings](presentation-parts.md) · [Adapter contract](../adapter-contract.md#indicator-inspection)
