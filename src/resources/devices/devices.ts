// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as ActionsAPI from './actions';
import {
  ActionGlobalParams,
  ActionOverlayVisibleParams,
  ActionOverlayVisibleResponse,
  ActionSetOverlayVisibleParams,
  ActionSwipeParams,
  ActionTapParams,
  Actions,
} from './actions';
import * as AppsAPI from './apps';
import {
  AppDeleteParams,
  AppGrantPermissionParams,
  AppInstallParams,
  AppListInstallsParams,
  AppListInstallsResponse,
  AppListParams,
  AppListResponse,
  AppRevokePermissionParams,
  AppStartParams,
  AppStopParams,
  Apps,
} from './apps';
import * as BrowserAPI from './browser';
import { Browser, BrowserExecuteScriptParams, BrowserExecuteScriptResponse } from './browser';
import * as ClipboardAPI from './clipboard';
import { Clipboard, ClipboardGetParams, ClipboardGetResponse, ClipboardSetParams } from './clipboard';
import * as DeepLinkAPI from './deep-link';
import { DeepLink, DeepLinkExecuteDeepLinkParams } from './deep-link';
import * as FilesAPI from './files';
import {
  FileDeleteParams,
  FileDownloadParams,
  FileDownloadResponse,
  FileListParams,
  FileListResponse,
  FileUploadParams,
  Files,
} from './files';
import * as IdleTimeoutAPI from './idle-timeout';
import {
  IdleTimeout,
  IdleTimeoutRetrieveResponse,
  IdleTimeoutUpdateParams,
  IdleTimeoutUpdateResponse,
} from './idle-timeout';
import * as KeyboardAPI from './keyboard';
import { Keyboard, KeyboardClearParams, KeyboardKeyParams, KeyboardWriteParams } from './keyboard';
import * as KioskAPI from './kiosk';
import { Kiosk, KioskDisableParams, KioskEnableParams } from './kiosk';
import * as LanguageAPI from './language';
import { Language, LanguageGetParams, LanguageGetResponse, LanguageSetParams } from './language';
import * as LocationAPI from './location';
import { Location, LocationGetParams, LocationResetParams, LocationSetParams } from './location';
import * as NumberAPI from './number';
import {
  Number,
  NumberBindParams,
  NumberBindResponse,
  NumberRetrieveParams,
  NumberRetrieveResponse,
  NumberUnbindParams,
  NumberUnbindResponse,
} from './number';
import * as PackagesAPI from './packages';
import { PackageListParams, PackageListResponse, Packages } from './packages';
import * as ProfileAPI from './profile';
import { Profile, ProfileUpdateParams } from './profile';
import * as ProxyAPI from './proxy';
import {
  Proxy as ProxyAPIProxy,
  ProxyConnectParams,
  ProxyDisconnectParams,
  ProxyStatusParams,
  ProxyStatusResponse,
} from './proxy';
import * as RecordingsAPI from './recordings';
import {
  RecordingDeleteParams,
  RecordingListAllParams,
  RecordingListAllResponse,
  RecordingListParams,
  RecordingListResponse,
  RecordingScreenshotsParams,
  RecordingScreenshotsResponse,
  RecordingStartParams,
  RecordingStartResponse,
  RecordingStatusParams,
  RecordingStatusResponse,
  RecordingStopParams,
  RecordingStopResponse,
  RecordingTrajectoryParams,
  RecordingVideoParams,
  Recordings,
} from './recordings';
import * as ScreenshotsAPI from './screenshots';
import {
  ScreenshotCaptureParams,
  ScreenshotCaptureResponse,
  ScreenshotDeleteParams,
  ScreenshotImageParams,
  ScreenshotListAllParams,
  ScreenshotListAllResponse,
  ScreenshotListParams,
  ScreenshotListResponse,
  ScreenshotSaveParams,
  ScreenshotSaveResponse,
  Screenshots,
} from './screenshots';
import * as StateAPI from './state';
import {
  A11YNode,
  State,
  StateScreenshotParams,
  StateScreenshotResponse,
  StateTimeParams,
  StateTimeResponse,
  StateUiParams,
  StateUiResponse,
} from './state';
import * as TasksAPI from './tasks';
import { TaskListParams, TaskListResponse, Tasks } from './tasks';
import * as TimezoneAPI from './timezone';
import { Timezone, TimezoneGetParams, TimezoneGetResponse, TimezoneSetParams } from './timezone';
import * as TrafficSessionsAPI from './traffic-sessions';
import {
  TrafficSessionCreateParams,
  TrafficSessionCreateResponse,
  TrafficSessionDeleteParams,
  TrafficSessionDeleteResponse,
  TrafficSessionListParams,
  TrafficSessionListResponse,
  TrafficSessionRetrieveParams,
  TrafficSessionRetrieveResponse,
  TrafficSessions,
} from './traffic-sessions';
import * as EsimAPI from './esim/esim';
import {
  Esim,
  EsimActivateParams,
  EsimActivateResponse,
  EsimEnableParams,
  EsimListParams,
  EsimListResponse,
  EsimRemoveParams,
  EsimSetRoamingParams,
  EsimStatusParams,
  EsimStatusResponse,
} from './esim/esim';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Devices extends APIResource {
  idleTimeout: IdleTimeoutAPI.IdleTimeout = new IdleTimeoutAPI.IdleTimeout(this._client);
  actions: ActionsAPI.Actions = new ActionsAPI.Actions(this._client);
  apps: AppsAPI.Apps = new AppsAPI.Apps(this._client);
  esim: EsimAPI.Esim = new EsimAPI.Esim(this._client);
  files: FilesAPI.Files = new FilesAPI.Files(this._client);
  keyboard: KeyboardAPI.Keyboard = new KeyboardAPI.Keyboard(this._client);
  location: LocationAPI.Location = new LocationAPI.Location(this._client);
  packages: PackagesAPI.Packages = new PackagesAPI.Packages(this._client);
  profile: ProfileAPI.Profile = new ProfileAPI.Profile(this._client);
  proxy: ProxyAPI.Proxy = new ProxyAPI.Proxy(this._client);
  screenshots: ScreenshotsAPI.Screenshots = new ScreenshotsAPI.Screenshots(this._client);
  state: StateAPI.State = new StateAPI.State(this._client);
  tasks: TasksAPI.Tasks = new TasksAPI.Tasks(this._client);
  clipboard: ClipboardAPI.Clipboard = new ClipboardAPI.Clipboard(this._client);
  timezone: TimezoneAPI.Timezone = new TimezoneAPI.Timezone(this._client);
  language: LanguageAPI.Language = new LanguageAPI.Language(this._client);
  deepLink: DeepLinkAPI.DeepLink = new DeepLinkAPI.DeepLink(this._client);
  browser: BrowserAPI.Browser = new BrowserAPI.Browser(this._client);
  kiosk: KioskAPI.Kiosk = new KioskAPI.Kiosk(this._client);
  recordings: RecordingsAPI.Recordings = new RecordingsAPI.Recordings(this._client);
  trafficSessions: TrafficSessionsAPI.TrafficSessions = new TrafficSessionsAPI.TrafficSessions(this._client);
  number: NumberAPI.Number = new NumberAPI.Number(this._client);

  /**
   * Requests a new device from the specification in the request body. Optional query
   * parameters select the canonical device type, country, billing mode, and base
   * profile. Returns the device, its resolved billing strategy, and its stream
   * token.
   */
  create(params: DeviceCreateParams, options?: RequestOptions): APIPromise<DeviceCreateResponse> {
    const { billing, query_country, deviceType, profileId, template, ...body } = params;
    return this._client.post('/devices', {
      query: { billing, country: query_country, deviceType, profileId, template },
      body,
      ...options,
    });
  }

  /**
   * Returns the current state and metadata for a single device, including its
   * lifecycle state, type, stream URL, billing strategy, and timestamps. A stream
   * token is included while the device is active, but may be omitted when it cannot
   * be read at that moment. Refetch the device to obtain the stream token.
   */
  retrieve(deviceID: string, options?: RequestOptions): APIPromise<DeviceRetrieveResponse> {
    return this._client.get(path`/devices/${deviceID}`, options);
  }

  /**
   * Returns a paginated list of the user's devices along with pagination metadata.
   * By default every device except terminated and unknown-state ones is listed,
   * including stopped and maintenance devices; narrow with e.g. `state=ready` or
   * `state=stopped,maintenance`, and pass `state=terminated` or `state=unknown` to
   * see those.
   */
  list(
    query: DeviceListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<DeviceListResponse> {
    return this._client.get('/devices', { query, ...options });
  }

  /**
   * Deprecated: use GET /devices/summary instead. Returns the number of active
   * claimed devices for the user, broken down by device type, in the legacy response
   * shape.
   *
   * @deprecated
   */
  count(options?: RequestOptions): APIPromise<DeviceCountResponse> {
    return this._client.get('/devices/count', options);
  }

  /**
   * Returns a live snapshot of the device profile that apps on the device see,
   * including model, display, identifiers, and carrier. Devices without fingerprint
   * support return an unsupported-feature error.
   */
  fingerprint(
    deviceID: string,
    params: DeviceFingerprintParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<DeviceFingerprintResponse> {
    const { 'X-Device-Display-ID': xDeviceDisplayID } = params ?? {};
    return this._client.get(path`/devices/${deviceID}/fingerprint`, {
      ...options,
      headers: buildHeaders([
        {
          ...(xDeviceDisplayID?.toString() != null ?
            { 'X-Device-Display-ID': xDeviceDisplayID?.toString() }
          : undefined),
        },
        options?.headers,
      ]),
    });
  }

  /**
   * Triggers a reboot of the device. The device transitions through its reboot
   * lifecycle and becomes ready again once the restart completes. Only devices whose
   * capabilities report `reboot=true` can be rebooted. Personal (BYOD) devices
   * cannot be rebooted remotely: the request is refused with 400
   * `DEVICE_TOOL_UNSUPPORTED` and nothing happens on the device.
   */
  reboot(deviceID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.post(path`/devices/${deviceID}/reboot`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Resets the device. `mode` selects what is erased: `full` (factory reset: apps,
   * accounts, storage, new identity) or `identity` (new fingerprint, apps and data
   * kept). Without `mode` the reset is `full`, or `identity` on devices with
   * `factoryReset=false`. A mode or `preserve` value the device does not support is
   * refused with 400 `DEVICE_TOOL_UNSUPPORTED`. `preserve` restores the latest
   * proxy, location, locale or timezone set through the API after the reset; omitted
   * or empty preserves nothing. The device becomes ready again after the reset.
   */
  reset(
    deviceID: string,
    body: DeviceResetParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    return this._client.post(path`/devices/${deviceID}/reset`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Wakes a parked (`stopped`) device: it first checks that the device can run
   * again, then the same device starts and per-minute billing resumes. A device
   * still stopping (state `stopping`) is refused with 409 DEVICE_PARKING; retry once
   * it is `stopped`. A device held in maintenance is refused with 409
   * `DEVICE_IN_MAINTENANCE`; only an operator exits maintenance. Unsupported intents
   * return 400 DEVICE_TOOL_UNSUPPORTED.
   */
  resume(deviceID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.post(path`/devices/${deviceID}/resume`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns the set of capabilities supported by this device. Used to determine
   * which tools and features are available for the device.
   */
  retrieveCapabilities(
    deviceID: string,
    options?: RequestOptions,
  ): APIPromise<DeviceRetrieveCapabilitiesResponse> {
    return this._client.get(path`/devices/${deviceID}/capabilities`, options);
  }

  /**
   * Sets the display name for a device from the name in the request body and returns
   * the updated device.
   */
  setName(
    deviceID: string,
    body: DeviceSetNameParams,
    options?: RequestOptions,
  ): APIPromise<DeviceSetNameResponse> {
    return this._client.put(path`/devices/${deviceID}/name`, { body, ...options });
  }

  /**
   * Returns state intervals and availability for the current owner within a window
   * of up to 90 days.
   */
  stateHistory(
    query: DeviceStateHistoryParams,
    options?: RequestOptions,
  ): APIPromise<DeviceStateHistoryResponse> {
    return this._client.get('/devices/state-history', { query, ...options });
  }

  /**
   * Parks the device: its data, apps and identity are kept, but nothing runs and
   * nothing is billed until it is resumed. Hosted subscription devices refuse a new
   * park with 400 DEVICE_TOOL_UNSUPPORTED. Stop remains available for cleanup when
   * the device already targets stopped. Other devices require stop support;
   * unsupported intents return 400 DEVICE_TOOL_UNSUPPORTED. A customer stop is
   * refused with 409 DEVICE_PROVISIONING while the device is starting, resuming
   * (including while waiting for free capacity), or recovering after a reboot, reset
   * or self-heal; retry once it is `ready`.
   */
  stop(deviceID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.post(path`/devices/${deviceID}/stop`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns the total number of the user's devices and counts grouped by current
   * state and device type.
   */
  summary(
    query: DeviceSummaryParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<DeviceSummaryResponse> {
    return this._client.get('/devices/summary', { query, ...options });
  }

  /**
   * Terminates the device and releases its resources. For a personal (BYOD) device
   * the owner (API key or user) can instead remove the phone from the account so
   * anyone can pair it again; the phone must be disconnected first, otherwise the
   * request is rejected with 409 BYOD_DEVICE_CONNECTED. Other subscription-billed
   * devices cannot be terminated with this request; it is rejected with 403
   * FORBIDDEN: Subscription devices are managed through subscription cancellation.
   * This includes owner requests that set `terminateAt` or `previousDeviceId`. Those
   * body fields are reserved for internal use; owner requests on other devices that
   * set them are rejected with 401.
   */
  terminate(
    deviceID: string,
    body: DeviceTerminateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    return this._client.delete(path`/devices/${deviceID}`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Sets the device's own idle stop setting and returns the updated device.
   * `minutes` between 5 and 240 sets a custom timeout; `0` turns the idle timer off
   * for this device; `null` removes the device's own setting, so the workspace
   * setting (PUT /devices/idle-timeout) applies, and without one the platform
   * default (a pay-as-you-go device that can be stopped stops after that; other
   * devices have no timer). The order is device, workspace, platform default. Other
   * values return 422. While a timer is on, the device is stopped automatically
   * (state `stopped`, `stopReason` `IDLE_TIMEOUT`) once it has had no client
   * activity for longer than that: API tool calls, open
   * stream/adb/browser/frida/port connections and a held lease all count as
   * activity, reading device state does not. Setting a custom timeout requires a
   * device whose capabilities report stop=true, otherwise 409; `0` and `null` are
   * always allowed. The response's `idleTimeoutMinutes` is the effective timeout.
   */
  updateIdleTimeout(
    deviceID: string,
    body: DeviceUpdateIdleTimeoutParams,
    options?: RequestOptions,
  ): APIPromise<DeviceUpdateIdleTimeoutResponse> {
    return this._client.put(path`/devices/${deviceID}/idle-timeout`, { body, ...options });
  }

  /**
   * Blocks until the device reaches the ready state, then returns the same payload
   * as Get device info. The call returns early with an error if the wait is
   * cancelled or times out.
   */
  waitReady(deviceID: string, options?: RequestOptions): APIPromise<DeviceWaitReadyResponse> {
    return this._client.get(path`/devices/${deviceID}/wait`, options);
  }
}

export interface DeviceCreateResponse {
  id: string;

  activeTaskId: string;

  assignedAt: string | null;

  createdAt: string;

  name: string;

  /**
   * Operating system the device runs.
   */
  platform: 'android' | 'ios';

  state: string;

  stateMessage: string;

  streamUrl: string;

  taskCount: number;

  terminatesAt: string | null;

  type: string;

  updatedAt: string;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;

  /**
   * How the device is billed: the mode resolved when the device was admitted (never
   * auto). subscription: the device uses a slot from a subscription. minute: the
   * device is billed for each minute it is ready.
   */
  billingStrategy?: 'subscription' | 'minute';

  createdBy?: string;

  /**
   * The idle timeout this device gets when its own setting is cleared (PUT
   * idle-timeout with minutes null): the workspace setting when it is set, otherwise
   * the platform default. Omitted when that is off or does not apply to this device.
   */
  idleTimeoutDefaultMinutes?: number;

  /**
   * The effective idle timeout: minutes without client activity after which the
   * device is stopped automatically (state stopped, stopReason IDLE_TIMEOUT). It is
   * the device's own setting when one exists, otherwise the workspace setting (PUT
   * /devices/idle-timeout), otherwise the platform default; the last two apply to
   * pay-as-you-go (minute-billed) devices that can be stopped. Omitted while no idle
   * timer applies (explicitly turned off, or no workspace setting or default for
   * this device). Change the device's own setting with PUT
   * /devices/{deviceId}/idle-timeout.
   */
  idleTimeoutMinutes?: number;

  /**
   * Where idleTimeoutMinutes comes from: device = the device's own setting (also
   * when it is off), workspace = the workspace setting (also when it is off),
   * default = the platform default. The order is device, workspace, platform
   * default. Omitted when no idle timer can apply.
   */
  idleTimeoutSource?: 'device' | 'workspace' | 'default';

  /**
   * When the device last had client activity (RFC 3339). Tracked only while the idle
   * timer is on, to about one minute of precision; omitted otherwise.
   */
  lastActivityAt?: string;

  ownerId?: string;

  providerId?: string;

  /**
   * Hardware region (GET /regions).
   */
  region?: string;

  /**
   * Why the device was last stopped. Present only while state is stopped; clients
   * should use this value instead of parsing stateMessage.
   */
  stopReason?:
    | 'STOP_REQUESTED'
    | 'MINUTE_BALANCE_EXHAUSTED'
    | 'RESOURCE_EXHAUSTED'
    | 'SUBSCRIPTION_REQUIRED'
    | 'PAYMENT_REQUIRED'
    | 'DEVICE_OPERATION_FAILED'
    | 'DEVICE_LEFT'
    | 'IDLE_TIMEOUT'
    | 'PROXY_UNREACHABLE'
    | 'PROXY_DENIED'
    | 'CONNECT_PROXY_DATA_EXHAUSTED';

  /**
   * When the stop reason was recorded (RFC 3339). Present only while state is
   * stopped and a reason is recorded.
   */
  stopReasonAt?: string;

  /**
   * @deprecated Deprecated: mint a short-lived stream token with
   * client.streamTokens.create (POST /v1/identity/stream-keys) instead.
   */
  streamToken?: string;

  /**
   * @deprecated Deprecated: use ownerId/createdBy.
   */
  userId?: string;
}

export interface DeviceRetrieveResponse {
  id: string;

  activeTaskId: string;

  assignedAt: string | null;

  createdAt: string;

  name: string;

  /**
   * Operating system the device runs.
   */
  platform: 'android' | 'ios';

  state: string;

  stateMessage: string;

  streamUrl: string;

  taskCount: number;

  terminatesAt: string | null;

  type: string;

  updatedAt: string;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;

  /**
   * How the device is billed: the mode resolved when the device was admitted (never
   * auto). subscription: the device uses a slot from a subscription. minute: the
   * device is billed for each minute it is ready.
   */
  billingStrategy?: 'subscription' | 'minute';

  createdBy?: string;

  /**
   * The idle timeout this device gets when its own setting is cleared (PUT
   * idle-timeout with minutes null): the workspace setting when it is set, otherwise
   * the platform default. Omitted when that is off or does not apply to this device.
   */
  idleTimeoutDefaultMinutes?: number;

  /**
   * The effective idle timeout: minutes without client activity after which the
   * device is stopped automatically (state stopped, stopReason IDLE_TIMEOUT). It is
   * the device's own setting when one exists, otherwise the workspace setting (PUT
   * /devices/idle-timeout), otherwise the platform default; the last two apply to
   * pay-as-you-go (minute-billed) devices that can be stopped. Omitted while no idle
   * timer applies (explicitly turned off, or no workspace setting or default for
   * this device). Change the device's own setting with PUT
   * /devices/{deviceId}/idle-timeout.
   */
  idleTimeoutMinutes?: number;

  /**
   * Where idleTimeoutMinutes comes from: device = the device's own setting (also
   * when it is off), workspace = the workspace setting (also when it is off),
   * default = the platform default. The order is device, workspace, platform
   * default. Omitted when no idle timer can apply.
   */
  idleTimeoutSource?: 'device' | 'workspace' | 'default';

  /**
   * When the device last had client activity (RFC 3339). Tracked only while the idle
   * timer is on, to about one minute of precision; omitted otherwise.
   */
  lastActivityAt?: string;

  ownerId?: string;

  providerId?: string;

  /**
   * Hardware region (GET /regions).
   */
  region?: string;

  /**
   * Why the device was last stopped. Present only while state is stopped; clients
   * should use this value instead of parsing stateMessage.
   */
  stopReason?:
    | 'STOP_REQUESTED'
    | 'MINUTE_BALANCE_EXHAUSTED'
    | 'RESOURCE_EXHAUSTED'
    | 'SUBSCRIPTION_REQUIRED'
    | 'PAYMENT_REQUIRED'
    | 'DEVICE_OPERATION_FAILED'
    | 'DEVICE_LEFT'
    | 'IDLE_TIMEOUT'
    | 'PROXY_UNREACHABLE'
    | 'PROXY_DENIED'
    | 'CONNECT_PROXY_DATA_EXHAUSTED';

  /**
   * When the stop reason was recorded (RFC 3339). Present only while state is
   * stopped and a reason is recorded.
   */
  stopReasonAt?: string;

  /**
   * @deprecated Deprecated: mint a short-lived stream token with
   * client.streamTokens.create (POST /v1/identity/stream-keys) instead.
   */
  streamToken?: string;

  /**
   * @deprecated Deprecated: use ownerId/createdBy.
   */
  userId?: string;
}

export interface DeviceListResponse {
  items: Array<DeviceListResponse.Item> | null;

  pagination: Shared.Meta;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;
}

export namespace DeviceListResponse {
  export interface Item {
    id: string;

    activeTaskId: string;

    assignedAt: string | null;

    createdAt: string;

    name: string;

    /**
     * Operating system the device runs.
     */
    platform: 'android' | 'ios';

    state: string;

    stateMessage: string;

    streamUrl: string;

    taskCount: number;

    terminatesAt: string | null;

    type: string;

    updatedAt: string;

    /**
     * A URL to the JSON Schema for this object.
     */
    $schema?: string;

    /**
     * How the device is billed: the mode resolved when the device was admitted (never
     * auto). subscription: the device uses a slot from a subscription. minute: the
     * device is billed for each minute it is ready.
     */
    billingStrategy?: 'subscription' | 'minute';

    createdBy?: string;

    /**
     * The idle timeout this device gets when its own setting is cleared (PUT
     * idle-timeout with minutes null): the workspace setting when it is set, otherwise
     * the platform default. Omitted when that is off or does not apply to this device.
     */
    idleTimeoutDefaultMinutes?: number;

    /**
     * The effective idle timeout: minutes without client activity after which the
     * device is stopped automatically (state stopped, stopReason IDLE_TIMEOUT). It is
     * the device's own setting when one exists, otherwise the workspace setting (PUT
     * /devices/idle-timeout), otherwise the platform default; the last two apply to
     * pay-as-you-go (minute-billed) devices that can be stopped. Omitted while no idle
     * timer applies (explicitly turned off, or no workspace setting or default for
     * this device). Change the device's own setting with PUT
     * /devices/{deviceId}/idle-timeout.
     */
    idleTimeoutMinutes?: number;

    /**
     * Where idleTimeoutMinutes comes from: device = the device's own setting (also
     * when it is off), workspace = the workspace setting (also when it is off),
     * default = the platform default. The order is device, workspace, platform
     * default. Omitted when no idle timer can apply.
     */
    idleTimeoutSource?: 'device' | 'workspace' | 'default';

    /**
     * When the device last had client activity (RFC 3339). Tracked only while the idle
     * timer is on, to about one minute of precision; omitted otherwise.
     */
    lastActivityAt?: string;

    ownerId?: string;

    providerId?: string;

    /**
     * Hardware region (GET /regions).
     */
    region?: string;

    /**
     * Why the device was last stopped. Present only while state is stopped; clients
     * should use this value instead of parsing stateMessage.
     */
    stopReason?:
      | 'STOP_REQUESTED'
      | 'MINUTE_BALANCE_EXHAUSTED'
      | 'RESOURCE_EXHAUSTED'
      | 'SUBSCRIPTION_REQUIRED'
      | 'PAYMENT_REQUIRED'
      | 'DEVICE_OPERATION_FAILED'
      | 'DEVICE_LEFT'
      | 'IDLE_TIMEOUT'
      | 'PROXY_UNREACHABLE'
      | 'PROXY_DENIED'
      | 'CONNECT_PROXY_DATA_EXHAUSTED';

    /**
     * When the stop reason was recorded (RFC 3339). Present only while state is
     * stopped and a reason is recorded.
     */
    stopReasonAt?: string;

    /**
     * @deprecated Deprecated: mint a short-lived stream token with
     * client.streamTokens.create (POST /v1/identity/stream-keys) instead.
     */
    streamToken?: string;

    /**
     * @deprecated Deprecated: use ownerId/createdBy.
     */
    userId?: string;
  }
}

export type DeviceCountResponse = { [key: string]: number };

export interface DeviceFingerprintResponse {
  carrier: Shared.DeviceCarrier;

  display: DeviceFingerprintResponse.Display;

  identifiers: Shared.DeviceIdentifiers;

  model: DeviceFingerprintResponse.Model;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;
}

export namespace DeviceFingerprintResponse {
  export interface Display {
    densityDpi?: number;

    height?: number;

    width?: number;
  }

  export interface Model {
    aospVersion?: string;

    brand?: string;

    device?: string;

    hardware?: string;

    manufacturer?: string;

    model?: string;
  }
}

export interface DeviceRetrieveCapabilitiesResponse {
  capabilities: DeviceRetrieveCapabilitiesResponse.Capabilities;

  deviceType: string;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;
}

export namespace DeviceRetrieveCapabilitiesResponse {
  export interface Capabilities {
    accessibility: boolean;

    agent: boolean;

    apps: boolean;

    browser: boolean;

    cameraInjection: boolean;

    clipboard: boolean;

    esim: boolean;

    factoryReset: boolean;

    files: boolean;

    fingerprint: boolean;

    frida: boolean;

    geo: boolean;

    humanize: boolean;

    identityReset: boolean;

    language: boolean;

    logcat: boolean;

    microphoneInjection: boolean;

    proxy: boolean;

    reboot: boolean;

    recording: boolean;

    reset: boolean;

    resetPreserve: Array<'proxy' | 'location' | 'locale' | 'timezone'>;

    setFingerprint: boolean;

    setGeo: boolean;

    setTime: boolean;

    shell: boolean;

    smsSend: boolean;

    stop: boolean;

    stream: boolean;

    telephony: boolean;

    time: boolean;

    trafficInspection: boolean;

    mediaInjectionTransport?: 'direct';
  }
}

export interface DeviceSetNameResponse {
  id: string;

  activeTaskId: string;

  assignedAt: string | null;

  createdAt: string;

  name: string;

  /**
   * Operating system the device runs.
   */
  platform: 'android' | 'ios';

  state: string;

  stateMessage: string;

  streamUrl: string;

  taskCount: number;

  terminatesAt: string | null;

  type: string;

  updatedAt: string;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;

  /**
   * How the device is billed: the mode resolved when the device was admitted (never
   * auto). subscription: the device uses a slot from a subscription. minute: the
   * device is billed for each minute it is ready.
   */
  billingStrategy?: 'subscription' | 'minute';

  createdBy?: string;

  /**
   * The idle timeout this device gets when its own setting is cleared (PUT
   * idle-timeout with minutes null): the workspace setting when it is set, otherwise
   * the platform default. Omitted when that is off or does not apply to this device.
   */
  idleTimeoutDefaultMinutes?: number;

  /**
   * The effective idle timeout: minutes without client activity after which the
   * device is stopped automatically (state stopped, stopReason IDLE_TIMEOUT). It is
   * the device's own setting when one exists, otherwise the workspace setting (PUT
   * /devices/idle-timeout), otherwise the platform default; the last two apply to
   * pay-as-you-go (minute-billed) devices that can be stopped. Omitted while no idle
   * timer applies (explicitly turned off, or no workspace setting or default for
   * this device). Change the device's own setting with PUT
   * /devices/{deviceId}/idle-timeout.
   */
  idleTimeoutMinutes?: number;

  /**
   * Where idleTimeoutMinutes comes from: device = the device's own setting (also
   * when it is off), workspace = the workspace setting (also when it is off),
   * default = the platform default. The order is device, workspace, platform
   * default. Omitted when no idle timer can apply.
   */
  idleTimeoutSource?: 'device' | 'workspace' | 'default';

  /**
   * When the device last had client activity (RFC 3339). Tracked only while the idle
   * timer is on, to about one minute of precision; omitted otherwise.
   */
  lastActivityAt?: string;

  ownerId?: string;

  providerId?: string;

  /**
   * Hardware region (GET /regions).
   */
  region?: string;

  /**
   * Why the device was last stopped. Present only while state is stopped; clients
   * should use this value instead of parsing stateMessage.
   */
  stopReason?:
    | 'STOP_REQUESTED'
    | 'MINUTE_BALANCE_EXHAUSTED'
    | 'RESOURCE_EXHAUSTED'
    | 'SUBSCRIPTION_REQUIRED'
    | 'PAYMENT_REQUIRED'
    | 'DEVICE_OPERATION_FAILED'
    | 'DEVICE_LEFT'
    | 'IDLE_TIMEOUT'
    | 'PROXY_UNREACHABLE'
    | 'PROXY_DENIED'
    | 'CONNECT_PROXY_DATA_EXHAUSTED';

  /**
   * When the stop reason was recorded (RFC 3339). Present only while state is
   * stopped and a reason is recorded.
   */
  stopReasonAt?: string;

  /**
   * @deprecated Deprecated: mint a short-lived stream token with
   * client.streamTokens.create (POST /v1/identity/stream-keys) instead.
   */
  streamToken?: string;

  /**
   * @deprecated Deprecated: use ownerId/createdBy.
   */
  userId?: string;
}

export interface DeviceStateHistoryResponse {
  devices: Array<DeviceStateHistoryResponse.Device> | null;

  from: string;

  to: string;

  /**
   * True when device or state-row limits omit results.
   */
  truncated: boolean;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;
}

export namespace DeviceStateHistoryResponse {
  export interface Device {
    availability: Device.Availability;

    deviceId: string;

    intervals: Array<Device.Interval> | null;
  }

  export namespace Device {
    export interface Availability {
      availableSeconds: number;

      eligibleSeconds: number;

      ratio: number | null;
    }

    export interface Interval {
      from: string;

      state: string;

      to: string;
    }
  }
}

export interface DeviceSummaryResponse {
  byState: { [key: string]: number };

  byType: { [key: string]: number };

  total: number;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;
}

export interface DeviceUpdateIdleTimeoutResponse {
  id: string;

  activeTaskId: string;

  assignedAt: string | null;

  createdAt: string;

  name: string;

  /**
   * Operating system the device runs.
   */
  platform: 'android' | 'ios';

  state: string;

  stateMessage: string;

  streamUrl: string;

  taskCount: number;

  terminatesAt: string | null;

  type: string;

  updatedAt: string;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;

  /**
   * How the device is billed: the mode resolved when the device was admitted (never
   * auto). subscription: the device uses a slot from a subscription. minute: the
   * device is billed for each minute it is ready.
   */
  billingStrategy?: 'subscription' | 'minute';

  createdBy?: string;

  /**
   * The idle timeout this device gets when its own setting is cleared (PUT
   * idle-timeout with minutes null): the workspace setting when it is set, otherwise
   * the platform default. Omitted when that is off or does not apply to this device.
   */
  idleTimeoutDefaultMinutes?: number;

  /**
   * The effective idle timeout: minutes without client activity after which the
   * device is stopped automatically (state stopped, stopReason IDLE_TIMEOUT). It is
   * the device's own setting when one exists, otherwise the workspace setting (PUT
   * /devices/idle-timeout), otherwise the platform default; the last two apply to
   * pay-as-you-go (minute-billed) devices that can be stopped. Omitted while no idle
   * timer applies (explicitly turned off, or no workspace setting or default for
   * this device). Change the device's own setting with PUT
   * /devices/{deviceId}/idle-timeout.
   */
  idleTimeoutMinutes?: number;

  /**
   * Where idleTimeoutMinutes comes from: device = the device's own setting (also
   * when it is off), workspace = the workspace setting (also when it is off),
   * default = the platform default. The order is device, workspace, platform
   * default. Omitted when no idle timer can apply.
   */
  idleTimeoutSource?: 'device' | 'workspace' | 'default';

  /**
   * When the device last had client activity (RFC 3339). Tracked only while the idle
   * timer is on, to about one minute of precision; omitted otherwise.
   */
  lastActivityAt?: string;

  ownerId?: string;

  providerId?: string;

  /**
   * Hardware region (GET /regions).
   */
  region?: string;

  /**
   * Why the device was last stopped. Present only while state is stopped; clients
   * should use this value instead of parsing stateMessage.
   */
  stopReason?:
    | 'STOP_REQUESTED'
    | 'MINUTE_BALANCE_EXHAUSTED'
    | 'RESOURCE_EXHAUSTED'
    | 'SUBSCRIPTION_REQUIRED'
    | 'PAYMENT_REQUIRED'
    | 'DEVICE_OPERATION_FAILED'
    | 'DEVICE_LEFT'
    | 'IDLE_TIMEOUT'
    | 'PROXY_UNREACHABLE'
    | 'PROXY_DENIED'
    | 'CONNECT_PROXY_DATA_EXHAUSTED';

  /**
   * When the stop reason was recorded (RFC 3339). Present only while state is
   * stopped and a reason is recorded.
   */
  stopReasonAt?: string;

  /**
   * @deprecated Deprecated: mint a short-lived stream token with
   * client.streamTokens.create (POST /v1/identity/stream-keys) instead.
   */
  streamToken?: string;

  /**
   * @deprecated Deprecated: use ownerId/createdBy.
   */
  userId?: string;
}

export interface DeviceWaitReadyResponse {
  id: string;

  activeTaskId: string;

  assignedAt: string | null;

  createdAt: string;

  name: string;

  /**
   * Operating system the device runs.
   */
  platform: 'android' | 'ios';

  state: string;

  stateMessage: string;

  streamUrl: string;

  taskCount: number;

  terminatesAt: string | null;

  type: string;

  updatedAt: string;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;

  /**
   * How the device is billed: the mode resolved when the device was admitted (never
   * auto). subscription: the device uses a slot from a subscription. minute: the
   * device is billed for each minute it is ready.
   */
  billingStrategy?: 'subscription' | 'minute';

  createdBy?: string;

  /**
   * The idle timeout this device gets when its own setting is cleared (PUT
   * idle-timeout with minutes null): the workspace setting when it is set, otherwise
   * the platform default. Omitted when that is off or does not apply to this device.
   */
  idleTimeoutDefaultMinutes?: number;

  /**
   * The effective idle timeout: minutes without client activity after which the
   * device is stopped automatically (state stopped, stopReason IDLE_TIMEOUT). It is
   * the device's own setting when one exists, otherwise the workspace setting (PUT
   * /devices/idle-timeout), otherwise the platform default; the last two apply to
   * pay-as-you-go (minute-billed) devices that can be stopped. Omitted while no idle
   * timer applies (explicitly turned off, or no workspace setting or default for
   * this device). Change the device's own setting with PUT
   * /devices/{deviceId}/idle-timeout.
   */
  idleTimeoutMinutes?: number;

  /**
   * Where idleTimeoutMinutes comes from: device = the device's own setting (also
   * when it is off), workspace = the workspace setting (also when it is off),
   * default = the platform default. The order is device, workspace, platform
   * default. Omitted when no idle timer can apply.
   */
  idleTimeoutSource?: 'device' | 'workspace' | 'default';

  /**
   * When the device last had client activity (RFC 3339). Tracked only while the idle
   * timer is on, to about one minute of precision; omitted otherwise.
   */
  lastActivityAt?: string;

  ownerId?: string;

  providerId?: string;

  /**
   * Hardware region (GET /regions).
   */
  region?: string;

  /**
   * Why the device was last stopped. Present only while state is stopped; clients
   * should use this value instead of parsing stateMessage.
   */
  stopReason?:
    | 'STOP_REQUESTED'
    | 'MINUTE_BALANCE_EXHAUSTED'
    | 'RESOURCE_EXHAUSTED'
    | 'SUBSCRIPTION_REQUIRED'
    | 'PAYMENT_REQUIRED'
    | 'DEVICE_OPERATION_FAILED'
    | 'DEVICE_LEFT'
    | 'IDLE_TIMEOUT'
    | 'PROXY_UNREACHABLE'
    | 'PROXY_DENIED'
    | 'CONNECT_PROXY_DATA_EXHAUSTED';

  /**
   * When the stop reason was recorded (RFC 3339). Present only while state is
   * stopped and a reason is recorded.
   */
  stopReasonAt?: string;

  /**
   * @deprecated Deprecated: mint a short-lived stream token with
   * client.streamTokens.create (POST /v1/identity/stream-keys) instead.
   */
  streamToken?: string;

  /**
   * @deprecated Deprecated: use ownerId/createdBy.
   */
  userId?: string;
}

export interface DeviceCreateParams {
  /**
   * Query param: Billing mode. 'auto' tries subscription first, then minute billing
   * if no subscription entitlement exists or all subscription slots are in use,
   * provided minute billing is enabled. When subscription billing is disabled, auto
   * uses minutes directly. Billing-service failures never trigger fallback.
   * 'subscription' requires an available subscription slot and never falls back.
   * 'minute' uses minute billing only, subject to balance and concurrency checks.
   * Modes depend on the device type's billing configuration.
   */
  billing?: 'auto' | 'subscription' | 'minute';

  /**
   * Query param: ISO 3166-1 alpha-2 country code. If omitted the system picks the
   * country with the most availability.
   */
  query_country?: string;

  /**
   * Query param: Device type: android_cloud_phone (cloud Android phone), ios_phone
   * or device_slot. Any other value is rejected with 422. Not every device type is
   * available for creation; an unavailable type returns DEVICE_TYPE_UNAVAILABLE
   * (422).
   */
  deviceType?: 'android_cloud_phone' | 'ios_phone' | 'device_slot';

  /**
   * Query param: Profile ID to use as device spec
   */
  profileId?: string;

  /**
   * Query param: Optional device template, e.g. onboarding. The device gets the
   * template's Android version, preinstalled apps and, if the template sets one, its
   * country, and is ready in seconds when a prepared phone is available; otherwise
   * it boots with the same setup. Name and proxy still come from this request, and a
   * country in the request body overrides the template's. Cannot be combined with
   * profileId, apps or androidVersion. Omit it to create from the request alone.
   */
  template?: string;

  /**
   * Body param
   */
  androidVersion?: number;

  /**
   * Body param
   */
  apps?: Array<string> | null;

  /**
   * Body param
   */
  carrier?: Shared.DeviceCarrier;

  /**
   * Body param
   */
  body_country?: string;

  /**
   * Body param
   */
  files?: Array<string> | null;

  /**
   * Body param
   */
  identifiers?: Shared.DeviceIdentifiers;

  /**
   * Body param
   */
  locale?: string;

  /**
   * Body param
   */
  location?: Shared.Location;

  /**
   * Body param
   */
  name?: string;

  /**
   * Body param
   */
  proxy?: DeviceCreateParams.Proxy;

  /**
   * Body param: Hardware region; omitted selects the default.
   */
  region?: string;

  /**
   * Body param
   */
  timezone?: string;
}

export namespace DeviceCreateParams {
  export interface Proxy {
    byo?: Proxy.Byo;

    connect?: Proxy.Connect;

    name?: string;

    smartIp?: boolean;

    socks5?: Proxy.Socks5;
  }

  export namespace Proxy {
    export interface Byo {
      /**
       * Id of a BYO proxy saved in your account (GET /proxies); its credentials are
       * fetched server-side.
       */
      id: string;
    }

    export interface Connect {
      /**
       * Existing Mobilerun Connect proxy id; its credentials are fetched server-side.
       */
      id?: string;

      /**
       * ISO 3166-1 alpha-2 country code; provisions (or reuses) a rotating residential
       * Mobilerun Connect proxy for the device.
       */
      country?: string;
    }

    export interface Socks5 {
      host: string;

      password: string;

      port: number;

      user: string;
    }
  }
}

export interface DeviceListParams {
  country?: string;

  /**
   * Include devices created at or after this RFC3339 timestamp.
   */
  createdAfter?: string;

  /**
   * Include devices created before this RFC3339 timestamp (exclusive). Must be later
   * than createdAfter when both are set.
   */
  createdBefore?: string;

  /**
   * Filter to devices created by this user id. Mutually exclusive with mine.
   */
  createdBy?: string;

  /**
   * When true, only return devices created by the authenticated caller.
   */
  mine?: boolean;

  name?: string;

  orderBy?: 'id' | 'createdAt' | 'updatedAt' | 'assignedAt' | 'gridPosition';

  orderByDirection?: 'asc' | 'desc';

  page?: number;

  pageSize?: number;

  /**
   * Filter by the device's platform as served in the platform field.
   */
  platform?: 'android' | 'ios';

  providerId?: string;

  /**
   * Filter by hardware region.
   */
  region?: string;

  /**
   * Case-insensitive search: matches devices whose name contains the term or whose
   * ID starts with it. Combined with all other filters.
   */
  search?: string;

  /**
   * Filter by current device state. Comma-separated (state=ready,stopped). Defaults
   * to every state except terminated and unknown, so stopping, stopped and
   * maintenance devices are listed; pass state=terminated or state=unknown to see
   * those.
   */
  state?: Array<
    | 'creating'
    | 'assigned'
    | 'ready'
    | 'rebooting'
    | 'migrating'
    | 'resetting'
    | 'terminated'
    | 'maintenance'
    | 'stopping'
    | 'stopped'
    | 'unknown'
  > | null;

  /**
   * Filter by device type.
   */
  type?: 'android_cloud_phone' | 'ios_phone' | 'device_slot';
}

export interface DeviceFingerprintParams {
  'X-Device-Display-ID'?: number;
}

export interface DeviceResetParams {
  /**
   * What to erase. full: factory reset — erases the user data (apps, accounts,
   * storage) and gives the device a new identity. identity: new device fingerprint,
   * apps and data are kept. When omitted: full, or identity on devices whose
   * capabilities report factoryReset=false.
   */
  mode?: 'full' | 'identity';

  /**
   * Device configuration to restore after the reset: the latest value set through
   * the API. Omitted, null or empty preserves nothing.
   */
  preserve?: Array<'proxy' | 'location' | 'locale' | 'timezone'> | null;
}

export interface DeviceSetNameParams {
  name: string;
}

export interface DeviceStateHistoryParams {
  /**
   * Inclusive history window start.
   */
  from: string;

  /**
   * Exclusive history window end.
   */
  to: string;
}

export interface DeviceSummaryParams {
  state?: Array<
    | 'creating'
    | 'assigned'
    | 'ready'
    | 'rebooting'
    | 'migrating'
    | 'resetting'
    | 'terminated'
    | 'maintenance'
    | 'stopping'
    | 'stopped'
    | 'unknown'
  > | null;
}

export interface DeviceTerminateParams {
  previousDeviceId?: string;

  terminateAt?: string;
}

export interface DeviceUpdateIdleTimeoutParams {
  /**
   * Minutes without client activity after which the device is stopped automatically:
   * 5 to 240 sets a custom timeout, 0 turns the idle timer off for this device, null
   * removes the device's own setting, so the workspace setting applies (PUT
   * /devices/idle-timeout), and without one the platform default (if any). 1 to 4
   * are rejected.
   */
  minutes: number | null;
}

Devices.IdleTimeout = IdleTimeout;
Devices.Actions = Actions;
Devices.Apps = Apps;
Devices.Esim = Esim;
Devices.Files = Files;
Devices.Keyboard = Keyboard;
Devices.Location = Location;
Devices.Packages = Packages;
Devices.Profile = Profile;
Devices.Proxy = ProxyAPIProxy;
Devices.Screenshots = Screenshots;
Devices.State = State;
Devices.Tasks = Tasks;
Devices.Clipboard = Clipboard;
Devices.Timezone = Timezone;
Devices.Language = Language;
Devices.DeepLink = DeepLink;
Devices.Browser = Browser;
Devices.Kiosk = Kiosk;
Devices.Recordings = Recordings;
Devices.TrafficSessions = TrafficSessions;
Devices.Number = Number;

export declare namespace Devices {
  export {
    type DeviceCreateResponse as DeviceCreateResponse,
    type DeviceRetrieveResponse as DeviceRetrieveResponse,
    type DeviceListResponse as DeviceListResponse,
    type DeviceCountResponse as DeviceCountResponse,
    type DeviceFingerprintResponse as DeviceFingerprintResponse,
    type DeviceRetrieveCapabilitiesResponse as DeviceRetrieveCapabilitiesResponse,
    type DeviceSetNameResponse as DeviceSetNameResponse,
    type DeviceStateHistoryResponse as DeviceStateHistoryResponse,
    type DeviceSummaryResponse as DeviceSummaryResponse,
    type DeviceUpdateIdleTimeoutResponse as DeviceUpdateIdleTimeoutResponse,
    type DeviceWaitReadyResponse as DeviceWaitReadyResponse,
    type DeviceCreateParams as DeviceCreateParams,
    type DeviceListParams as DeviceListParams,
    type DeviceFingerprintParams as DeviceFingerprintParams,
    type DeviceResetParams as DeviceResetParams,
    type DeviceSetNameParams as DeviceSetNameParams,
    type DeviceStateHistoryParams as DeviceStateHistoryParams,
    type DeviceSummaryParams as DeviceSummaryParams,
    type DeviceTerminateParams as DeviceTerminateParams,
    type DeviceUpdateIdleTimeoutParams as DeviceUpdateIdleTimeoutParams,
  };

  export {
    IdleTimeout as IdleTimeout,
    type IdleTimeoutRetrieveResponse as IdleTimeoutRetrieveResponse,
    type IdleTimeoutUpdateResponse as IdleTimeoutUpdateResponse,
    type IdleTimeoutUpdateParams as IdleTimeoutUpdateParams,
  };

  export {
    Actions as Actions,
    type ActionOverlayVisibleResponse as ActionOverlayVisibleResponse,
    type ActionGlobalParams as ActionGlobalParams,
    type ActionOverlayVisibleParams as ActionOverlayVisibleParams,
    type ActionSetOverlayVisibleParams as ActionSetOverlayVisibleParams,
    type ActionSwipeParams as ActionSwipeParams,
    type ActionTapParams as ActionTapParams,
  };

  export {
    Apps as Apps,
    type AppListResponse as AppListResponse,
    type AppListInstallsResponse as AppListInstallsResponse,
    type AppListParams as AppListParams,
    type AppDeleteParams as AppDeleteParams,
    type AppGrantPermissionParams as AppGrantPermissionParams,
    type AppInstallParams as AppInstallParams,
    type AppListInstallsParams as AppListInstallsParams,
    type AppRevokePermissionParams as AppRevokePermissionParams,
    type AppStartParams as AppStartParams,
    type AppStopParams as AppStopParams,
  };

  export {
    Esim as Esim,
    type EsimListResponse as EsimListResponse,
    type EsimActivateResponse as EsimActivateResponse,
    type EsimStatusResponse as EsimStatusResponse,
    type EsimListParams as EsimListParams,
    type EsimActivateParams as EsimActivateParams,
    type EsimEnableParams as EsimEnableParams,
    type EsimRemoveParams as EsimRemoveParams,
    type EsimSetRoamingParams as EsimSetRoamingParams,
    type EsimStatusParams as EsimStatusParams,
  };

  export {
    Files as Files,
    type FileListResponse as FileListResponse,
    type FileDownloadResponse as FileDownloadResponse,
    type FileListParams as FileListParams,
    type FileDeleteParams as FileDeleteParams,
    type FileDownloadParams as FileDownloadParams,
    type FileUploadParams as FileUploadParams,
  };

  export {
    Keyboard as Keyboard,
    type KeyboardClearParams as KeyboardClearParams,
    type KeyboardKeyParams as KeyboardKeyParams,
    type KeyboardWriteParams as KeyboardWriteParams,
  };

  export {
    Location as Location,
    type LocationGetParams as LocationGetParams,
    type LocationResetParams as LocationResetParams,
    type LocationSetParams as LocationSetParams,
  };

  export {
    Packages as Packages,
    type PackageListResponse as PackageListResponse,
    type PackageListParams as PackageListParams,
  };

  export { Profile as Profile, type ProfileUpdateParams as ProfileUpdateParams };

  export {
    ProxyAPIProxy as Proxy,
    type ProxyStatusResponse as ProxyStatusResponse,
    type ProxyConnectParams as ProxyConnectParams,
    type ProxyDisconnectParams as ProxyDisconnectParams,
    type ProxyStatusParams as ProxyStatusParams,
  };

  export {
    Screenshots as Screenshots,
    type ScreenshotListResponse as ScreenshotListResponse,
    type ScreenshotCaptureResponse as ScreenshotCaptureResponse,
    type ScreenshotListAllResponse as ScreenshotListAllResponse,
    type ScreenshotSaveResponse as ScreenshotSaveResponse,
    type ScreenshotListParams as ScreenshotListParams,
    type ScreenshotDeleteParams as ScreenshotDeleteParams,
    type ScreenshotCaptureParams as ScreenshotCaptureParams,
    type ScreenshotImageParams as ScreenshotImageParams,
    type ScreenshotListAllParams as ScreenshotListAllParams,
    type ScreenshotSaveParams as ScreenshotSaveParams,
  };

  export {
    State as State,
    type A11YNode as A11YNode,
    type StateScreenshotResponse as StateScreenshotResponse,
    type StateTimeResponse as StateTimeResponse,
    type StateUiResponse as StateUiResponse,
    type StateScreenshotParams as StateScreenshotParams,
    type StateTimeParams as StateTimeParams,
    type StateUiParams as StateUiParams,
  };

  export { Tasks as Tasks, type TaskListResponse as TaskListResponse, type TaskListParams as TaskListParams };

  export {
    Clipboard as Clipboard,
    type ClipboardGetResponse as ClipboardGetResponse,
    type ClipboardGetParams as ClipboardGetParams,
    type ClipboardSetParams as ClipboardSetParams,
  };

  export {
    Timezone as Timezone,
    type TimezoneGetResponse as TimezoneGetResponse,
    type TimezoneGetParams as TimezoneGetParams,
    type TimezoneSetParams as TimezoneSetParams,
  };

  export {
    Language as Language,
    type LanguageGetResponse as LanguageGetResponse,
    type LanguageGetParams as LanguageGetParams,
    type LanguageSetParams as LanguageSetParams,
  };

  export { DeepLink as DeepLink, type DeepLinkExecuteDeepLinkParams as DeepLinkExecuteDeepLinkParams };

  export {
    Browser as Browser,
    type BrowserExecuteScriptResponse as BrowserExecuteScriptResponse,
    type BrowserExecuteScriptParams as BrowserExecuteScriptParams,
  };

  export {
    Kiosk as Kiosk,
    type KioskDisableParams as KioskDisableParams,
    type KioskEnableParams as KioskEnableParams,
  };

  export {
    Recordings as Recordings,
    type RecordingListResponse as RecordingListResponse,
    type RecordingListAllResponse as RecordingListAllResponse,
    type RecordingScreenshotsResponse as RecordingScreenshotsResponse,
    type RecordingStartResponse as RecordingStartResponse,
    type RecordingStatusResponse as RecordingStatusResponse,
    type RecordingStopResponse as RecordingStopResponse,
    type RecordingListParams as RecordingListParams,
    type RecordingDeleteParams as RecordingDeleteParams,
    type RecordingListAllParams as RecordingListAllParams,
    type RecordingScreenshotsParams as RecordingScreenshotsParams,
    type RecordingStartParams as RecordingStartParams,
    type RecordingStatusParams as RecordingStatusParams,
    type RecordingStopParams as RecordingStopParams,
    type RecordingTrajectoryParams as RecordingTrajectoryParams,
    type RecordingVideoParams as RecordingVideoParams,
  };

  export {
    TrafficSessions as TrafficSessions,
    type TrafficSessionCreateResponse as TrafficSessionCreateResponse,
    type TrafficSessionRetrieveResponse as TrafficSessionRetrieveResponse,
    type TrafficSessionListResponse as TrafficSessionListResponse,
    type TrafficSessionDeleteResponse as TrafficSessionDeleteResponse,
    type TrafficSessionCreateParams as TrafficSessionCreateParams,
    type TrafficSessionRetrieveParams as TrafficSessionRetrieveParams,
    type TrafficSessionListParams as TrafficSessionListParams,
    type TrafficSessionDeleteParams as TrafficSessionDeleteParams,
  };

  export {
    Number as Number,
    type NumberRetrieveResponse as NumberRetrieveResponse,
    type NumberBindResponse as NumberBindResponse,
    type NumberUnbindResponse as NumberUnbindResponse,
    type NumberRetrieveParams as NumberRetrieveParams,
    type NumberBindParams as NumberBindParams,
    type NumberUnbindParams as NumberUnbindParams,
  };
}
