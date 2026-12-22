# Shared

Types:

- <code><a href="./src/resources/shared.ts">DeviceCarrier</a></code>
- <code><a href="./src/resources/shared.ts">DeviceIdentifiers</a></code>
- <code><a href="./src/resources/shared.ts">DeviceSpec</a></code>
- <code><a href="./src/resources/shared.ts">Location</a></code>
- <code><a href="./src/resources/shared.ts">Meta</a></code>
- <code><a href="./src/resources/shared.ts">Pagination</a></code>
- <code><a href="./src/resources/shared.ts">PaginationMeta</a></code>
- <code><a href="./src/resources/shared.ts">PermissionSet</a></code>
- <code><a href="./src/resources/shared.ts">Socks5ProxyConfig</a></code>

# AI

## Models

Types:

- <code><a href="./src/resources/ai/models.ts">ModelListResponse</a></code>

Methods:

- <code title="get /ai/models">client.ai.models.<a href="./src/resources/ai/models.ts">list</a>() -> ModelListResponse</code>

## Chat

### Completions

Types:

- <code><a href="./src/resources/ai/chat/completions.ts">LlmProxyRequest</a></code>
- <code><a href="./src/resources/ai/chat/completions.ts">LlmProxyResponse</a></code>

Methods:

- <code title="post /ai/chat/completions">client.ai.chat.completions.<a href="./src/resources/ai/chat/completions.ts">create</a>({ ...params }) -> LlmProxyResponse</code>

# Apps

Types:

- <code><a href="./src/resources/apps.ts">AppRetrieveResponse</a></code>
- <code><a href="./src/resources/apps.ts">AppListResponse</a></code>
- <code><a href="./src/resources/apps.ts">AppDeleteResponse</a></code>
- <code><a href="./src/resources/apps.ts">AppConfirmUploadResponse</a></code>
- <code><a href="./src/resources/apps.ts">AppCreateSignedUploadURLResponse</a></code>
- <code><a href="./src/resources/apps.ts">AppListVersionsResponse</a></code>
- <code><a href="./src/resources/apps.ts">AppMarkFailedResponse</a></code>
- <code><a href="./src/resources/apps.ts">AppStorageUsageResponse</a></code>

Methods:

- <code title="get /apps/{id}">client.apps.<a href="./src/resources/apps.ts">retrieve</a>(id) -> AppRetrieveResponse</code>
- <code title="get /apps">client.apps.<a href="./src/resources/apps.ts">list</a>({ ...params }) -> AppListResponse</code>
- <code title="delete /apps/{id}">client.apps.<a href="./src/resources/apps.ts">delete</a>(id) -> AppDeleteResponse</code>
- <code title="post /apps/{id}/confirm-upload">client.apps.<a href="./src/resources/apps.ts">confirmUpload</a>(id) -> AppConfirmUploadResponse</code>
- <code title="post /apps/create-signed-upload-url">client.apps.<a href="./src/resources/apps.ts">createSignedUploadURL</a>({ ...params }) -> AppCreateSignedUploadURLResponse</code>
- <code title="get /apps/{id}/versions">client.apps.<a href="./src/resources/apps.ts">listVersions</a>(id) -> AppListVersionsResponse</code>
- <code title="post /apps/{id}/mark-failed">client.apps.<a href="./src/resources/apps.ts">markFailed</a>(id) -> AppMarkFailedResponse</code>
- <code title="get /apps/storage-usage">client.apps.<a href="./src/resources/apps.ts">storageUsage</a>() -> AppStorageUsageResponse</code>

# Commerce

Types:

- <code><a href="./src/resources/commerce.ts">CommerceBalanceResponse</a></code>
- <code><a href="./src/resources/commerce.ts">CommerceCatalogResponse</a></code>
- <code><a href="./src/resources/commerce.ts">CommerceDevicesResponse</a></code>

Methods:

- <code title="get /commerce/balance">client.commerce.<a href="./src/resources/commerce.ts">balance</a>() -> CommerceBalanceResponse</code>
- <code title="get /commerce/catalog">client.commerce.<a href="./src/resources/commerce.ts">catalog</a>({ ...params }) -> CommerceCatalogResponse</code>
- <code title="get /commerce/devices">client.commerce.<a href="./src/resources/commerce.ts">devices</a>() -> CommerceDevicesResponse</code>

# Credentials

Types:

- <code><a href="./src/resources/credentials/credentials.ts">CredentialRetrieveResponse</a></code>
- <code><a href="./src/resources/credentials/credentials.ts">CredentialListResponse</a></code>
- <code><a href="./src/resources/credentials/credentials.ts">CredentialRetrieveFieldResponse</a></code>

Methods:

- <code title="get /credentials/{credentialId}">client.credentials.<a href="./src/resources/credentials/credentials.ts">retrieve</a>(credentialID) -> CredentialRetrieveResponse</code>
- <code title="get /credentials">client.credentials.<a href="./src/resources/credentials/credentials.ts">list</a>({ ...params }) -> CredentialListResponse</code>
- <code title="get /credentials/{credentialId}/fields/{fieldType}">client.credentials.<a href="./src/resources/credentials/credentials.ts">retrieveField</a>(fieldType, { ...params }) -> CredentialRetrieveFieldResponse</code>

## Packages

Types:

- <code><a href="./src/resources/credentials/packages/packages.ts">PackageCreateResponse</a></code>
- <code><a href="./src/resources/credentials/packages/packages.ts">PackageListResponse</a></code>
- <code><a href="./src/resources/credentials/packages/packages.ts">PackageListAllResponse</a></code>

Methods:

- <code title="post /credentials/packages">client.credentials.packages.<a href="./src/resources/credentials/packages/packages.ts">create</a>({ ...params }) -> PackageCreateResponse</code>
- <code title="get /credentials/packages/{packageName}">client.credentials.packages.<a href="./src/resources/credentials/packages/packages.ts">list</a>(packageName) -> PackageListResponse</code>
- <code title="get /credentials/packages">client.credentials.packages.<a href="./src/resources/credentials/packages/packages.ts">listAll</a>() -> PackageListAllResponse</code>

### Credentials

Types:

- <code><a href="./src/resources/credentials/packages/credentials/credentials.ts">CredentialCreateResponse</a></code>
- <code><a href="./src/resources/credentials/packages/credentials/credentials.ts">CredentialUpdateResponse</a></code>
- <code><a href="./src/resources/credentials/packages/credentials/credentials.ts">CredentialDeleteResponse</a></code>

Methods:

- <code title="post /credentials/packages/{packageName}">client.credentials.packages.credentials.<a href="./src/resources/credentials/packages/credentials/credentials.ts">create</a>(packageName, { ...params }) -> CredentialCreateResponse</code>
- <code title="patch /credentials/packages/{packageName}/credentials/{credentialName}">client.credentials.packages.credentials.<a href="./src/resources/credentials/packages/credentials/credentials.ts">update</a>(credentialName, { ...params }) -> CredentialUpdateResponse</code>
- <code title="delete /credentials/packages/{packageName}/credentials/{credentialName}">client.credentials.packages.credentials.<a href="./src/resources/credentials/packages/credentials/credentials.ts">delete</a>(credentialName, { ...params }) -> CredentialDeleteResponse</code>

#### Fields

Types:

- <code><a href="./src/resources/credentials/packages/credentials/fields.ts">FieldCreateResponse</a></code>
- <code><a href="./src/resources/credentials/packages/credentials/fields.ts">FieldUpdateResponse</a></code>
- <code><a href="./src/resources/credentials/packages/credentials/fields.ts">FieldDeleteResponse</a></code>

Methods:

- <code title="post /credentials/packages/{packageName}/credentials/{credentialName}/fields">client.credentials.packages.credentials.fields.<a href="./src/resources/credentials/packages/credentials/fields.ts">create</a>(credentialName, { ...params }) -> FieldCreateResponse</code>
- <code title="patch /credentials/packages/{packageName}/credentials/{credentialName}/fields/{fieldType}">client.credentials.packages.credentials.fields.<a href="./src/resources/credentials/packages/credentials/fields.ts">update</a>(fieldType, { ...params }) -> FieldUpdateResponse</code>
- <code title="delete /credentials/packages/{packageName}/credentials/{credentialName}/fields/{fieldType}">client.credentials.packages.credentials.fields.<a href="./src/resources/credentials/packages/credentials/fields.ts">delete</a>(fieldType, { ...params }) -> FieldDeleteResponse</code>

### Links

Types:

- <code><a href="./src/resources/credentials/packages/links.ts">LinkCreateResponse</a></code>

Methods:

- <code title="post /credentials/packages/{packageName}/links">client.credentials.packages.links.<a href="./src/resources/credentials/packages/links.ts">create</a>(packageName, { ...params }) -> LinkCreateResponse</code>

## Onepassword

Types:

- <code><a href="./src/resources/credentials/onepassword/onepassword.ts">OnepasswordRetrieveResponse</a></code>
- <code><a href="./src/resources/credentials/onepassword/onepassword.ts">OnepasswordConnectResponse</a></code>
- <code><a href="./src/resources/credentials/onepassword/onepassword.ts">OnepasswordDisconnectResponse</a></code>

Methods:

- <code title="get /credentials/onepassword">client.credentials.onepassword.<a href="./src/resources/credentials/onepassword/onepassword.ts">retrieve</a>() -> OnepasswordRetrieveResponse</code>
- <code title="put /credentials/onepassword">client.credentials.onepassword.<a href="./src/resources/credentials/onepassword/onepassword.ts">connect</a>({ ...params }) -> OnepasswordConnectResponse</code>
- <code title="delete /credentials/onepassword">client.credentials.onepassword.<a href="./src/resources/credentials/onepassword/onepassword.ts">disconnect</a>() -> OnepasswordDisconnectResponse</code>

### Vaults

#### Items

Types:

- <code><a href="./src/resources/credentials/onepassword/vaults/items/items.ts">ItemListResponse</a></code>

Methods:

- <code title="get /credentials/onepassword/vaults/{vaultId}/items">client.credentials.onepassword.vaults.items.<a href="./src/resources/credentials/onepassword/vaults/items/items.ts">list</a>(vaultID) -> ItemListResponse</code>

##### Fields

Types:

- <code><a href="./src/resources/credentials/onepassword/vaults/items/fields.ts">FieldListResponse</a></code>

Methods:

- <code title="get /credentials/onepassword/vaults/{vaultId}/items/{itemId}/fields">client.credentials.onepassword.vaults.items.fields.<a href="./src/resources/credentials/onepassword/vaults/items/fields.ts">list</a>(itemID, { ...params }) -> FieldListResponse</code>

# Devices

Types:

- <code><a href="./src/resources/devices/devices.ts">DeviceCreateResponse</a></code>
- <code><a href="./src/resources/devices/devices.ts">DeviceRetrieveResponse</a></code>
- <code><a href="./src/resources/devices/devices.ts">DeviceListResponse</a></code>
- <code><a href="./src/resources/devices/devices.ts">DeviceCountResponse</a></code>
- <code><a href="./src/resources/devices/devices.ts">DeviceFingerprintResponse</a></code>
- <code><a href="./src/resources/devices/devices.ts">DeviceRetrieveCapabilitiesResponse</a></code>
- <code><a href="./src/resources/devices/devices.ts">DeviceSetNameResponse</a></code>
- <code><a href="./src/resources/devices/devices.ts">DeviceStateHistoryResponse</a></code>
- <code><a href="./src/resources/devices/devices.ts">DeviceSummaryResponse</a></code>
- <code><a href="./src/resources/devices/devices.ts">DeviceUpdateIdleTimeoutResponse</a></code>
- <code><a href="./src/resources/devices/devices.ts">DeviceWaitReadyResponse</a></code>

Methods:

- <code title="post /devices">client.devices.<a href="./src/resources/devices/devices.ts">create</a>({ ...params }) -> DeviceCreateResponse</code>
- <code title="get /devices/{deviceId}">client.devices.<a href="./src/resources/devices/devices.ts">retrieve</a>(deviceID) -> DeviceRetrieveResponse</code>
- <code title="get /devices">client.devices.<a href="./src/resources/devices/devices.ts">list</a>({ ...params }) -> DeviceListResponse</code>
- <code title="get /devices/count">client.devices.<a href="./src/resources/devices/devices.ts">count</a>() -> DeviceCountResponse</code>
- <code title="get /devices/{deviceId}/fingerprint">client.devices.<a href="./src/resources/devices/devices.ts">fingerprint</a>(deviceID, { ...params }) -> DeviceFingerprintResponse</code>
- <code title="post /devices/{deviceId}/reboot">client.devices.<a href="./src/resources/devices/devices.ts">reboot</a>(deviceID) -> void</code>
- <code title="post /devices/{deviceId}/reset">client.devices.<a href="./src/resources/devices/devices.ts">reset</a>(deviceID, { ...params }) -> void</code>
- <code title="post /devices/{deviceId}/resume">client.devices.<a href="./src/resources/devices/devices.ts">resume</a>(deviceID) -> void</code>
- <code title="get /devices/{deviceId}/capabilities">client.devices.<a href="./src/resources/devices/devices.ts">retrieveCapabilities</a>(deviceID) -> DeviceRetrieveCapabilitiesResponse</code>
- <code title="put /devices/{deviceId}/name">client.devices.<a href="./src/resources/devices/devices.ts">setName</a>(deviceID, { ...params }) -> DeviceSetNameResponse</code>
- <code title="get /devices/state-history">client.devices.<a href="./src/resources/devices/devices.ts">stateHistory</a>({ ...params }) -> DeviceStateHistoryResponse</code>
- <code title="post /devices/{deviceId}/stop">client.devices.<a href="./src/resources/devices/devices.ts">stop</a>(deviceID) -> void</code>
- <code title="get /devices/summary">client.devices.<a href="./src/resources/devices/devices.ts">summary</a>({ ...params }) -> DeviceSummaryResponse</code>
- <code title="delete /devices/{deviceId}">client.devices.<a href="./src/resources/devices/devices.ts">terminate</a>(deviceID, { ...params }) -> void</code>
- <code title="put /devices/{deviceId}/idle-timeout">client.devices.<a href="./src/resources/devices/devices.ts">updateIdleTimeout</a>(deviceID, { ...params }) -> DeviceUpdateIdleTimeoutResponse</code>
- <code title="get /devices/{deviceId}/wait">client.devices.<a href="./src/resources/devices/devices.ts">waitReady</a>(deviceID) -> DeviceWaitReadyResponse</code>

## IdleTimeout

Types:

- <code><a href="./src/resources/devices/idle-timeout.ts">IdleTimeoutRetrieveResponse</a></code>
- <code><a href="./src/resources/devices/idle-timeout.ts">IdleTimeoutUpdateResponse</a></code>

Methods:

- <code title="get /devices/idle-timeout">client.devices.idleTimeout.<a href="./src/resources/devices/idle-timeout.ts">retrieve</a>() -> IdleTimeoutRetrieveResponse</code>
- <code title="put /devices/idle-timeout">client.devices.idleTimeout.<a href="./src/resources/devices/idle-timeout.ts">update</a>({ ...params }) -> IdleTimeoutUpdateResponse</code>

## Actions

Types:

- <code><a href="./src/resources/devices/actions.ts">ActionOverlayVisibleResponse</a></code>

Methods:

- <code title="post /devices/{deviceId}/global">client.devices.actions.<a href="./src/resources/devices/actions.ts">global</a>(deviceID, { ...params }) -> void</code>
- <code title="get /devices/{deviceId}/overlay">client.devices.actions.<a href="./src/resources/devices/actions.ts">overlayVisible</a>(deviceID, { ...params }) -> ActionOverlayVisibleResponse</code>
- <code title="post /devices/{deviceId}/overlay">client.devices.actions.<a href="./src/resources/devices/actions.ts">setOverlayVisible</a>(deviceID, { ...params }) -> void</code>
- <code title="post /devices/{deviceId}/swipe">client.devices.actions.<a href="./src/resources/devices/actions.ts">swipe</a>(deviceID, { ...params }) -> void</code>
- <code title="post /devices/{deviceId}/tap">client.devices.actions.<a href="./src/resources/devices/actions.ts">tap</a>(deviceID, { ...params }) -> void</code>

## Apps

Types:

- <code><a href="./src/resources/devices/apps.ts">AppListResponse</a></code>
- <code><a href="./src/resources/devices/apps.ts">AppListInstallsResponse</a></code>

Methods:

- <code title="get /devices/{deviceId}/apps">client.devices.apps.<a href="./src/resources/devices/apps.ts">list</a>(deviceID, { ...params }) -> AppListResponse | null</code>
- <code title="delete /devices/{deviceId}/apps/{packageName}">client.devices.apps.<a href="./src/resources/devices/apps.ts">delete</a>(packageName, { ...params }) -> void</code>
- <code title="put /devices/{deviceId}/apps/{packageName}/permissions/{permission}">client.devices.apps.<a href="./src/resources/devices/apps.ts">grantPermission</a>(permission, { ...params }) -> void</code>
- <code title="post /devices/{deviceId}/apps">client.devices.apps.<a href="./src/resources/devices/apps.ts">install</a>(deviceID, { ...params }) -> void</code>
- <code title="get /devices/{deviceId}/apps/installs">client.devices.apps.<a href="./src/resources/devices/apps.ts">listInstalls</a>(deviceID, { ...params }) -> AppListInstallsResponse</code>
- <code title="delete /devices/{deviceId}/apps/{packageName}/permissions/{permission}">client.devices.apps.<a href="./src/resources/devices/apps.ts">revokePermission</a>(permission, { ...params }) -> void</code>
- <code title="put /devices/{deviceId}/apps/{packageName}">client.devices.apps.<a href="./src/resources/devices/apps.ts">start</a>(packageName, { ...params }) -> void</code>
- <code title="patch /devices/{deviceId}/apps/{packageName}">client.devices.apps.<a href="./src/resources/devices/apps.ts">stop</a>(packageName, { ...params }) -> void</code>

## Elements

Types:

- <code><a href="./src/resources/devices/elements.ts">ElementFindResult</a></code>
- <code><a href="./src/resources/devices/elements.ts">ElementMatch</a></code>

Methods:

- <code title="post /devices/{deviceId}/elements/find">client.devices.elements.<a href="./src/resources/devices/elements.ts">find</a>(deviceID, { ...params }) -> ElementFindResult</code>

## Esim

Types:

- <code><a href="./src/resources/devices/esim/esim.ts">EsimListResponse</a></code>
- <code><a href="./src/resources/devices/esim/esim.ts">EsimActivateResponse</a></code>
- <code><a href="./src/resources/devices/esim/esim.ts">EsimStatusResponse</a></code>

Methods:

- <code title="get /devices/{deviceId}/esim">client.devices.esim.<a href="./src/resources/devices/esim/esim.ts">list</a>(deviceID, { ...params }) -> EsimListResponse | null</code>
- <code title="post /devices/{deviceId}/esim">client.devices.esim.<a href="./src/resources/devices/esim/esim.ts">activate</a>(deviceID, { ...params }) -> EsimActivateResponse</code>
- <code title="put /devices/{deviceId}/esim">client.devices.esim.<a href="./src/resources/devices/esim/esim.ts">enable</a>(deviceID, { ...params }) -> void</code>
- <code title="delete /devices/{deviceId}/esim">client.devices.esim.<a href="./src/resources/devices/esim/esim.ts">remove</a>(deviceID, { ...params }) -> void</code>
- <code title="put /devices/{deviceId}/esim/roaming">client.devices.esim.<a href="./src/resources/devices/esim/esim.ts">setRoaming</a>(deviceID, { ...params }) -> void</code>
- <code title="get /devices/{deviceId}/esim/status">client.devices.esim.<a href="./src/resources/devices/esim/esim.ts">status</a>(deviceID, { ...params }) -> EsimStatusResponse | null</code>

### Apn

Types:

- <code><a href="./src/resources/devices/esim/apn.ts">ApnListResponse</a></code>

Methods:

- <code title="get /devices/{deviceId}/esim/apn">client.devices.esim.apn.<a href="./src/resources/devices/esim/apn.ts">list</a>(deviceID, { ...params }) -> ApnListResponse | null</code>
- <code title="put /devices/{deviceId}/esim/apn">client.devices.esim.apn.<a href="./src/resources/devices/esim/apn.ts">select</a>(deviceID, { ...params }) -> void</code>
- <code title="post /devices/{deviceId}/esim/apn">client.devices.esim.apn.<a href="./src/resources/devices/esim/apn.ts">set</a>(deviceID, { ...params }) -> void</code>

## Files

Types:

- <code><a href="./src/resources/devices/files.ts">FileListResponse</a></code>
- <code><a href="./src/resources/devices/files.ts">FileDownloadResponse</a></code>

Methods:

- <code title="get /devices/{deviceId}/files">client.devices.files.<a href="./src/resources/devices/files.ts">list</a>(deviceID, { ...params }) -> FileListResponse</code>
- <code title="delete /devices/{deviceId}/files">client.devices.files.<a href="./src/resources/devices/files.ts">delete</a>(deviceID, { ...params }) -> void</code>
- <code title="get /devices/{deviceId}/files/download">client.devices.files.<a href="./src/resources/devices/files.ts">download</a>(deviceID, { ...params }) -> string</code>
- <code title="post /devices/{deviceId}/files">client.devices.files.<a href="./src/resources/devices/files.ts">upload</a>(deviceID, { ...params }) -> void</code>

## Keyboard

Methods:

- <code title="delete /devices/{deviceId}/keyboard">client.devices.keyboard.<a href="./src/resources/devices/keyboard.ts">clear</a>(deviceID, { ...params }) -> void</code>
- <code title="put /devices/{deviceId}/keyboard">client.devices.keyboard.<a href="./src/resources/devices/keyboard.ts">key</a>(deviceID, { ...params }) -> void</code>
- <code title="post /devices/{deviceId}/keyboard">client.devices.keyboard.<a href="./src/resources/devices/keyboard.ts">write</a>(deviceID, { ...params }) -> void</code>

## Location

Methods:

- <code title="get /devices/{deviceId}/location">client.devices.location.<a href="./src/resources/devices/location.ts">get</a>(deviceID, { ...params }) -> Location</code>
- <code title="delete /devices/{deviceId}/location">client.devices.location.<a href="./src/resources/devices/location.ts">reset</a>(deviceID, { ...params }) -> void</code>
- <code title="post /devices/{deviceId}/location">client.devices.location.<a href="./src/resources/devices/location.ts">set</a>(deviceID, { ...params }) -> void</code>

## Packages

Types:

- <code><a href="./src/resources/devices/packages.ts">PackageListResponse</a></code>

Methods:

- <code title="get /devices/{deviceId}/packages">client.devices.packages.<a href="./src/resources/devices/packages.ts">list</a>(deviceID, { ...params }) -> PackageListResponse | null</code>

## Profile

Methods:

- <code title="put /devices/{deviceId}/profile">client.devices.profile.<a href="./src/resources/devices/profile.ts">update</a>(deviceID, { ...params }) -> void</code>

## Proxy

Types:

- <code><a href="./src/resources/devices/proxy.ts">ProxyStatusResponse</a></code>

Methods:

- <code title="post /devices/{deviceId}/proxy">client.devices.proxy.<a href="./src/resources/devices/proxy.ts">connect</a>(deviceID, { ...params }) -> void</code>
- <code title="delete /devices/{deviceId}/proxy">client.devices.proxy.<a href="./src/resources/devices/proxy.ts">disconnect</a>(deviceID, { ...params }) -> void</code>
- <code title="get /devices/{deviceId}/proxy">client.devices.proxy.<a href="./src/resources/devices/proxy.ts">status</a>(deviceID, { ...params }) -> ProxyStatusResponse</code>

## Screenshots

Types:

- <code><a href="./src/resources/devices/screenshots.ts">ScreenshotListResponse</a></code>
- <code><a href="./src/resources/devices/screenshots.ts">ScreenshotCaptureResponse</a></code>
- <code><a href="./src/resources/devices/screenshots.ts">ScreenshotListAllResponse</a></code>
- <code><a href="./src/resources/devices/screenshots.ts">ScreenshotSaveResponse</a></code>

Methods:

- <code title="get /devices/{deviceId}/screenshots">client.devices.screenshots.<a href="./src/resources/devices/screenshots.ts">list</a>(deviceID, { ...params }) -> ScreenshotListResponse</code>
- <code title="delete /devices/{deviceId}/screenshots/{screenshotId}">client.devices.screenshots.<a href="./src/resources/devices/screenshots.ts">delete</a>(screenshotID, { ...params }) -> void</code>
- <code title="post /devices/{deviceId}/screenshots">client.devices.screenshots.<a href="./src/resources/devices/screenshots.ts">capture</a>(deviceID, { ...params }) -> string</code>
- <code title="get /devices/{deviceId}/screenshots/{screenshotId}/image">client.devices.screenshots.<a href="./src/resources/devices/screenshots.ts">image</a>(screenshotID, { ...params }) -> void</code>
- <code title="get /devices/screenshots">client.devices.screenshots.<a href="./src/resources/devices/screenshots.ts">listAll</a>({ ...params }) -> ScreenshotListAllResponse</code>
- <code title="post /devices/{deviceId}/screenshots/save">client.devices.screenshots.<a href="./src/resources/devices/screenshots.ts">save</a>(deviceID, { ...params }) -> ScreenshotSaveResponse</code>

## State

Types:

- <code><a href="./src/resources/devices/state.ts">A11YNode</a></code>
- <code><a href="./src/resources/devices/state.ts">StateScreenshotResponse</a></code>
- <code><a href="./src/resources/devices/state.ts">StateTimeResponse</a></code>
- <code><a href="./src/resources/devices/state.ts">StateUiResponse</a></code>

Methods:

- <code title="get /devices/{deviceId}/screenshot">client.devices.state.<a href="./src/resources/devices/state.ts">screenshot</a>(deviceID, { ...params }) -> string</code>
- <code title="get /devices/{deviceId}/time">client.devices.state.<a href="./src/resources/devices/state.ts">time</a>(deviceID, { ...params }) -> string</code>
- <code title="get /devices/{deviceId}/ui-state">client.devices.state.<a href="./src/resources/devices/state.ts">ui</a>(deviceID, { ...params }) -> StateUiResponse</code>

## Tasks

Types:

- <code><a href="./src/resources/devices/tasks.ts">TaskListResponse</a></code>

Methods:

- <code title="get /devices/{deviceId}/tasks">client.devices.tasks.<a href="./src/resources/devices/tasks.ts">list</a>(deviceID, { ...params }) -> TaskListResponse</code>

## Clipboard

Types:

- <code><a href="./src/resources/devices/clipboard.ts">ClipboardGetResponse</a></code>

Methods:

- <code title="get /devices/{deviceId}/clipboard">client.devices.clipboard.<a href="./src/resources/devices/clipboard.ts">get</a>(deviceID, { ...params }) -> ClipboardGetResponse</code>
- <code title="post /devices/{deviceId}/clipboard">client.devices.clipboard.<a href="./src/resources/devices/clipboard.ts">set</a>(deviceID, { ...params }) -> void</code>

## Timezone

Types:

- <code><a href="./src/resources/devices/timezone.ts">TimezoneGetResponse</a></code>

Methods:

- <code title="get /devices/{deviceId}/timezone">client.devices.timezone.<a href="./src/resources/devices/timezone.ts">get</a>(deviceID, { ...params }) -> TimezoneGetResponse</code>
- <code title="post /devices/{deviceId}/timezone">client.devices.timezone.<a href="./src/resources/devices/timezone.ts">set</a>(deviceID, { ...params }) -> void</code>

## Language

Types:

- <code><a href="./src/resources/devices/language.ts">LanguageGetResponse</a></code>

Methods:

- <code title="get /devices/{deviceId}/language">client.devices.language.<a href="./src/resources/devices/language.ts">get</a>(deviceID, { ...params }) -> LanguageGetResponse</code>
- <code title="post /devices/{deviceId}/language">client.devices.language.<a href="./src/resources/devices/language.ts">set</a>(deviceID, { ...params }) -> void</code>

## DeepLink

Methods:

- <code title="post /devices/{deviceId}/apps/open-deep-link">client.devices.deepLink.<a href="./src/resources/devices/deep-link.ts">executeDeepLink</a>(deviceID, { ...params }) -> void</code>

## Browser

Types:

- <code><a href="./src/resources/devices/browser.ts">BrowserExecuteScriptResponse</a></code>

Methods:

- <code title="post /devices/{deviceId}/browser/execute-script">client.devices.browser.<a href="./src/resources/devices/browser.ts">executeScript</a>(deviceID, { ...params }) -> BrowserExecuteScriptResponse</code>

## Kiosk

Methods:

- <code title="delete /devices/{deviceId}/kiosk">client.devices.kiosk.<a href="./src/resources/devices/kiosk.ts">disable</a>(deviceID, { ...params }) -> void</code>
- <code title="put /devices/{deviceId}/kiosk">client.devices.kiosk.<a href="./src/resources/devices/kiosk.ts">enable</a>(deviceID, { ...params }) -> void</code>

## Recordings

Types:

- <code><a href="./src/resources/devices/recordings.ts">RecordingListResponse</a></code>
- <code><a href="./src/resources/devices/recordings.ts">RecordingListAllResponse</a></code>
- <code><a href="./src/resources/devices/recordings.ts">RecordingScreenshotsResponse</a></code>
- <code><a href="./src/resources/devices/recordings.ts">RecordingStartResponse</a></code>
- <code><a href="./src/resources/devices/recordings.ts">RecordingStatusResponse</a></code>
- <code><a href="./src/resources/devices/recordings.ts">RecordingStopResponse</a></code>

Methods:

- <code title="get /devices/{deviceId}/recordings">client.devices.recordings.<a href="./src/resources/devices/recordings.ts">list</a>(deviceID, { ...params }) -> RecordingListResponse | null</code>
- <code title="delete /devices/{deviceId}/recordings/{recordingId}">client.devices.recordings.<a href="./src/resources/devices/recordings.ts">delete</a>(recordingID, { ...params }) -> void</code>
- <code title="get /devices/recordings">client.devices.recordings.<a href="./src/resources/devices/recordings.ts">listAll</a>({ ...params }) -> RecordingListAllResponse</code>
- <code title="get /devices/{deviceId}/recordings/{recordingId}/screenshots">client.devices.recordings.<a href="./src/resources/devices/recordings.ts">screenshots</a>(recordingID, { ...params }) -> RecordingScreenshotsResponse | null</code>
- <code title="post /devices/{deviceId}/recordings">client.devices.recordings.<a href="./src/resources/devices/recordings.ts">start</a>(deviceID, { ...params }) -> RecordingStartResponse</code>
- <code title="get /devices/{deviceId}/recordings/{recordingId}">client.devices.recordings.<a href="./src/resources/devices/recordings.ts">status</a>(recordingID, { ...params }) -> RecordingStatusResponse</code>
- <code title="post /devices/{deviceId}/recordings/{recordingId}">client.devices.recordings.<a href="./src/resources/devices/recordings.ts">stop</a>(recordingID, { ...params }) -> RecordingStopResponse</code>
- <code title="get /devices/{deviceId}/recordings/{recordingId}/trajectory">client.devices.recordings.<a href="./src/resources/devices/recordings.ts">trajectory</a>(recordingID, { ...params }) -> void</code>
- <code title="get /devices/{deviceId}/recordings/{recordingId}/video">client.devices.recordings.<a href="./src/resources/devices/recordings.ts">video</a>(recordingID, { ...params }) -> void</code>

## TrafficSessions

Types:

- <code><a href="./src/resources/devices/traffic-sessions.ts">TrafficSessionCreateResponse</a></code>
- <code><a href="./src/resources/devices/traffic-sessions.ts">TrafficSessionRetrieveResponse</a></code>
- <code><a href="./src/resources/devices/traffic-sessions.ts">TrafficSessionListResponse</a></code>
- <code><a href="./src/resources/devices/traffic-sessions.ts">TrafficSessionDeleteResponse</a></code>

Methods:

- <code title="post /devices/{deviceId}/traffic/sessions">client.devices.trafficSessions.<a href="./src/resources/devices/traffic-sessions.ts">create</a>(deviceID, { ...params }) -> TrafficSessionCreateResponse</code>
- <code title="get /devices/{deviceId}/traffic/sessions/{sessionId}">client.devices.trafficSessions.<a href="./src/resources/devices/traffic-sessions.ts">retrieve</a>(sessionID, { ...params }) -> TrafficSessionRetrieveResponse</code>
- <code title="get /devices/{deviceId}/traffic/sessions">client.devices.trafficSessions.<a href="./src/resources/devices/traffic-sessions.ts">list</a>(deviceID, { ...params }) -> TrafficSessionListResponse</code>
- <code title="delete /devices/{deviceId}/traffic/sessions/{sessionId}">client.devices.trafficSessions.<a href="./src/resources/devices/traffic-sessions.ts">delete</a>(sessionID, { ...params }) -> TrafficSessionDeleteResponse</code>

# StreamTokens

Types:

- <code><a href="./src/resources/stream-tokens.ts">StreamTokenCreateResponse</a></code>

Methods:

- <code title="post /identity/stream-keys">client.streamTokens.<a href="./src/resources/stream-tokens.ts">create</a>({ ...params }) -> StreamTokenCreateResponse</code>
- <code title="delete /identity/stream-keys/{id}">client.streamTokens.<a href="./src/resources/stream-tokens.ts">delete</a>(id) -> void</code>

# Identity

Types:

- <code><a href="./src/resources/identity.ts">IdentityMeResponse</a></code>

Methods:

- <code title="get /identity/me">client.identity.<a href="./src/resources/identity.ts">me</a>() -> IdentityMeResponse</code>

# Models

Types:

- <code><a href="./src/resources/models.ts">ModelListResponse</a></code>

Methods:

- <code title="get /models">client.models.<a href="./src/resources/models.ts">list</a>() -> ModelListResponse</code>

# Proxies

Types:

- <code><a href="./src/resources/proxies.ts">ProxyCreateResponse</a></code>
- <code><a href="./src/resources/proxies.ts">ProxyRetrieveResponse</a></code>
- <code><a href="./src/resources/proxies.ts">ProxyUpdateResponse</a></code>
- <code><a href="./src/resources/proxies.ts">ProxyListResponse</a></code>
- <code><a href="./src/resources/proxies.ts">ProxyDeleteResponse</a></code>

Methods:

- <code title="post /proxies">client.proxies.<a href="./src/resources/proxies.ts">create</a>({ ...params }) -> ProxyCreateResponse</code>
- <code title="get /proxies/{proxyId}">client.proxies.<a href="./src/resources/proxies.ts">retrieve</a>(proxyID) -> ProxyRetrieveResponse</code>
- <code title="put /proxies/{proxyId}">client.proxies.<a href="./src/resources/proxies.ts">update</a>(proxyID, { ...params }) -> ProxyUpdateResponse</code>
- <code title="get /proxies">client.proxies.<a href="./src/resources/proxies.ts">list</a>({ ...params }) -> ProxyListResponse</code>
- <code title="delete /proxies/{proxyId}">client.proxies.<a href="./src/resources/proxies.ts">delete</a>(proxyID) -> ProxyDeleteResponse</code>

# Compute

## Functions

Types:

- <code><a href="./src/resources/compute/functions/functions.ts">FunctionSource</a></code>
- <code><a href="./src/resources/compute/functions/functions.ts">ServerlessFunction</a></code>
- <code><a href="./src/resources/compute/functions/functions.ts">FunctionCreateResponse</a></code>
- <code><a href="./src/resources/compute/functions/functions.ts">FunctionRetrieveResponse</a></code>
- <code><a href="./src/resources/compute/functions/functions.ts">FunctionUpdateResponse</a></code>
- <code><a href="./src/resources/compute/functions/functions.ts">FunctionListResponse</a></code>
- <code><a href="./src/resources/compute/functions/functions.ts">FunctionRuntimesResponse</a></code>
- <code><a href="./src/resources/compute/functions/functions.ts">FunctionSourceResponse</a></code>

Methods:

- <code title="post /compute/functions">client.compute.functions.<a href="./src/resources/compute/functions/functions.ts">create</a>({ ...params }) -> FunctionCreateResponse</code>
- <code title="get /compute/functions/{functionId}">client.compute.functions.<a href="./src/resources/compute/functions/functions.ts">retrieve</a>(functionID) -> FunctionRetrieveResponse</code>
- <code title="patch /compute/functions/{functionId}">client.compute.functions.<a href="./src/resources/compute/functions/functions.ts">update</a>(functionID, { ...params }) -> FunctionUpdateResponse</code>
- <code title="get /compute/functions">client.compute.functions.<a href="./src/resources/compute/functions/functions.ts">list</a>({ ...params }) -> FunctionListResponse</code>
- <code title="delete /compute/functions/{functionId}">client.compute.functions.<a href="./src/resources/compute/functions/functions.ts">delete</a>(functionID) -> void</code>
- <code title="get /compute/functions/runtimes">client.compute.functions.<a href="./src/resources/compute/functions/functions.ts">runtimes</a>() -> FunctionRuntimesResponse</code>
- <code title="get /compute/functions/{functionId}/source">client.compute.functions.<a href="./src/resources/compute/functions/functions.ts">source</a>(functionID, { ...params }) -> FunctionSourceResponse</code>

### Validations

Types:

- <code><a href="./src/resources/compute/functions/validations.ts">FunctionValidation</a></code>
- <code><a href="./src/resources/compute/functions/validations.ts">ValidationCreateResponse</a></code>
- <code><a href="./src/resources/compute/functions/validations.ts">ValidationRetrieveResponse</a></code>

Methods:

- <code title="post /compute/functions/validations">client.compute.functions.validations.<a href="./src/resources/compute/functions/validations.ts">create</a>({ ...params }) -> ValidationCreateResponse</code>
- <code title="get /compute/functions/validations/{validationId}">client.compute.functions.validations.<a href="./src/resources/compute/functions/validations.ts">retrieve</a>(validationID, { ...params }) -> ValidationRetrieveResponse</code>

### Versions

Types:

- <code><a href="./src/resources/compute/functions/versions.ts">VersionCreateResponse</a></code>
- <code><a href="./src/resources/compute/functions/versions.ts">VersionRetrieveResponse</a></code>
- <code><a href="./src/resources/compute/functions/versions.ts">VersionListResponse</a></code>

Methods:

- <code title="post /compute/functions/{functionId}/versions">client.compute.functions.versions.<a href="./src/resources/compute/functions/versions.ts">create</a>(functionID, { ...params }) -> VersionCreateResponse</code>
- <code title="get /compute/functions/{functionId}/versions/{version}">client.compute.functions.versions.<a href="./src/resources/compute/functions/versions.ts">retrieve</a>(version, { ...params }) -> VersionRetrieveResponse</code>
- <code title="get /compute/functions/{functionId}/versions">client.compute.functions.versions.<a href="./src/resources/compute/functions/versions.ts">list</a>(functionID, { ...params }) -> VersionListResponse</code>
- <code title="delete /compute/functions/{functionId}/versions/{version}">client.compute.functions.versions.<a href="./src/resources/compute/functions/versions.ts">delete</a>(version, { ...params }) -> void</code>

### Runs

Types:

- <code><a href="./src/resources/compute/functions/runs.ts">RunCreateResponse</a></code>
- <code><a href="./src/resources/compute/functions/runs.ts">RunListResponse</a></code>

Methods:

- <code title="post /compute/functions/{functionId}/runs">client.compute.functions.runs.<a href="./src/resources/compute/functions/runs.ts">create</a>(functionID, { ...params }) -> RunCreateResponse</code>
- <code title="get /compute/functions/{functionId}/runs">client.compute.functions.runs.<a href="./src/resources/compute/functions/runs.ts">list</a>(functionID, { ...params }) -> RunListResponse</code>

## Runs

Types:

- <code><a href="./src/resources/compute/runs.ts">RunRetrieveResponse</a></code>
- <code><a href="./src/resources/compute/runs.ts">RunListResponse</a></code>
- <code><a href="./src/resources/compute/runs.ts">RunCancelResponse</a></code>
- <code><a href="./src/resources/compute/runs.ts">RunLogsResponse</a></code>

Methods:

- <code title="get /compute/runs/{runId}">client.compute.runs.<a href="./src/resources/compute/runs.ts">retrieve</a>(runID, { ...params }) -> RunRetrieveResponse</code>
- <code title="get /compute/runs">client.compute.runs.<a href="./src/resources/compute/runs.ts">list</a>({ ...params }) -> RunListResponse</code>
- <code title="post /compute/runs/{runId}/cancel">client.compute.runs.<a href="./src/resources/compute/runs.ts">cancel</a>(runID) -> RunCancelResponse</code>
- <code title="get /compute/runs/{runId}/logs">client.compute.runs.<a href="./src/resources/compute/runs.ts">logs</a>(runID) -> RunLogsResponse</code>

## Sandboxes

Types:

- <code><a href="./src/resources/compute/sandboxes/sandboxes.ts">SandboxCreateResponse</a></code>
- <code><a href="./src/resources/compute/sandboxes/sandboxes.ts">SandboxRetrieveResponse</a></code>
- <code><a href="./src/resources/compute/sandboxes/sandboxes.ts">SandboxListResponse</a></code>
- <code><a href="./src/resources/compute/sandboxes/sandboxes.ts">SandboxDeleteResponse</a></code>
- <code><a href="./src/resources/compute/sandboxes/sandboxes.ts">SandboxExecResponse</a></code>

Methods:

- <code title="post /compute/sandboxes">client.compute.sandboxes.<a href="./src/resources/compute/sandboxes/sandboxes.ts">create</a>({ ...params }) -> SandboxCreateResponse</code>
- <code title="get /compute/sandboxes/{sandboxId}">client.compute.sandboxes.<a href="./src/resources/compute/sandboxes/sandboxes.ts">retrieve</a>(sandboxID) -> SandboxRetrieveResponse</code>
- <code title="get /compute/sandboxes">client.compute.sandboxes.<a href="./src/resources/compute/sandboxes/sandboxes.ts">list</a>({ ...params }) -> SandboxListResponse</code>
- <code title="delete /compute/sandboxes/{sandboxId}">client.compute.sandboxes.<a href="./src/resources/compute/sandboxes/sandboxes.ts">delete</a>(sandboxID) -> SandboxDeleteResponse</code>
- <code title="post /compute/sandboxes/{sandboxId}/exec">client.compute.sandboxes.<a href="./src/resources/compute/sandboxes/sandboxes.ts">exec</a>(sandboxID, { ...params }) -> SandboxExecResponse</code>

### Commands

Types:

- <code><a href="./src/resources/compute/sandboxes/commands.ts">CommandRetrieveResponse</a></code>
- <code><a href="./src/resources/compute/sandboxes/commands.ts">CommandListResponse</a></code>

Methods:

- <code title="get /compute/sandboxes/{sandboxId}/commands/{commandId}">client.compute.sandboxes.commands.<a href="./src/resources/compute/sandboxes/commands.ts">retrieve</a>(commandID, { ...params }) -> CommandRetrieveResponse</code>
- <code title="get /compute/sandboxes/{sandboxId}/commands">client.compute.sandboxes.commands.<a href="./src/resources/compute/sandboxes/commands.ts">list</a>(sandboxID) -> CommandListResponse</code>

### Files

Methods:

- <code title="get /compute/sandboxes/{sandboxId}/files">client.compute.sandboxes.files.<a href="./src/resources/compute/sandboxes/files.ts">retrieve</a>(sandboxID, { ...params }) -> Response</code>
- <code title="put /compute/sandboxes/{sandboxId}/files">client.compute.sandboxes.files.<a href="./src/resources/compute/sandboxes/files.ts">upload</a>(sandboxID, body, { ...params }) -> void</code>

# Connect

## Countries

Types:

- <code><a href="./src/resources/connect/countries.ts">CountryListResponse</a></code>

Methods:

- <code title="get /connect/countries">client.connect.countries.<a href="./src/resources/connect/countries.ts">list</a>({ ...params }) -> CountryListResponse</code>

## Proxies

Types:

- <code><a href="./src/resources/connect/proxies.ts">ProxyRetrieveResponse</a></code>
- <code><a href="./src/resources/connect/proxies.ts">ProxyUpdateResponse</a></code>
- <code><a href="./src/resources/connect/proxies.ts">ProxyListResponse</a></code>
- <code><a href="./src/resources/connect/proxies.ts">ProxyBuyResponse</a></code>
- <code><a href="./src/resources/connect/proxies.ts">ProxyCheckoutResponse</a></code>
- <code><a href="./src/resources/connect/proxies.ts">ProxyEnsureHealthyResponse</a></code>
- <code><a href="./src/resources/connect/proxies.ts">ProxyListConnectionsResponse</a></code>
- <code><a href="./src/resources/connect/proxies.ts">ProxyPingResponse</a></code>
- <code><a href="./src/resources/connect/proxies.ts">ProxyQuotaResponse</a></code>
- <code><a href="./src/resources/connect/proxies.ts">ProxyRotateResponse</a></code>

Methods:

- <code title="get /connect/proxies/{id}">client.connect.proxies.<a href="./src/resources/connect/proxies.ts">retrieve</a>(id) -> ProxyRetrieveResponse</code>
- <code title="patch /connect/proxies/{id}">client.connect.proxies.<a href="./src/resources/connect/proxies.ts">update</a>(id, { ...params }) -> ProxyUpdateResponse</code>
- <code title="get /connect/proxies">client.connect.proxies.<a href="./src/resources/connect/proxies.ts">list</a>({ ...params }) -> ProxyListResponse</code>
- <code title="post /connect/proxies">client.connect.proxies.<a href="./src/resources/connect/proxies.ts">buy</a>({ ...params }) -> ProxyBuyResponse</code>
- <code title="delete /connect/proxies/{id}">client.connect.proxies.<a href="./src/resources/connect/proxies.ts">cancel</a>(id) -> void</code>
- <code title="post /connect/proxies/{id}/checkout">client.connect.proxies.<a href="./src/resources/connect/proxies.ts">checkout</a>(id) -> ProxyCheckoutResponse</code>
- <code title="post /connect/proxies/{id}/ensure-healthy">client.connect.proxies.<a href="./src/resources/connect/proxies.ts">ensureHealthy</a>(id) -> ProxyEnsureHealthyResponse</code>
- <code title="get /connect/proxies/{id}/connections">client.connect.proxies.<a href="./src/resources/connect/proxies.ts">listConnections</a>(id, { ...params }) -> ProxyListConnectionsResponse</code>
- <code title="get /connect/proxies/{id}/ping">client.connect.proxies.<a href="./src/resources/connect/proxies.ts">ping</a>(id) -> ProxyPingResponse</code>
- <code title="get /connect/proxies/{id}/quota">client.connect.proxies.<a href="./src/resources/connect/proxies.ts">quota</a>(id) -> ProxyQuotaResponse</code>
- <code title="post /connect/proxies/{id}/rotate">client.connect.proxies.<a href="./src/resources/connect/proxies.ts">rotate</a>(id) -> ProxyRotateResponse</code>

## Users

Types:

- <code><a href="./src/resources/connect/users.ts">UserCreateResponse</a></code>
- <code><a href="./src/resources/connect/users.ts">UserRetrieveResponse</a></code>
- <code><a href="./src/resources/connect/users.ts">UserUpdateResponse</a></code>
- <code><a href="./src/resources/connect/users.ts">UserListResponse</a></code>
- <code><a href="./src/resources/connect/users.ts">UserListConnectionsResponse</a></code>

Methods:

- <code title="post /connect/users">client.connect.users.<a href="./src/resources/connect/users.ts">create</a>({ ...params }) -> UserCreateResponse</code>
- <code title="get /connect/users/{id}">client.connect.users.<a href="./src/resources/connect/users.ts">retrieve</a>(id) -> UserRetrieveResponse</code>
- <code title="patch /connect/users/{id}">client.connect.users.<a href="./src/resources/connect/users.ts">update</a>(id, { ...params }) -> UserUpdateResponse</code>
- <code title="get /connect/users">client.connect.users.<a href="./src/resources/connect/users.ts">list</a>({ ...params }) -> UserListResponse</code>
- <code title="delete /connect/users/{id}">client.connect.users.<a href="./src/resources/connect/users.ts">delete</a>(id) -> void</code>
- <code title="get /connect/users/{id}/connections">client.connect.users.<a href="./src/resources/connect/users.ts">listConnections</a>(id, { ...params }) -> UserListConnectionsResponse</code>

# Tasks

Types:

- <code><a href="./src/resources/tasks/tasks.ts">TaskRetrieveResponse</a></code>
- <code><a href="./src/resources/tasks/tasks.ts">TaskListResponse</a></code>
- <code><a href="./src/resources/tasks/tasks.ts">TaskGetStatusResponse</a></code>
- <code><a href="./src/resources/tasks/tasks.ts">TaskGetTrajectoryResponse</a></code>
- <code><a href="./src/resources/tasks/tasks.ts">TaskRunResponse</a></code>
- <code><a href="./src/resources/tasks/tasks.ts">TaskRunStreamedResponse</a></code>
- <code><a href="./src/resources/tasks/tasks.ts">TaskSendMessageResponse</a></code>
- <code><a href="./src/resources/tasks/tasks.ts">TaskStatsResponse</a></code>
- <code><a href="./src/resources/tasks/tasks.ts">TaskStopResponse</a></code>

Methods:

- <code title="get /tasks/{task_id}">client.tasks.<a href="./src/resources/tasks/tasks.ts">retrieve</a>(taskID) -> TaskRetrieveResponse</code>
- <code title="get /tasks">client.tasks.<a href="./src/resources/tasks/tasks.ts">list</a>({ ...params }) -> TaskListResponse</code>
- <code title="get /tasks/{task_id}/attach">client.tasks.<a href="./src/resources/tasks/tasks.ts">attach</a>(taskID) -> void</code>
- <code title="get /tasks/{task_id}/status">client.tasks.<a href="./src/resources/tasks/tasks.ts">getStatus</a>(taskID) -> TaskGetStatusResponse</code>
- <code title="get /tasks/{task_id}/trajectory">client.tasks.<a href="./src/resources/tasks/tasks.ts">getTrajectory</a>(taskID) -> TaskGetTrajectoryResponse</code>
- <code title="post /tasks">client.tasks.<a href="./src/resources/tasks/tasks.ts">run</a>({ ...params }) -> TaskRunResponse</code>
- <code title="post /tasks/stream">client.tasks.<a href="./src/resources/tasks/tasks.ts">runStreamed</a>({ ...params }) -> unknown</code>
- <code title="post /tasks/{task_id}/message">client.tasks.<a href="./src/resources/tasks/tasks.ts">sendMessage</a>(taskID, { ...params }) -> TaskSendMessageResponse</code>
- <code title="get /tasks/stats">client.tasks.<a href="./src/resources/tasks/tasks.ts">stats</a>({ ...params }) -> TaskStatsResponse</code>
- <code title="post /tasks/{task_id}/cancel">client.tasks.<a href="./src/resources/tasks/tasks.ts">stop</a>(taskID) -> TaskStopResponse</code>

## Screenshots

Types:

- <code><a href="./src/resources/tasks/screenshots.ts">ScreenshotRetrieveResponse</a></code>
- <code><a href="./src/resources/tasks/screenshots.ts">ScreenshotListResponse</a></code>

Methods:

- <code title="get /tasks/{task_id}/screenshots/{index}">client.tasks.screenshots.<a href="./src/resources/tasks/screenshots.ts">retrieve</a>(index, { ...params }) -> ScreenshotRetrieveResponse</code>
- <code title="get /tasks/{task_id}/screenshots">client.tasks.screenshots.<a href="./src/resources/tasks/screenshots.ts">list</a>(taskID) -> ScreenshotListResponse</code>

## UiStates

Types:

- <code><a href="./src/resources/tasks/ui-states.ts">UiStateRetrieveResponse</a></code>
- <code><a href="./src/resources/tasks/ui-states.ts">UiStateListResponse</a></code>

Methods:

- <code title="get /tasks/{task_id}/ui_states/{index}">client.tasks.uiStates.<a href="./src/resources/tasks/ui-states.ts">retrieve</a>(index, { ...params }) -> UiStateRetrieveResponse</code>
- <code title="get /tasks/{task_id}/ui_states">client.tasks.uiStates.<a href="./src/resources/tasks/ui-states.ts">list</a>(taskID) -> UiStateListResponse</code>

## Approvals

Types:

- <code><a href="./src/resources/tasks/approvals.ts">ApprovalDecideResponse</a></code>

Methods:

- <code title="post /tasks/{task_id}/approvals/{approval_id}">client.tasks.approvals.<a href="./src/resources/tasks/approvals.ts">decide</a>(approvalID, { ...params }) -> ApprovalDecideResponse</code>

# Workflows

## Triggers

Types:

- <code><a href="./src/resources/workflows/triggers.ts">TriggerCreateResponse</a></code>
- <code><a href="./src/resources/workflows/triggers.ts">TriggerRetrieveResponse</a></code>
- <code><a href="./src/resources/workflows/triggers.ts">TriggerUpdateResponse</a></code>
- <code><a href="./src/resources/workflows/triggers.ts">TriggerListResponse</a></code>
- <code><a href="./src/resources/workflows/triggers.ts">TriggerDeleteResponse</a></code>
- <code><a href="./src/resources/workflows/triggers.ts">TriggerFireResponse</a></code>

Methods:

- <code title="post /triggers">client.workflows.triggers.<a href="./src/resources/workflows/triggers.ts">create</a>({ ...params }) -> TriggerCreateResponse</code>
- <code title="get /triggers/{triggerId}">client.workflows.triggers.<a href="./src/resources/workflows/triggers.ts">retrieve</a>(triggerID) -> TriggerRetrieveResponse</code>
- <code title="patch /triggers/{triggerId}">client.workflows.triggers.<a href="./src/resources/workflows/triggers.ts">update</a>(triggerID, { ...params }) -> TriggerUpdateResponse</code>
- <code title="get /triggers">client.workflows.triggers.<a href="./src/resources/workflows/triggers.ts">list</a>({ ...params }) -> TriggerListResponse</code>
- <code title="delete /triggers/{triggerId}">client.workflows.triggers.<a href="./src/resources/workflows/triggers.ts">delete</a>(triggerID) -> TriggerDeleteResponse</code>
- <code title="post /triggers/{triggerId}/fire">client.workflows.triggers.<a href="./src/resources/workflows/triggers.ts">fire</a>(triggerID, { ...params }) -> TriggerFireResponse</code>

## ActionCatalog

Types:

- <code><a href="./src/resources/workflows/action-catalog.ts">ActionCatalogRetrieveResponse</a></code>
- <code><a href="./src/resources/workflows/action-catalog.ts">ActionCatalogListResponse</a></code>

Methods:

- <code title="get /action-catalog/{catalogEntryId}">client.workflows.actionCatalog.<a href="./src/resources/workflows/action-catalog.ts">retrieve</a>(catalogEntryID, { ...params }) -> ActionCatalogRetrieveResponse</code>
- <code title="get /action-catalog">client.workflows.actionCatalog.<a href="./src/resources/workflows/action-catalog.ts">list</a>({ ...params }) -> ActionCatalogListResponse</code>

## Actions

Types:

- <code><a href="./src/resources/workflows/actions/actions.ts">ActionCreateResponse</a></code>
- <code><a href="./src/resources/workflows/actions/actions.ts">ActionRetrieveResponse</a></code>
- <code><a href="./src/resources/workflows/actions/actions.ts">ActionUpdateResponse</a></code>
- <code><a href="./src/resources/workflows/actions/actions.ts">ActionListResponse</a></code>
- <code><a href="./src/resources/workflows/actions/actions.ts">ActionDeleteResponse</a></code>

Methods:

- <code title="post /actions">client.workflows.actions.<a href="./src/resources/workflows/actions/actions.ts">create</a>({ ...params }) -> ActionCreateResponse</code>
- <code title="get /actions/{actionId}">client.workflows.actions.<a href="./src/resources/workflows/actions/actions.ts">retrieve</a>(actionID, { ...params }) -> ActionRetrieveResponse</code>
- <code title="patch /actions/{actionId}">client.workflows.actions.<a href="./src/resources/workflows/actions/actions.ts">update</a>(actionID, { ...params }) -> ActionUpdateResponse</code>
- <code title="get /actions">client.workflows.actions.<a href="./src/resources/workflows/actions/actions.ts">list</a>({ ...params }) -> ActionListResponse</code>
- <code title="delete /actions/{actionId}">client.workflows.actions.<a href="./src/resources/workflows/actions/actions.ts">delete</a>(actionID) -> ActionDeleteResponse</code>

### Services

Types:

- <code><a href="./src/resources/workflows/actions/services.ts">ServiceListResponse</a></code>
- <code><a href="./src/resources/workflows/actions/services.ts">ServiceListMethodsResponse</a></code>

Methods:

- <code title="get /actions/services">client.workflows.actions.services.<a href="./src/resources/workflows/actions/services.ts">list</a>() -> ServiceListResponse</code>
- <code title="get /actions/services/{service}/methods">client.workflows.actions.services.<a href="./src/resources/workflows/actions/services.ts">listMethods</a>(service) -> ServiceListMethodsResponse</code>

## Flows

Types:

- <code><a href="./src/resources/workflows/flows/flows.ts">FlowCreateResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowRetrieveResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowUpdateResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowListResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowDeleteResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowActivateResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowCapacityResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowCloneResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowCreateFromDocumentResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowDeliveryOptionsResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowDocumentSchemaResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowDryRunResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowListRepairsResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowReplaceDocumentResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowRetrieveDocumentResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowRetrieveRepairResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowRunResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowTemplateContextResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowUnblockResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowValidateResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowValidateDocumentResponse</a></code>
- <code><a href="./src/resources/workflows/flows/flows.ts">FlowVerifyResponse</a></code>

Methods:

- <code title="post /flows">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">create</a>({ ...params }) -> FlowCreateResponse</code>
- <code title="get /flows/{flowId}">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">retrieve</a>(flowID) -> FlowRetrieveResponse</code>
- <code title="patch /flows/{flowId}">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">update</a>(flowID, { ...params }) -> FlowUpdateResponse</code>
- <code title="get /flows">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">list</a>({ ...params }) -> FlowListResponse</code>
- <code title="delete /flows/{flowId}">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">delete</a>(flowID) -> FlowDeleteResponse</code>
- <code title="post /flows/{flowId}/activate">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">activate</a>(flowID, { ...params }) -> FlowActivateResponse</code>
- <code title="get /flows/capacity">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">capacity</a>({ ...params }) -> FlowCapacityResponse</code>
- <code title="post /flows/{flowId}/clone">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">clone</a>(flowID, { ...params }) -> FlowCloneResponse</code>
- <code title="post /flows/document">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">createFromDocument</a>({ ...params }) -> FlowCreateFromDocumentResponse</code>
- <code title="get /flows/{flowId}/delivery-options">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">deliveryOptions</a>(flowID) -> FlowDeliveryOptionsResponse</code>
- <code title="get /flows/document-schema">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">documentSchema</a>({ ...params }) -> FlowDocumentSchemaResponse</code>
- <code title="post /flows/{flowId}/dry-run">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">dryRun</a>(flowID, { ...params }) -> FlowDryRunResponse</code>
- <code title="get /flows/{flowId}/repairs">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">listRepairs</a>(flowID) -> FlowListRepairsResponse</code>
- <code title="put /flows/{flowId}/document">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">replaceDocument</a>(flowID, { ...params }) -> FlowReplaceDocumentResponse</code>
- <code title="get /flows/{flowId}/document">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">retrieveDocument</a>(flowID) -> FlowRetrieveDocumentResponse</code>
- <code title="get /flows/{flowId}/repairs/{episodeId}">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">retrieveRepair</a>(episodeID, { ...params }) -> FlowRetrieveRepairResponse</code>
- <code title="post /flows/{flowId}/run">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">run</a>(flowID, { ...params }) -> FlowRunResponse</code>
- <code title="get /flows/template-context">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">templateContext</a>({ ...params }) -> FlowTemplateContextResponse</code>
- <code title="post /flows/{flowId}/unblock">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">unblock</a>(flowID) -> FlowUnblockResponse</code>
- <code title="post /flows/validate">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">validate</a>({ ...params }) -> FlowValidateResponse</code>
- <code title="post /flows/document/validate">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">validateDocument</a>({ ...params }) -> FlowValidateDocumentResponse</code>
- <code title="post /flows/{flowId}/verify">client.workflows.flows.<a href="./src/resources/workflows/flows/flows.ts">verify</a>(flowID, { ...params }) -> FlowVerifyResponse</code>

### ScheduledRuns

Types:

- <code><a href="./src/resources/workflows/flows/scheduled-runs.ts">ScheduledRunCreateResponse</a></code>
- <code><a href="./src/resources/workflows/flows/scheduled-runs.ts">ScheduledRunListResponse</a></code>
- <code><a href="./src/resources/workflows/flows/scheduled-runs.ts">ScheduledRunCancelResponse</a></code>

Methods:

- <code title="post /flows/{flowId}/scheduled-runs">client.workflows.flows.scheduledRuns.<a href="./src/resources/workflows/flows/scheduled-runs.ts">create</a>(flowID, { ...params }) -> ScheduledRunCreateResponse</code>
- <code title="get /flows/{flowId}/scheduled-runs">client.workflows.flows.scheduledRuns.<a href="./src/resources/workflows/flows/scheduled-runs.ts">list</a>(flowID, { ...params }) -> ScheduledRunListResponse</code>
- <code title="post /flows/{flowId}/scheduled-runs/{scheduledRunId}/cancel">client.workflows.flows.scheduledRuns.<a href="./src/resources/workflows/flows/scheduled-runs.ts">cancel</a>(scheduledRunID, { ...params }) -> ScheduledRunCancelResponse</code>

### Actions

Types:

- <code><a href="./src/resources/workflows/flows/actions.ts">ActionListResponse</a></code>
- <code><a href="./src/resources/workflows/flows/actions.ts">ActionAddResponse</a></code>
- <code><a href="./src/resources/workflows/flows/actions.ts">ActionRemoveResponse</a></code>
- <code><a href="./src/resources/workflows/flows/actions.ts">ActionReplaceResponse</a></code>

Methods:

- <code title="get /flows/{flowId}/actions">client.workflows.flows.actions.<a href="./src/resources/workflows/flows/actions.ts">list</a>(flowID) -> ActionListResponse</code>
- <code title="post /flows/{flowId}/actions">client.workflows.flows.actions.<a href="./src/resources/workflows/flows/actions.ts">add</a>(flowID, { ...params }) -> ActionAddResponse</code>
- <code title="delete /flows/{flowId}/actions/{flowActionId}">client.workflows.flows.actions.<a href="./src/resources/workflows/flows/actions.ts">remove</a>(flowActionID, { ...params }) -> ActionRemoveResponse</code>
- <code title="put /flows/{flowId}/actions">client.workflows.flows.actions.<a href="./src/resources/workflows/flows/actions.ts">replace</a>(flowID, { ...params }) -> ActionReplaceResponse</code>

### State

Types:

- <code><a href="./src/resources/workflows/flows/state.ts">StateListResponse</a></code>
- <code><a href="./src/resources/workflows/flows/state.ts">StateDeleteResponse</a></code>
- <code><a href="./src/resources/workflows/flows/state.ts">StateListVersionsResponse</a></code>

Methods:

- <code title="get /flows/{flowId}/state">client.workflows.flows.state.<a href="./src/resources/workflows/flows/state.ts">list</a>(flowID) -> StateListResponse</code>
- <code title="delete /flows/{flowId}/state/{key}">client.workflows.flows.state.<a href="./src/resources/workflows/flows/state.ts">delete</a>(key, { ...params }) -> StateDeleteResponse</code>
- <code title="get /flows/{flowId}/state/{key}/versions">client.workflows.flows.state.<a href="./src/resources/workflows/flows/state.ts">listVersions</a>(key, { ...params }) -> StateListVersionsResponse</code>

## Events

Types:

- <code><a href="./src/resources/workflows/events.ts">EventDryRunResponse</a></code>
- <code><a href="./src/resources/workflows/events.ts">EventIngestResponse</a></code>

Methods:

- <code title="post /events/dry-run">client.workflows.events.<a href="./src/resources/workflows/events.ts">dryRun</a>({ ...params }) -> EventDryRunResponse</code>
- <code title="post /events/ingest">client.workflows.events.<a href="./src/resources/workflows/events.ts">ingest</a>({ ...params }) -> EventIngestResponse</code>

## Executions

Types:

- <code><a href="./src/resources/workflows/executions.ts">ExecutionRetrieveResponse</a></code>
- <code><a href="./src/resources/workflows/executions.ts">ExecutionListResponse</a></code>
- <code><a href="./src/resources/workflows/executions.ts">ExecutionAbortResponse</a></code>
- <code><a href="./src/resources/workflows/executions.ts">ExecutionGetMetricsResponse</a></code>

Methods:

- <code title="get /executions/{executionId}">client.workflows.executions.<a href="./src/resources/workflows/executions.ts">retrieve</a>(executionID, { ...params }) -> ExecutionRetrieveResponse</code>
- <code title="get /executions">client.workflows.executions.<a href="./src/resources/workflows/executions.ts">list</a>({ ...params }) -> ExecutionListResponse</code>
- <code title="post /executions/{executionId}/abort">client.workflows.executions.<a href="./src/resources/workflows/executions.ts">abort</a>(executionID) -> ExecutionAbortResponse</code>
- <code title="get /executions/metrics">client.workflows.executions.<a href="./src/resources/workflows/executions.ts">getMetrics</a>({ ...params }) -> ExecutionGetMetricsResponse</code>

## Timezones

Types:

- <code><a href="./src/resources/workflows/timezones.ts">TimezoneListResponse</a></code>

Methods:

- <code title="get /timezones">client.workflows.timezones.<a href="./src/resources/workflows/timezones.ts">list</a>() -> TimezoneListResponse</code>

# Webhooks

Types:

- <code><a href="./src/resources/webhooks/webhooks.ts">WebhookCreateResponse</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">WebhookRetrieveResponse</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">WebhookUpdateResponse</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">WebhookListResponse</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">WebhookRotateSecretResponse</a></code>
- <code><a href="./src/resources/webhooks/webhooks.ts">WebhookTestDeliveryResponse</a></code>

Methods:

- <code title="post /webhooks">client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">create</a>({ ...params }) -> WebhookCreateResponse</code>
- <code title="get /webhooks/{id}">client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">retrieve</a>(id) -> WebhookRetrieveResponse</code>
- <code title="patch /webhooks/{id}">client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">update</a>(id, { ...params }) -> WebhookUpdateResponse</code>
- <code title="get /webhooks">client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">list</a>({ ...params }) -> WebhookListResponse</code>
- <code title="delete /webhooks/{id}">client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">delete</a>(id) -> void</code>
- <code title="post /webhooks/{id}/rotate-secret">client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">rotateSecret</a>(id) -> WebhookRotateSecretResponse</code>
- <code title="post /webhooks/{id}/test">client.webhooks.<a href="./src/resources/webhooks/webhooks.ts">testDelivery</a>(id) -> WebhookTestDeliveryResponse</code>

## Integrations

Types:

- <code><a href="./src/resources/webhooks/integrations.ts">IntegrationListResponse</a></code>
- <code><a href="./src/resources/webhooks/integrations.ts">IntegrationListTargetsResponse</a></code>

Methods:

- <code title="get /webhooks/integrations">client.webhooks.integrations.<a href="./src/resources/webhooks/integrations.ts">list</a>() -> IntegrationListResponse</code>
- <code title="get /webhooks/integrations/{capabilityId}/targets">client.webhooks.integrations.<a href="./src/resources/webhooks/integrations.ts">listTargets</a>(capabilityID, { ...params }) -> IntegrationListTargetsResponse</code>

## Deliveries

Types:

- <code><a href="./src/resources/webhooks/deliveries.ts">DeliveryListResponse</a></code>
- <code><a href="./src/resources/webhooks/deliveries.ts">DeliveryListForWebhookResponse</a></code>
- <code><a href="./src/resources/webhooks/deliveries.ts">DeliveryRetrieveAttemptsResponse</a></code>
- <code><a href="./src/resources/webhooks/deliveries.ts">DeliveryStatsResponse</a></code>

Methods:

- <code title="get /webhooks/deliveries">client.webhooks.deliveries.<a href="./src/resources/webhooks/deliveries.ts">list</a>({ ...params }) -> DeliveryListResponse</code>
- <code title="get /webhooks/{id}/deliveries">client.webhooks.deliveries.<a href="./src/resources/webhooks/deliveries.ts">listForWebhook</a>(id, { ...params }) -> DeliveryListForWebhookResponse</code>
- <code title="get /webhooks/{id}/deliveries/{deliveryId}">client.webhooks.deliveries.<a href="./src/resources/webhooks/deliveries.ts">retrieveAttempts</a>(deliveryID, { ...params }) -> DeliveryRetrieveAttemptsResponse</code>
- <code title="get /webhooks/deliveries/stats">client.webhooks.deliveries.<a href="./src/resources/webhooks/deliveries.ts">stats</a>({ ...params }) -> DeliveryStatsResponse</code>

# Mailboxes

Types:

- <code><a href="./src/resources/mailboxes/mailboxes.ts">MailboxCreateResponse</a></code>
- <code><a href="./src/resources/mailboxes/mailboxes.ts">MailboxRetrieveResponse</a></code>
- <code><a href="./src/resources/mailboxes/mailboxes.ts">MailboxUpdateResponse</a></code>
- <code><a href="./src/resources/mailboxes/mailboxes.ts">MailboxListResponse</a></code>
- <code><a href="./src/resources/mailboxes/mailboxes.ts">MailboxDeleteResponse</a></code>
- <code><a href="./src/resources/mailboxes/mailboxes.ts">MailboxCapacityResponse</a></code>
- <code><a href="./src/resources/mailboxes/mailboxes.ts">MailboxDisconnectResponse</a></code>
- <code><a href="./src/resources/mailboxes/mailboxes.ts">MailboxOtpResponse</a></code>
- <code><a href="./src/resources/mailboxes/mailboxes.ts">MailboxRestartResponse</a></code>
- <code><a href="./src/resources/mailboxes/mailboxes.ts">MailboxUncancelResponse</a></code>

Methods:

- <code title="post /mailboxes">client.mailboxes.<a href="./src/resources/mailboxes/mailboxes.ts">create</a>({ ...params }) -> MailboxCreateResponse</code>
- <code title="get /mailboxes/{mailboxId}">client.mailboxes.<a href="./src/resources/mailboxes/mailboxes.ts">retrieve</a>(mailboxID) -> MailboxRetrieveResponse</code>
- <code title="patch /mailboxes/{mailboxId}">client.mailboxes.<a href="./src/resources/mailboxes/mailboxes.ts">update</a>(mailboxID, { ...params }) -> MailboxUpdateResponse</code>
- <code title="get /mailboxes">client.mailboxes.<a href="./src/resources/mailboxes/mailboxes.ts">list</a>({ ...params }) -> MailboxListResponse</code>
- <code title="delete /mailboxes/{mailboxId}">client.mailboxes.<a href="./src/resources/mailboxes/mailboxes.ts">delete</a>(mailboxID) -> MailboxDeleteResponse</code>
- <code title="get /mailboxes/capacity">client.mailboxes.<a href="./src/resources/mailboxes/mailboxes.ts">capacity</a>() -> MailboxCapacityResponse</code>
- <code title="post /mailboxes/{mailboxId}/disconnect">client.mailboxes.<a href="./src/resources/mailboxes/mailboxes.ts">disconnect</a>(mailboxID) -> MailboxDisconnectResponse</code>
- <code title="get /mailboxes/{mailboxId}/otp">client.mailboxes.<a href="./src/resources/mailboxes/mailboxes.ts">otp</a>(mailboxID, { ...params }) -> MailboxOtpResponse</code>
- <code title="post /mailboxes/{mailboxId}/restart">client.mailboxes.<a href="./src/resources/mailboxes/mailboxes.ts">restart</a>(mailboxID, { ...params }) -> MailboxRestartResponse</code>
- <code title="post /mailboxes/{mailboxId}/uncancel">client.mailboxes.<a href="./src/resources/mailboxes/mailboxes.ts">uncancel</a>(mailboxID) -> MailboxUncancelResponse</code>

## Connections

Types:

- <code><a href="./src/resources/mailboxes/connections.ts">ConnectionCreateResponse</a></code>
- <code><a href="./src/resources/mailboxes/connections.ts">ConnectionRetrieveResponse</a></code>

Methods:

- <code title="post /mailboxes/connections">client.mailboxes.connections.<a href="./src/resources/mailboxes/connections.ts">create</a>({ ...params }) -> ConnectionCreateResponse</code>
- <code title="get /mailboxes/connections/{connectionId}">client.mailboxes.connections.<a href="./src/resources/mailboxes/connections.ts">retrieve</a>(connectionID) -> ConnectionRetrieveResponse</code>

## Messages

Types:

- <code><a href="./src/resources/mailboxes/messages.ts">MessageRetrieveResponse</a></code>
- <code><a href="./src/resources/mailboxes/messages.ts">MessageListResponse</a></code>

Methods:

- <code title="get /mailboxes/{mailboxId}/messages/{messageId}">client.mailboxes.messages.<a href="./src/resources/mailboxes/messages.ts">retrieve</a>(messageID, { ...params }) -> MessageRetrieveResponse</code>
- <code title="get /mailboxes/{mailboxId}/messages">client.mailboxes.messages.<a href="./src/resources/mailboxes/messages.ts">list</a>(mailboxID, { ...params }) -> MessageListResponse</code>

# RoutineFiles

Types:

- <code><a href="./src/resources/routine-files.ts">RoutineFileListResponse</a></code>
- <code><a href="./src/resources/routine-files.ts">RoutineFileDeleteManyResponse</a></code>
- <code><a href="./src/resources/routine-files.ts">RoutineFileListFoldersResponse</a></code>

Methods:

- <code title="get /routine-files">client.routineFiles.<a href="./src/resources/routine-files.ts">list</a>({ ...params }) -> RoutineFileListResponse</code>
- <code title="delete /routine-files/{fileId}">client.routineFiles.<a href="./src/resources/routine-files.ts">delete</a>(fileID) -> void</code>
- <code title="delete /routine-files">client.routineFiles.<a href="./src/resources/routine-files.ts">deleteMany</a>({ ...params }) -> RoutineFileDeleteManyResponse</code>
- <code title="get /routine-files/{fileId}/download">client.routineFiles.<a href="./src/resources/routine-files.ts">download</a>(fileID) -> void</code>
- <code title="get /routine-files/folders">client.routineFiles.<a href="./src/resources/routine-files.ts">listFolders</a>({ ...params }) -> RoutineFileListFoldersResponse</code>

# Routines

Types:

- <code><a href="./src/resources/routines/routines.ts">RoutineCreateResponse</a></code>
- <code><a href="./src/resources/routines/routines.ts">RoutineRetrieveResponse</a></code>
- <code><a href="./src/resources/routines/routines.ts">RoutineUpdateResponse</a></code>
- <code><a href="./src/resources/routines/routines.ts">RoutineListResponse</a></code>
- <code><a href="./src/resources/routines/routines.ts">RoutineDeleteResponse</a></code>
- <code><a href="./src/resources/routines/routines.ts">RoutineActivateResponse</a></code>
- <code><a href="./src/resources/routines/routines.ts">RoutineCapacityResponse</a></code>
- <code><a href="./src/resources/routines/routines.ts">RoutineCloneResponse</a></code>
- <code><a href="./src/resources/routines/routines.ts">RoutineDryRunResponse</a></code>
- <code><a href="./src/resources/routines/routines.ts">RoutineRunResponse</a></code>
- <code><a href="./src/resources/routines/routines.ts">RoutineTemplateContextResponse</a></code>
- <code><a href="./src/resources/routines/routines.ts">RoutineUnblockResponse</a></code>
- <code><a href="./src/resources/routines/routines.ts">RoutineValidateResponse</a></code>
- <code><a href="./src/resources/routines/routines.ts">RoutineVerifyResponse</a></code>

Methods:

- <code title="post /routines">client.routines.<a href="./src/resources/routines/routines.ts">create</a>({ ...params }) -> RoutineCreateResponse</code>
- <code title="get /routines/{flowId}">client.routines.<a href="./src/resources/routines/routines.ts">retrieve</a>(flowID) -> RoutineRetrieveResponse</code>
- <code title="patch /routines/{flowId}">client.routines.<a href="./src/resources/routines/routines.ts">update</a>(flowID, { ...params }) -> RoutineUpdateResponse</code>
- <code title="get /routines">client.routines.<a href="./src/resources/routines/routines.ts">list</a>({ ...params }) -> RoutineListResponse</code>
- <code title="delete /routines/{flowId}">client.routines.<a href="./src/resources/routines/routines.ts">delete</a>(flowID) -> RoutineDeleteResponse</code>
- <code title="post /routines/{flowId}/activate">client.routines.<a href="./src/resources/routines/routines.ts">activate</a>(flowID, { ...params }) -> RoutineActivateResponse</code>
- <code title="get /routines/capacity">client.routines.<a href="./src/resources/routines/routines.ts">capacity</a>({ ...params }) -> RoutineCapacityResponse</code>
- <code title="post /routines/{flowId}/clone">client.routines.<a href="./src/resources/routines/routines.ts">clone</a>(flowID, { ...params }) -> RoutineCloneResponse</code>
- <code title="post /routines/{flowId}/dry-run">client.routines.<a href="./src/resources/routines/routines.ts">dryRun</a>(flowID, { ...params }) -> RoutineDryRunResponse</code>
- <code title="post /routines/{flowId}/run">client.routines.<a href="./src/resources/routines/routines.ts">run</a>(flowID, { ...params }) -> RoutineRunResponse</code>
- <code title="get /routines/template-context">client.routines.<a href="./src/resources/routines/routines.ts">templateContext</a>({ ...params }) -> RoutineTemplateContextResponse</code>
- <code title="post /routines/{flowId}/unblock">client.routines.<a href="./src/resources/routines/routines.ts">unblock</a>(flowID) -> RoutineUnblockResponse</code>
- <code title="post /routines/validate">client.routines.<a href="./src/resources/routines/routines.ts">validate</a>({ ...params }) -> RoutineValidateResponse</code>
- <code title="post /routines/{flowId}/verify">client.routines.<a href="./src/resources/routines/routines.ts">verify</a>(flowID, { ...params }) -> RoutineVerifyResponse</code>

## Runs

Types:

- <code><a href="./src/resources/routines/runs.ts">RunRetrieveResponse</a></code>
- <code><a href="./src/resources/routines/runs.ts">RunListResponse</a></code>
- <code><a href="./src/resources/routines/runs.ts">RunAbortResponse</a></code>
- <code><a href="./src/resources/routines/runs.ts">RunMetricsResponse</a></code>

Methods:

- <code title="get /routines/runs/{executionId}">client.routines.runs.<a href="./src/resources/routines/runs.ts">retrieve</a>(executionID, { ...params }) -> RunRetrieveResponse</code>
- <code title="get /routines/runs">client.routines.runs.<a href="./src/resources/routines/runs.ts">list</a>({ ...params }) -> RunListResponse</code>
- <code title="post /routines/runs/{executionId}/abort">client.routines.runs.<a href="./src/resources/routines/runs.ts">abort</a>(executionID) -> RunAbortResponse</code>
- <code title="get /routines/runs/metrics">client.routines.runs.<a href="./src/resources/routines/runs.ts">metrics</a>({ ...params }) -> RunMetricsResponse</code>

## Batches

Types:

- <code><a href="./src/resources/routines/batches.ts">Batch</a></code>
- <code><a href="./src/resources/routines/batches.ts">BatchCondition</a></code>
- <code><a href="./src/resources/routines/batches.ts">BatchCounts</a></code>
- <code><a href="./src/resources/routines/batches.ts">BatchItem</a></code>
- <code><a href="./src/resources/routines/batches.ts">BatchItemResult</a></code>
- <code><a href="./src/resources/routines/batches.ts">BatchItemWithResult</a></code>
- <code><a href="./src/resources/routines/batches.ts">BatchCreateResponse</a></code>
- <code><a href="./src/resources/routines/batches.ts">BatchRetrieveResponse</a></code>
- <code><a href="./src/resources/routines/batches.ts">BatchUpdateResponse</a></code>
- <code><a href="./src/resources/routines/batches.ts">BatchListResponse</a></code>
- <code><a href="./src/resources/routines/batches.ts">BatchCancelResponse</a></code>
- <code><a href="./src/resources/routines/batches.ts">BatchListItemsResponse</a></code>

Methods:

- <code title="post /routines/{flowId}/batches">client.routines.batches.<a href="./src/resources/routines/batches.ts">create</a>(flowID, { ...params }) -> BatchCreateResponse</code>
- <code title="get /routines/{flowId}/batches/{batchId}">client.routines.batches.<a href="./src/resources/routines/batches.ts">retrieve</a>(batchID, { ...params }) -> BatchRetrieveResponse</code>
- <code title="patch /routines/{flowId}/batches/{batchId}">client.routines.batches.<a href="./src/resources/routines/batches.ts">update</a>(batchID, { ...params }) -> BatchUpdateResponse</code>
- <code title="get /routines/{flowId}/batches">client.routines.batches.<a href="./src/resources/routines/batches.ts">list</a>(flowID, { ...params }) -> BatchListResponse</code>
- <code title="post /routines/{flowId}/batches/{batchId}/cancel">client.routines.batches.<a href="./src/resources/routines/batches.ts">cancel</a>(batchID, { ...params }) -> BatchCancelResponse</code>
- <code title="get /routines/{flowId}/batches/{batchId}/items">client.routines.batches.<a href="./src/resources/routines/batches.ts">listItems</a>(batchID, { ...params }) -> BatchListItemsResponse</code>
- <code title="get /routines/{flowId}/batches/{batchId}/results">client.routines.batches.<a href="./src/resources/routines/batches.ts">results</a>(batchID, { ...params }) -> BatchItemWithResult</code>

## BatchSchedules

Types:

- <code><a href="./src/resources/routines/batch-schedules/batch-schedules.ts">BatchSchedule</a></code>
- <code><a href="./src/resources/routines/batch-schedules/batch-schedules.ts">BatchScheduleCronRule</a></code>
- <code><a href="./src/resources/routines/batch-schedules/batch-schedules.ts">BatchScheduleOccurrence</a></code>
- <code><a href="./src/resources/routines/batch-schedules/batch-schedules.ts">BatchScheduleOnceRule</a></code>
- <code><a href="./src/resources/routines/batch-schedules/batch-schedules.ts">BatchScheduleRecurringRule</a></code>
- <code><a href="./src/resources/routines/batch-schedules/batch-schedules.ts">BatchScheduleSummary</a></code>
- <code><a href="./src/resources/routines/batch-schedules/batch-schedules.ts">BatchScheduleCreateResponse</a></code>
- <code><a href="./src/resources/routines/batch-schedules/batch-schedules.ts">BatchScheduleRetrieveResponse</a></code>
- <code><a href="./src/resources/routines/batch-schedules/batch-schedules.ts">BatchScheduleUpdateResponse</a></code>
- <code><a href="./src/resources/routines/batch-schedules/batch-schedules.ts">BatchScheduleListResponse</a></code>

Methods:

- <code title="post /routines/{flowId}/batch-schedules">client.routines.batchSchedules.<a href="./src/resources/routines/batch-schedules/batch-schedules.ts">create</a>(flowID, { ...params }) -> BatchScheduleCreateResponse</code>
- <code title="get /routines/{flowId}/batch-schedules/{scheduleId}">client.routines.batchSchedules.<a href="./src/resources/routines/batch-schedules/batch-schedules.ts">retrieve</a>(scheduleID, { ...params }) -> BatchScheduleRetrieveResponse</code>
- <code title="patch /routines/{flowId}/batch-schedules/{scheduleId}">client.routines.batchSchedules.<a href="./src/resources/routines/batch-schedules/batch-schedules.ts">update</a>(scheduleID, { ...params }) -> BatchScheduleUpdateResponse</code>
- <code title="get /routines/{flowId}/batch-schedules">client.routines.batchSchedules.<a href="./src/resources/routines/batch-schedules/batch-schedules.ts">list</a>(flowID, { ...params }) -> BatchScheduleListResponse</code>
- <code title="delete /routines/{flowId}/batch-schedules/{scheduleId}">client.routines.batchSchedules.<a href="./src/resources/routines/batch-schedules/batch-schedules.ts">delete</a>(scheduleID, { ...params }) -> void</code>

### Occurrences

Types:

- <code><a href="./src/resources/routines/batch-schedules/occurrences.ts">OccurrenceUpdateResponse</a></code>
- <code><a href="./src/resources/routines/batch-schedules/occurrences.ts">OccurrenceListResponse</a></code>

Methods:

- <code title="patch /routines/{flowId}/batch-schedules/{scheduleId}/occurrences/{occurrenceId}">client.routines.batchSchedules.occurrences.<a href="./src/resources/routines/batch-schedules/occurrences.ts">update</a>(occurrenceID, { ...params }) -> OccurrenceUpdateResponse</code>
- <code title="get /routines/{flowId}/batch-schedules/{scheduleId}/occurrences">client.routines.batchSchedules.occurrences.<a href="./src/resources/routines/batch-schedules/occurrences.ts">list</a>(scheduleID, { ...params }) -> OccurrenceListResponse</code>

## ScheduledRuns

Types:

- <code><a href="./src/resources/routines/scheduled-runs.ts">ScheduledRunCreateResponse</a></code>
- <code><a href="./src/resources/routines/scheduled-runs.ts">ScheduledRunListResponse</a></code>
- <code><a href="./src/resources/routines/scheduled-runs.ts">ScheduledRunCancelResponse</a></code>

Methods:

- <code title="post /routines/{flowId}/scheduled-runs">client.routines.scheduledRuns.<a href="./src/resources/routines/scheduled-runs.ts">create</a>(flowID, { ...params }) -> ScheduledRunCreateResponse</code>
- <code title="get /routines/{flowId}/scheduled-runs">client.routines.scheduledRuns.<a href="./src/resources/routines/scheduled-runs.ts">list</a>(flowID, { ...params }) -> ScheduledRunListResponse</code>
- <code title="post /routines/{flowId}/scheduled-runs/{scheduledRunId}/cancel">client.routines.scheduledRuns.<a href="./src/resources/routines/scheduled-runs.ts">cancel</a>(scheduledRunID, { ...params }) -> ScheduledRunCancelResponse</code>

## State

Types:

- <code><a href="./src/resources/routines/state.ts">StateListResponse</a></code>
- <code><a href="./src/resources/routines/state.ts">StateDeleteResponse</a></code>
- <code><a href="./src/resources/routines/state.ts">StateListVersionsResponse</a></code>

Methods:

- <code title="get /routines/{flowId}/state">client.routines.state.<a href="./src/resources/routines/state.ts">list</a>(flowID) -> StateListResponse</code>
- <code title="delete /routines/{flowId}/state/{key}">client.routines.state.<a href="./src/resources/routines/state.ts">delete</a>(key, { ...params }) -> StateDeleteResponse</code>
- <code title="get /routines/{flowId}/state/{key}/versions">client.routines.state.<a href="./src/resources/routines/state.ts">listVersions</a>(key, { ...params }) -> StateListVersionsResponse</code>

## Actions

Types:

- <code><a href="./src/resources/routines/actions.ts">ActionCreateResponse</a></code>
- <code><a href="./src/resources/routines/actions.ts">ActionListResponse</a></code>
- <code><a href="./src/resources/routines/actions.ts">ActionDeleteResponse</a></code>
- <code><a href="./src/resources/routines/actions.ts">ActionReplaceResponse</a></code>

Methods:

- <code title="post /routines/{flowId}/actions">client.routines.actions.<a href="./src/resources/routines/actions.ts">create</a>(flowID, { ...params }) -> ActionCreateResponse</code>
- <code title="get /routines/{flowId}/actions">client.routines.actions.<a href="./src/resources/routines/actions.ts">list</a>(flowID) -> ActionListResponse</code>
- <code title="delete /routines/{flowId}/actions/{flowActionId}">client.routines.actions.<a href="./src/resources/routines/actions.ts">delete</a>(flowActionID, { ...params }) -> ActionDeleteResponse</code>
- <code title="put /routines/{flowId}/actions">client.routines.actions.<a href="./src/resources/routines/actions.ts">replace</a>(flowID, { ...params }) -> ActionReplaceResponse</code>

## Delivery

Types:

- <code><a href="./src/resources/routines/delivery.ts">DeliveryRetrieveResponse</a></code>
- <code><a href="./src/resources/routines/delivery.ts">DeliveryUpdateResponse</a></code>
- <code><a href="./src/resources/routines/delivery.ts">DeliveryOptionsResponse</a></code>

Methods:

- <code title="get /routines/{flowId}/delivery">client.routines.delivery.<a href="./src/resources/routines/delivery.ts">retrieve</a>(flowID) -> DeliveryRetrieveResponse</code>
- <code title="patch /routines/{flowId}/delivery">client.routines.delivery.<a href="./src/resources/routines/delivery.ts">update</a>(flowID, { ...params }) -> DeliveryUpdateResponse</code>
- <code title="get /routines/{flowId}/delivery-options">client.routines.delivery.<a href="./src/resources/routines/delivery.ts">options</a>(flowID) -> DeliveryOptionsResponse</code>

## Repairs

Types:

- <code><a href="./src/resources/routines/repairs.ts">RepairRetrieveResponse</a></code>
- <code><a href="./src/resources/routines/repairs.ts">RepairListResponse</a></code>

Methods:

- <code title="get /routines/{flowId}/repairs/{episodeId}">client.routines.repairs.<a href="./src/resources/routines/repairs.ts">retrieve</a>(episodeID, { ...params }) -> RepairRetrieveResponse</code>
- <code title="get /routines/{flowId}/repairs">client.routines.repairs.<a href="./src/resources/routines/repairs.ts">list</a>(flowID) -> RepairListResponse</code>

## Document

Types:

- <code><a href="./src/resources/routines/document.ts">DocumentCreateResponse</a></code>
- <code><a href="./src/resources/routines/document.ts">DocumentRetrieveResponse</a></code>
- <code><a href="./src/resources/routines/document.ts">DocumentReplaceResponse</a></code>
- <code><a href="./src/resources/routines/document.ts">DocumentSchemaResponse</a></code>
- <code><a href="./src/resources/routines/document.ts">DocumentValidateResponse</a></code>

Methods:

- <code title="post /routines/document">client.routines.document.<a href="./src/resources/routines/document.ts">create</a>({ ...params }) -> DocumentCreateResponse</code>
- <code title="get /routines/{flowId}/document">client.routines.document.<a href="./src/resources/routines/document.ts">retrieve</a>(flowID) -> DocumentRetrieveResponse</code>
- <code title="put /routines/{flowId}/document">client.routines.document.<a href="./src/resources/routines/document.ts">replace</a>(flowID, { ...params }) -> DocumentReplaceResponse</code>
- <code title="get /routines/document-schema">client.routines.document.<a href="./src/resources/routines/document.ts">schema</a>({ ...params }) -> DocumentSchemaResponse</code>
- <code title="post /routines/document/validate">client.routines.document.<a href="./src/resources/routines/document.ts">validate</a>({ ...params }) -> DocumentValidateResponse</code>

# Files

Types:

- <code><a href="./src/resources/files.ts">FileRetrieveResponse</a></code>
- <code><a href="./src/resources/files.ts">FileListResponse</a></code>
- <code><a href="./src/resources/files.ts">FileUsageResponse</a></code>

Methods:

- <code title="get /files/{id}">client.files.<a href="./src/resources/files.ts">retrieve</a>(id) -> FileRetrieveResponse</code>
- <code title="get /files">client.files.<a href="./src/resources/files.ts">list</a>({ ...params }) -> FileListResponse</code>
- <code title="delete /files/{id}">client.files.<a href="./src/resources/files.ts">delete</a>(id) -> void</code>
- <code title="get /files/{id}/contents">client.files.<a href="./src/resources/files.ts">contents</a>(id) -> void</code>
- <code title="get /files/usage">client.files.<a href="./src/resources/files.ts">usage</a>() -> FileUsageResponse</code>

# Marketplace

## Functions

Types:

- <code><a href="./src/resources/marketplace/functions.ts">FunctionRetrieveResponse</a></code>
- <code><a href="./src/resources/marketplace/functions.ts">FunctionListResponse</a></code>
- <code><a href="./src/resources/marketplace/functions.ts">FunctionListVersionsResponse</a></code>

Methods:

- <code title="get /marketplace/functions/{slug}">client.marketplace.functions.<a href="./src/resources/marketplace/functions.ts">retrieve</a>(slug) -> FunctionRetrieveResponse</code>
- <code title="get /marketplace/functions">client.marketplace.functions.<a href="./src/resources/marketplace/functions.ts">list</a>({ ...params }) -> FunctionListResponse</code>
- <code title="get /marketplace/functions/{slug}/versions">client.marketplace.functions.<a href="./src/resources/marketplace/functions.ts">listVersions</a>(slug) -> FunctionListVersionsResponse</code>

## Installations

Types:

- <code><a href="./src/resources/marketplace/installations.ts">InstallationListResponse</a></code>

Methods:

- <code title="get /marketplace/installations">client.marketplace.installations.<a href="./src/resources/marketplace/installations.ts">list</a>() -> InstallationListResponse</code>

# Agents

Types:

- <code><a href="./src/resources/agents/agents.ts">AgentCreateResponse</a></code>
- <code><a href="./src/resources/agents/agents.ts">AgentListResponse</a></code>
- <code><a href="./src/resources/agents/agents.ts">AgentModelProfilesResponse</a></code>

Methods:

- <code title="post /agents">client.agents.<a href="./src/resources/agents/agents.ts">create</a>({ ...params }) -> AgentCreateResponse</code>
- <code title="get /agents">client.agents.<a href="./src/resources/agents/agents.ts">list</a>() -> AgentListResponse</code>
- <code title="get /agents/model-profiles">client.agents.<a href="./src/resources/agents/agents.ts">modelProfiles</a>() -> AgentModelProfilesResponse</code>

## Profile

Types:

- <code><a href="./src/resources/agents/profile.ts">ProfileUpdateResponse</a></code>

Methods:

- <code title="patch /agents/{agentId}/profile">client.agents.profile.<a href="./src/resources/agents/profile.ts">update</a>(agentID, { ...params }) -> ProfileUpdateResponse</code>

## Files

Types:

- <code><a href="./src/resources/agents/files.ts">FileUpdateResponse</a></code>
- <code><a href="./src/resources/agents/files.ts">FileListResponse</a></code>
- <code><a href="./src/resources/agents/files.ts">FileDeleteResponse</a></code>
- <code><a href="./src/resources/agents/files.ts">FileCancelPendingResponse</a></code>
- <code><a href="./src/resources/agents/files.ts">FileConfirmResponse</a></code>
- <code><a href="./src/resources/agents/files.ts">FileListAllResponse</a></code>
- <code><a href="./src/resources/agents/files.ts">FileUploadURLResponse</a></code>

Methods:

- <code title="patch /agents/files/{fileId}">client.agents.files.<a href="./src/resources/agents/files.ts">update</a>(fileID, { ...params }) -> FileUpdateResponse</code>
- <code title="get /agents/{agentId}/files">client.agents.files.<a href="./src/resources/agents/files.ts">list</a>(agentID, { ...params }) -> FileListResponse</code>
- <code title="delete /agents/files/{fileId}">client.agents.files.<a href="./src/resources/agents/files.ts">delete</a>(fileID) -> FileDeleteResponse</code>
- <code title="delete /agents/files/{fileId}/pending">client.agents.files.<a href="./src/resources/agents/files.ts">cancelPending</a>(fileID) -> FileCancelPendingResponse</code>
- <code title="post /agents/files/{fileId}/confirm">client.agents.files.<a href="./src/resources/agents/files.ts">confirm</a>(fileID) -> FileConfirmResponse</code>
- <code title="get /agents/files/{fileId}/download">client.agents.files.<a href="./src/resources/agents/files.ts">download</a>(fileID) -> void</code>
- <code title="get /agents/files">client.agents.files.<a href="./src/resources/agents/files.ts">listAll</a>({ ...params }) -> FileListAllResponse</code>
- <code title="post /agents/files/upload-url">client.agents.files.<a href="./src/resources/agents/files.ts">uploadURL</a>({ ...params }) -> FileUploadURLResponse</code>

## Conversations

Types:

- <code><a href="./src/resources/agents/conversations.ts">ConversationCreateResponse</a></code>
- <code><a href="./src/resources/agents/conversations.ts">ConversationListResponse</a></code>

Methods:

- <code title="post /agents/{agentId}/chat/sessions">client.agents.conversations.<a href="./src/resources/agents/conversations.ts">create</a>(agentID, { ...params }) -> ConversationCreateResponse</code>
- <code title="get /agents/{agentId}/chat/sessions">client.agents.conversations.<a href="./src/resources/agents/conversations.ts">list</a>(agentID, { ...params }) -> ConversationListResponse</code>

## Requests

Types:

- <code><a href="./src/resources/agents/requests.ts">RequestRetrieveResponse</a></code>
- <code><a href="./src/resources/agents/requests.ts">RequestListResponse</a></code>
- <code><a href="./src/resources/agents/requests.ts">RequestListForAgentResponse</a></code>
- <code><a href="./src/resources/agents/requests.ts">RequestRetrieveBySessionResponse</a></code>

Methods:

- <code title="get /agents/requests/{requestId}">client.agents.requests.<a href="./src/resources/agents/requests.ts">retrieve</a>(requestID) -> RequestRetrieveResponse</code>
- <code title="get /agents/requests">client.agents.requests.<a href="./src/resources/agents/requests.ts">list</a>({ ...params }) -> RequestListResponse</code>
- <code title="get /agents/{agentId}/requests">client.agents.requests.<a href="./src/resources/agents/requests.ts">listForAgent</a>(agentID, { ...params }) -> RequestListForAgentResponse</code>
- <code title="get /agents/sessions/{sessionId}/request">client.agents.requests.<a href="./src/resources/agents/requests.ts">retrieveBySession</a>(sessionID) -> RequestRetrieveBySessionResponse</code>

## Routines

Types:

- <code><a href="./src/resources/agents/routines.ts">RoutineCreateResponse</a></code>
- <code><a href="./src/resources/agents/routines.ts">RoutineCloneResponse</a></code>

Methods:

- <code title="post /agents/{agentId}/routines">client.agents.routines.<a href="./src/resources/agents/routines.ts">create</a>(agentID, { ...params }) -> RoutineCreateResponse</code>
- <code title="post /agents/{agentId}/routines/{routineId}/clone">client.agents.routines.<a href="./src/resources/agents/routines.ts">clone</a>(routineID, { ...params }) -> RoutineCloneResponse</code>

# Assistant

## Conversations

Types:

- <code><a href="./src/resources/assistant/conversations.ts">ConversationCreateResponse</a></code>
- <code><a href="./src/resources/assistant/conversations.ts">ConversationUpdateResponse</a></code>
- <code><a href="./src/resources/assistant/conversations.ts">ConversationListResponse</a></code>
- <code><a href="./src/resources/assistant/conversations.ts">ConversationAbortResponse</a></code>
- <code><a href="./src/resources/assistant/conversations.ts">ConversationAnswerPermissionResponse</a></code>
- <code><a href="./src/resources/assistant/conversations.ts">ConversationAnswerQuestionResponse</a></code>
- <code><a href="./src/resources/assistant/conversations.ts">ConversationHistoryResponse</a></code>
- <code><a href="./src/resources/assistant/conversations.ts">ConversationRejectQuestionResponse</a></code>
- <code><a href="./src/resources/assistant/conversations.ts">ConversationSendResponse</a></code>
- <code><a href="./src/resources/assistant/conversations.ts">ConversationStreamResponse</a></code>

Methods:

- <code title="post /assistant/chat/sessions">client.assistant.conversations.<a href="./src/resources/assistant/conversations.ts">create</a>({ ...params }) -> ConversationCreateResponse</code>
- <code title="patch /assistant/chat/sessions/{id}">client.assistant.conversations.<a href="./src/resources/assistant/conversations.ts">update</a>(id, { ...params }) -> ConversationUpdateResponse</code>
- <code title="get /assistant/chat/sessions">client.assistant.conversations.<a href="./src/resources/assistant/conversations.ts">list</a>({ ...params }) -> ConversationListResponse</code>
- <code title="post /assistant/chat/abort">client.assistant.conversations.<a href="./src/resources/assistant/conversations.ts">abort</a>({ ...params }) -> ConversationAbortResponse</code>
- <code title="post /assistant/chat/permission">client.assistant.conversations.<a href="./src/resources/assistant/conversations.ts">answerPermission</a>({ ...params }) -> ConversationAnswerPermissionResponse</code>
- <code title="post /assistant/chat/question">client.assistant.conversations.<a href="./src/resources/assistant/conversations.ts">answerQuestion</a>({ ...params }) -> ConversationAnswerQuestionResponse</code>
- <code title="get /assistant/chat/sessions/{id}/messages">client.assistant.conversations.<a href="./src/resources/assistant/conversations.ts">history</a>(id, { ...params }) -> ConversationHistoryResponse</code>
- <code title="post /assistant/chat/question/reject">client.assistant.conversations.<a href="./src/resources/assistant/conversations.ts">rejectQuestion</a>({ ...params }) -> ConversationRejectQuestionResponse</code>
- <code title="post /assistant/chat/message">client.assistant.conversations.<a href="./src/resources/assistant/conversations.ts">send</a>({ ...params }) -> ConversationSendResponse</code>
- <code title="get /assistant/chat/stream">client.assistant.conversations.<a href="./src/resources/assistant/conversations.ts">stream</a>({ ...params }) -> string</code>

# Messages

Types:

- <code><a href="./src/resources/messages/messages.ts">MessageRetrieveResponse</a></code>
- <code><a href="./src/resources/messages/messages.ts">MessageListResponse</a></code>

Methods:

- <code title="get /numbers/messages/{id}">client.messages.<a href="./src/resources/messages/messages.ts">retrieve</a>(id) -> MessageRetrieveResponse</code>
- <code title="get /numbers/messages">client.messages.<a href="./src/resources/messages/messages.ts">list</a>({ ...params }) -> MessageListResponse</code>

## Conversations

Types:

- <code><a href="./src/resources/messages/conversations.ts">ConversationListResponse</a></code>
- <code><a href="./src/resources/messages/conversations.ts">ConversationMarkReadResponse</a></code>

Methods:

- <code title="get /numbers/messages/conversations">client.messages.conversations.<a href="./src/resources/messages/conversations.ts">list</a>({ ...params }) -> ConversationListResponse</code>
- <code title="post /numbers/messages/conversations/read">client.messages.conversations.<a href="./src/resources/messages/conversations.ts">markRead</a>({ ...params }) -> ConversationMarkReadResponse</code>

# Numbers

Types:

- <code><a href="./src/resources/numbers/numbers.ts">NumberCreateResponse</a></code>
- <code><a href="./src/resources/numbers/numbers.ts">NumberRetrieveResponse</a></code>
- <code><a href="./src/resources/numbers/numbers.ts">NumberUpdateResponse</a></code>
- <code><a href="./src/resources/numbers/numbers.ts">NumberListResponse</a></code>
- <code><a href="./src/resources/numbers/numbers.ts">NumberDeleteResponse</a></code>
- <code><a href="./src/resources/numbers/numbers.ts">NumberCapacityResponse</a></code>
- <code><a href="./src/resources/numbers/numbers.ts">NumberCountriesResponse</a></code>

Methods:

- <code title="post /numbers/phones">client.numbers.<a href="./src/resources/numbers/numbers.ts">create</a>({ ...params }) -> NumberCreateResponse</code>
- <code title="get /numbers/phones/{id}">client.numbers.<a href="./src/resources/numbers/numbers.ts">retrieve</a>(id) -> NumberRetrieveResponse</code>
- <code title="patch /numbers/phones/{id}">client.numbers.<a href="./src/resources/numbers/numbers.ts">update</a>(id, { ...params }) -> NumberUpdateResponse</code>
- <code title="get /numbers/phones">client.numbers.<a href="./src/resources/numbers/numbers.ts">list</a>({ ...params }) -> NumberListResponse</code>
- <code title="delete /numbers/phones/{id}">client.numbers.<a href="./src/resources/numbers/numbers.ts">delete</a>(id) -> NumberDeleteResponse</code>
- <code title="get /numbers/phones/capacity">client.numbers.<a href="./src/resources/numbers/numbers.ts">capacity</a>({ ...params }) -> NumberCapacityResponse</code>
- <code title="get /numbers/phones/countries">client.numbers.<a href="./src/resources/numbers/numbers.ts">countries</a>() -> NumberCountriesResponse</code>

## Messages

Types:

- <code><a href="./src/resources/numbers/messages.ts">MessageDeletion</a></code>
- <code><a href="./src/resources/numbers/messages.ts">MessageListResponse</a></code>
- <code><a href="./src/resources/numbers/messages.ts">MessageDeleteResponse</a></code>
- <code><a href="./src/resources/numbers/messages.ts">MessageSendResponse</a></code>

Methods:

- <code title="get /numbers/phones/{id}/messages">client.numbers.messages.<a href="./src/resources/numbers/messages.ts">list</a>(id, { ...params }) -> MessageListResponse</code>
- <code title="delete /numbers/messages/{id}">client.numbers.messages.<a href="./src/resources/numbers/messages.ts">delete</a>(id) -> MessageDeleteResponse</code>
- <code title="post /numbers/phones/{id}/messages">client.numbers.messages.<a href="./src/resources/numbers/messages.ts">send</a>(id, { ...params }) -> MessageSendResponse</code>

# Store

## Apps

Types:

- <code><a href="./src/resources/store/apps.ts">AppListResponse</a></code>

Methods:

- <code title="get /store/apps">client.store.apps.<a href="./src/resources/store/apps.ts">list</a>({ ...params }) -> AppListResponse</code>

## Requests

Types:

- <code><a href="./src/resources/store/requests.ts">RequestCreateResponse</a></code>

Methods:

- <code title="post /store/requests">client.store.requests.<a href="./src/resources/store/requests.ts">create</a>({ ...params }) -> RequestCreateResponse</code>
