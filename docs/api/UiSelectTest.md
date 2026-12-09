# UiSelectTest

A Playwright harness for operating a rendered select and verifying candidate-source presentation.

## API

### Import

```ts
import type { UiSelectTest } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiSelectTest {
  readonly control: Locator
  isNative(): Promise<boolean>
  open(): Promise<void>
  popupSurface(): Promise<Locator>
  candidates(): Promise<Locator>
  choose(choice: { key: string; verifyLabel?: boolean }): Promise<void>
  expectLabel(label: string): Promise<void>
  expectAccessibleSelectedLabel(label: string): Promise<void>
  expectSourceState(state: UiSelectSourceState): Promise<void>
  expectLoading(label?: string): Promise<void>
  expectStatus(
    message: string,
    label: string,
    inspectPopup?: boolean,
  ): Promise<void>
  expectPlaceholderHidden(label: string): Promise<void>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `control` | `Locator` | Read-only. Locator for the semantic control used by the harness. |
| `isNative` | `() => Promise<boolean>` | Reports the verified interaction model. |
| `open` | `() => Promise<void>` | Opens a composite picker with a normal click; waits for expanded state and visible owned popup. Rejects native popup inspection. |
| `popupSurface` | `() => Promise<Locator>` | Returns the one visible, owned popup surface of an already open composite picker. Rejects native popup inspection. |
| `candidates` | `() => Promise<Locator>` | Returns owned rendered options; opens composite pickers. Native options are DOM observations. |
| `choose` | `(choice: { key: string; verifyLabel?: boolean }) => Promise<void>` | Uses the exact key, checks availability, and performs a real interaction. By default, verifies that the selected display matches the option text. Pass `verifyLabel: false` when the displays intentionally differ, then assert the expected display or stored value. |
| `expectLabel` | `(label: string) => Promise<void>` | Waits for displayed selected/placeholder text. |
| `expectAccessibleSelectedLabel` | `(label: string) => Promise<void>` | Verifies the canonical label for a native selection or a composite selection with custom value content. |
| `expectSourceState` | `(state:` [`UiSelectSourceState`](UiSelectSourceState.md)`) => Promise<void>` | Waits for source-state annotation; loading and refreshing also require semantic busy state. |
| `expectLoading` | `(label?: string) => Promise<void>` | Checks pending state, busy semantics and actual popup or option status. Pass a label to verify the retained value. |
| `expectStatus` | `(message: string, label: string, inspectPopup?: boolean) => Promise<void>` | Checks the associated announcement, retained label and status presentation. `inspectPopup` defaults to `true`. Pass `false` to permit a closed lazy composite popup. |
| `expectPlaceholderHidden` | `(label: string) => Promise<void>` | Checks hidden native placeholder or absence from composite candidates. |

## Usage

See [`UiSelectSourceState`](UiSelectSourceState.md) for the source-state values.

## Ownership and verification

Backend mappings own target, selection and popup resolution. Toolkit loading text is read from its announcement, not imposed by shared code. The harness does not wait for unrelated operations or animations. Native `candidates()` does not inspect an OS popup. Verify saved business data independently: duplicate labels cannot prove stored-key correctness from label assertions alone.
