# UiSelectSourceState

Describes the candidate source state announced by the rendered select independently of field validation.

## API

### Import

```ts
import type { UiSelectSourceState } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export type UiSelectSourceState =
  | 'idle'
  | 'loading'
  | 'refreshing'
  | 'ready'
  | 'error'
```

### Values

| Value | Meaning |
| --- | --- |
| `'idle'` | No candidate read is active and the source is idle. |
| `'loading'` | The source is waiting for its initial result. |
| `'refreshing'` | The source is updating a previous result. |
| `'ready'` | The result is available and can be empty. |
| `'error'` | The candidate read failed. |

## Usage

Check pending or error presentation and retained selection independently.
