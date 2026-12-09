# UiMenuEntryIconTestParts

Returned by `ui.menuEntryIcon(entry)`. **column** locates the box allocated
to the supplied entry’s icon, including a reserved empty column. **icon**
locates the actual artwork inside that box when supplied. The mapping
excludes columns belonging to nested entries. Check alignment, rendered
artwork and accessibility on the relevant part.

## API

### Import

```ts
import type { UiMenuEntryIconTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiMenuEntryIconTestParts<Part = Locator> {
  icon: Part
  column: Part
}
```

### Type parameters

| Type parameter | Default | Meaning |
| --- | --- | --- |
| `Part` | `Locator` | Representation of a rendered part in the test runner. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `icon` | `Part` | Locate the actual icon artwork for this entry. |
| `column` | `Part` | Locate the allocated icon box, including reserved space for an absent icon. |

## Usage

See [presentation mappings](presentation-parts.md).
