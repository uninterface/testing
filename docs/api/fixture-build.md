# Fixture builds

`@uninterface/testing/fixture-build` assembles Vue/Vite fixtures for an
explicitly supplied backend. Install Vite `^7.3.7 || ~8.1.6 || ~8.2.4 || ^8.3.3`,
`@vitejs/plugin-vue` `^6.0.0`, and `@uninterface/uninterface` in the environment
running the build. Use a Vue plugin release with a Vite peer that includes your
Vite version. The `6.0.10` plugin supports Vite 7 and 8.

## API

### Import

```ts
import {
  buildFixture,
  createBrowserFixture,
  fixtureBuildConfig,
} from '@uninterface/testing/fixture-build'
import type { FixtureBackend } from '@uninterface/testing/fixture-build'

import { mountCollectionFixture } from '@uninterface/testing/fixtures/collection'
import { mountFileInputFixture } from '@uninterface/testing/fixtures/file-input'
import { createLocaleFixture } from '@uninterface/testing/fixtures/locale'
import { verifyNativeLocale } from '@uninterface/testing/fixtures/locale-dom'
import { mountReferenceFixture } from '@uninterface/testing/fixtures/reference'
import { testReferenceFixture } from '@uninterface/testing/fixtures/reference-playwright'
```

### fixtureBuildConfig

#### Declaration

```ts
export declare function fixtureBuildConfig(
  backend: FixtureBackend,
): InlineConfig
```

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `backend` | [`FixtureBackend`](#fixturebackend) | Backend exported modules and optional Vite hook. |

#### Returns

| Return value | Meaning |
| --- | --- |
| `InlineConfig` | Vite configuration with Vue, the Core icon loader, and resolution of `@uninterface/backend` to the supplied backend. |

### buildFixture

#### Declaration

```ts
export declare function buildFixture(
  options: InlineConfig,
  backend: FixtureBackend,
): ReturnType<typeof import('vite').build>
```

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | `InlineConfig` | Vite options for the fixture entry and bundle. Derive absolute fixture paths from the test module. |
| `backend` | [`FixtureBackend`](#fixturebackend) | Backend exported modules and optional Vite hook. |

#### Returns

| Return value | Meaning |
| --- | --- |
| `ReturnType<typeof import('vite').build>` | Vite’s build result after merging the fixture configuration with the supplied options. Vite errors propagate. |

### FixtureBackend

#### Declaration

```ts
export interface FixtureBackend {
  resolveBackend(subpath: string): string
  backendVite?: () => PluginOption
}
```

#### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `resolveBackend` | `(subpath: string) => string` | Resolve an export to an absolute path or file URL. An empty subpath identifies the package root. |
| `backendVite` | `() => PluginOption` | Optional. Supply the backend's Vite hook when its integration requires it. |

### createBrowserFixture

#### Declaration

```ts
export declare function createBrowserFixture(
  build: (options: InlineConfig) => ReturnType<typeof import('vite').build>,
  entry: URL,
): (page: Page, params?: Record<string, string>) => Promise<void>
```

The fixture entry mounts its own application and can import backend and application styles.
The helper serves the bundled script and stylesheet through Playwright routes
and reuses the bundle when opening pages in the same worker. It verifies that
the opened document uses standards mode for layout.

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `build` | `(options: InlineConfig) => ReturnType<typeof import('vite').build>` | Fixture builder with the selected backend bound. |
| `entry` | `URL` | File URL of the fixture entry. |

#### Returns

| Return value | Meaning |
| --- | --- |
| `(page: Page, params?: Record<string, string>) => Promise<void>` | Opens the page from the in-memory fixture bundle. |

#### Returned function parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `page` | `Page` | Playwright page that will load the temporary fixture. |
| `params` | `Record<string, string>` | Optional query parameters. The fixture can read `location.search` to select a scenario before mounting. |

### File input fixture

Mounts one **Attachment** field and
its file input in an English application. Call it from a browser fixture
entry that imports core and selected backend styles, then open it with
`createBrowserFixture`. The test scopes the backend’s `fileInput` and
`fileInputName` mappings to `[data-file-input-fixture]`, supplies the test file,
viewport and direction, and performs the keyboard actions itself. Pass
`disabled: true` to mount a disabled field editor. See
[`BrowserControlParts`](BrowserControlParts.md).

### mountFileInputFixture

#### Declaration

```ts
export declare function mountFileInputFixture(options?: {
  disabled?: boolean | undefined
}): Promise<void>
```

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | `{ disabled?: boolean }` | Optional. Set `disabled: true` for a disabled file editor. The default is enabled. |

#### Returns

| Return value | Meaning |
| --- | --- |
| `Promise<void>` | Resolves after the application mounts. |

### Collection fixture

Mounts a small in-memory order
collection. It renders a sortable table, an Amount range filter, and a
**Show cards** action. The card presentation keeps the same query and offers
sort and filter panels that adapt to the viewport.

Call it from a browser fixture entry built with `createBrowserFixture`.
The entry imports core and the selected backend's styles, and the test
supplies a viewport and optional `dir` (`ltr` or `rtl`) and `theme`
(`light` or `dark`) query parameters. The backend must support document
color mode. This fixture entry point also requires Vue.

### mountCollectionFixture

#### Declaration

```ts
export declare function mountCollectionFixture(): Promise<void>
```

#### Returns

| Return value | Meaning |
| --- | --- |
| `Promise<void>` | Resolves after the application mounts. |

### Native locale fixture

Call the factory in a backend-owned fixture entry.
The supplied function runs inside the mounted application's Vue setup and
returns a function that reads one translated native message. Export the
returned `mountLocale` and `renderLocale` functions from the fixture entry.

### createLocaleFixture

#### Declaration

```ts
type MountedLocale = {
  message: () => string
  state: () => {
    locale: string
    requestedLocale: string
    formattingLocale: string
    direction: 'ltr' | 'rtl'
    pending: boolean
    error: unknown
    resolved: Readonly<Record<string, string>>
  }
  setLocale(locale: string): Promise<void>
  dispose(): void
}

export declare function createLocaleFixture(
  useNativeMessage: () => () => string,
): {
  mountLocale: (
    locale: string,
    serverHost?: HTMLElement,
  ) => Promise<MountedLocale>
  renderLocale: (locale: string) => Promise<string>
}
```

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `useNativeMessage` | `() => () => string` | Obtain the backend-specific message reader in Vue setup. |

#### Returns

| Field | Type | Meaning |
| --- | --- | --- |
| `mountLocale` | `(locale: string, serverHost?: HTMLElement) => Promise<MountedLocale>` | Mount an app for the requested locale, or hydrate the supplied server host. |
| `renderLocale` | `(locale: string) => Promise<string>` | Return server-rendered HTML for the locale. Requires a server fixture build. |

#### Mounted locale fields

| Field | Type | Meaning |
| --- | --- | --- |
| `message` | `() => string` | Read the currently rendered native message. |
| `state` | `() => { locale: string; requestedLocale: string; formattingLocale: string; direction: "ltr" \| "rtl"; pending: boolean; error: unknown; resolved: Readonly<Record<string, string>> }` | Read current locale state, including the backend’s resolved locale alias. |
| `setLocale` | `(locale: string) => Promise<void>` | Change the locale and wait for Vue to render. |
| `dispose` | `() => void` | Unmount the app and remove its host. |

### verifyNativeLocale

#### Signature

```ts
declare function verifyNativeLocale(
  build: (options: InlineConfig) => ReturnType<typeof import('vite').build>,
  entry: URL,
  traditionalLocale: string,
): Promise<void>
```

Verifies concurrent server
rendering, hydration, locale switching, and isolation across two apps.
Supply the backend's fixture builder and its expected native alias for
`zh-Hant`. The assertion helper uses Node.js and jsdom. The signature describes the values expected by the JavaScript helper.

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `build` | `(options: InlineConfig) => ReturnType<typeof import('vite').build>` | Fixture builder bound to the selected backend. |
| `entry` | `URL` | File URL for the locale fixture entry exporting `mountLocale` and `renderLocale`. |
| `traditionalLocale` | `string` | Expected backend alias for `zh-Hant`. |

#### Returns

| Return value | Meaning |
| --- | --- |
| `Promise<void>` | Resolves after the server rendering, hydration and locale isolation assertions pass. |

### Native reference fixture

Renders the supplied Vue reference
beside a shared Uninterface composition. Both receive the same invalid,
loading, disabled, and source-state switches. Import the selected backend
and core styles in the fixture entry.

### mountReferenceFixture

#### Declaration

```ts
export declare function mountReferenceFixture(native: Component): Promise<void>
```

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `native` | `Component` | Vue reference component receiving the shared scenario state. |

#### Returns

| Return value | Meaning |
| --- | --- |
| `Promise<void>` | Resolves after the comparison application mounts. |

### testReferenceFixture

#### Declaration

```ts
export declare function testReferenceFixture(
  openFixture: ReturnType<typeof createBrowserFixture>,
  adapterMapping: UiTestAdapter,
  options: {
    collapsibleTrigger: BrowserControlParts['collapsibleTrigger']
    nativeCollapsibleTrigger?: BrowserControlParts['collapsibleTrigger']
    nativeModal: boolean
    openNativeModalFixture?: (page: Page) => Promise<void>
    nestedNavigation?: boolean
    verifyLoading?: (page: Page) => Promise<void>
  },
): void
```

Registers portable
Playwright checks and captures comparison screenshots. Supply the
backend's adapter, collapsible trigger locator, and whether it provides a
native modal. Backends can opt in to the nested navigation check and supply
a callback that verifies their own native loading artwork.
Supply `openNativeModalFixture(page)` when the upstream modal needs its own
document styling. The typography comparison opens that fixture in a separate
page in the same browser context and measures the adapter title in the ordinary
comparison fixture.

#### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `openFixture` | `ReturnType<typeof` [`createBrowserFixture`](#createbrowserfixture)`>` | Opens the backend's comparison fixture for a Playwright page. |
| `adapterMapping` | [`UiTestAdapter`](UiTestAdapter.md) | Backend mappings used by the shared checks. |
| `options` | `{ collapsibleTrigger:` [`BrowserControlParts`](BrowserControlParts.md)`['collapsibleTrigger']; nativeCollapsibleTrigger?:` [`BrowserControlParts`](BrowserControlParts.md)`['collapsibleTrigger']; nativeModal: boolean; openNativeModalFixture?: (page: Page) => Promise<void>; nestedNavigation?: boolean; verifyLoading?: (page: Page) => Promise<void> }` | Required reference-fixture wiring and optional checks. |

#### Options fields

| Field | Type | Meaning |
| --- | --- | --- |
| `collapsibleTrigger` | [`BrowserControlParts`](BrowserControlParts.md)`['collapsibleTrigger']` | Locate the backend's actual disclosure trigger. |
| `nativeCollapsibleTrigger` | [`BrowserControlParts`](BrowserControlParts.md)`['collapsibleTrigger']` | Optional. Locate the equivalent native reference trigger. |
| `nativeModal` | `boolean` | Whether the toolkit provides a native modal reference. |
| `openNativeModalFixture` | `(page: Page) => Promise<void>` | Optional. Open a separate fixture with the native modal's document styles. |
| `nestedNavigation` | `boolean` | Optional. Enable the nested navigation reference check. |
| `verifyLoading` | `(page: Page) => Promise<void>` | Optional. Verify toolkit-specific loading artwork. |


#### Returns

| Return value | Meaning |
| --- | --- |
| `void` | Registers the checks with Playwright. The checks and screenshot captures run when Playwright runs the tests. |

## Build an in-memory fixture

```js
import { fileURLToPath } from 'node:url'
import { buildFixture } from '@uninterface/testing/fixture-build'

const backend = {
  resolveBackend: (subpath) =>
    import.meta.resolve(
      subpath ? `@example/adapter/${subpath}` : '@example/adapter',
    ),
}

await buildFixture(
  {
    build: {
      write: false,
      lib: {
        entry: fileURLToPath(new URL('./fixture.ts', import.meta.url)),
        name: 'Fixture',
        formats: ['iife'],
      },
    },
  },
  backend,
)
```

Replace the example package name with the backend installed for the test.
Verify the rendered fixture uses the intended backend's styles and controls.
