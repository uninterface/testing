# BrowserControlParts

Backend mappings for browser checks of disclosure triggers, temporal mode and file inputs.

## API

### Import

```ts
import type { BrowserControlParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface BrowserControlParts {
  collapsibleTrigger(scope: Page | Locator, name: string | RegExp): Locator
  temporalMode(
    trigger: Locator,
    value: 'start' | 'bounded',
    label: string,
  ):
    | {
        kind: 'native'
        control: Locator
      }
    | {
        kind: 'menu'
        option: Locator
      }
  fileInputName(root: Locator):
    | {
        kind: 'native'
        control: Locator
      }
    | {
        kind: 'text'
        control: Locator
      }
  fileInput(
    root: Locator,
    clearName: string,
  ): {
    chooser: Locator
    frame: Locator
    focusedFrame: Locator
    clear: Locator
    clearFocus: FocusPaint
  }
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `collapsibleTrigger` | `(scope: Page \| Locator, name: string \| RegExp) => Locator` | Locate the disclosure trigger by accessible name within the supplied scope. |
| `temporalMode` | `(trigger: Locator, value: 'start' \| 'bounded', label: string) => { kind: 'native'; control: Locator } \| { kind: 'menu'; option: Locator }` | Locate the native mode control or the corresponding popup option. |
| `fileInputName` | `(root: Locator) => { kind: 'native'; control: Locator } \| { kind: 'text'; control: Locator }` | Locate the native file input or the rendered file-name text. |
| `fileInput` | `(root: Locator, clearName: string) => { chooser: Locator; frame: Locator; focusedFrame: Locator; clear: Locator; clearFocus:` [`FocusPaint`](browser-presentation.md#focuspaint) `}` | Identify the chooser, visible frame, focused frame, Clear action and focus paint for one rendered file input. |

## Usage

The test performs interaction and checks outcomes.

- `collapsibleTrigger(scope, name)` locates a disclosure trigger by name within
  the supplied page or locator.
- `temporalMode(trigger, value, label)` locates the native control or menu option
  for the `start` or `bounded` temporal mode. The test can select the value on the
  native control or open the popup before clicking its option.
- `fileInputName(root)` locates the native file input, whose selected file names
  are available through `files`, or the text that displays the selected name.
- `fileInput(root, clearName)` locates the native `chooser`, the painted `frame`,
  the `focusedFrame` while it reflects focus within, and the named `clear`
  button. `clearFocus` describes the actual keyboard focus paint shown when
  Clear has focus. Pass it to [expectContainedFocusPaint](browser-presentation.md#expectcontainedfocuspaint).
  The shared test verifies focus, frame geometry and clearing through normal
  keyboard interaction.

Verify that each locator identifies the active rendered part in its scope.
