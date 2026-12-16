// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class IdleTimeout extends APIResource {
  /**
   * Returns the workspace's idle timeout for pay-as-you-go devices that have no idle
   * setting of their own: `minutes` is `0` (auto-stop off), 5 to 240, or `null` when
   * the workspace has none and the platform default applies. `defaultMinutes` is the
   * platform default (`0` = none). A device's own setting always wins over the
   * workspace setting.
   */
  retrieve(options?: RequestOptions): APIPromise<IdleTimeoutRetrieveResponse> {
    return this._client.get('/devices/idle-timeout', options);
  }

  /**
   * Sets the idle timeout for all pay-as-you-go devices of the workspace that have
   * no idle setting of their own, including devices created later. `minutes` between
   * 5 and 240 sets a custom timeout; `0` turns auto-stop off for them; `null`
   * removes the workspace setting, so the platform default applies again. Other
   * values return 422. A device's own setting (PUT /devices/{deviceId}/idle-timeout)
   * always wins. Devices whose timer is on after the change start counting idleness
   * afresh, so none is stopped because of time idle before the change.
   */
  update(body: IdleTimeoutUpdateParams, options?: RequestOptions): APIPromise<IdleTimeoutUpdateResponse> {
    return this._client.put('/devices/idle-timeout', { body, ...options });
  }
}

export interface IdleTimeoutRetrieveResponse {
  /**
   * The platform default idle timeout in minutes that applies while the workspace
   * has no setting; 0 = no default.
   */
  defaultMinutes: number;

  /**
   * The workspace's own idle timeout in minutes: 0 = auto-stop off, 5 to 240 =
   * custom, null = not set (the platform default applies).
   */
  minutes: number | null;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;
}

export interface IdleTimeoutUpdateResponse {
  /**
   * The platform default idle timeout in minutes that applies while the workspace
   * has no setting; 0 = no default.
   */
  defaultMinutes: number;

  /**
   * The workspace's own idle timeout in minutes: 0 = auto-stop off, 5 to 240 =
   * custom, null = not set (the platform default applies).
   */
  minutes: number | null;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;
}

export interface IdleTimeoutUpdateParams {
  /**
   * Minutes without client activity after which pay-as-you-go devices of the
   * workspace without their own idle setting are stopped automatically: 5 to 240
   * sets a custom timeout, 0 turns auto-stop off for them, null removes the
   * workspace setting so the platform default applies again (if any). 1 to 4 are
   * rejected.
   */
  minutes: number | null;
}

export declare namespace IdleTimeout {
  export {
    type IdleTimeoutRetrieveResponse as IdleTimeoutRetrieveResponse,
    type IdleTimeoutUpdateResponse as IdleTimeoutUpdateResponse,
    type IdleTimeoutUpdateParams as IdleTimeoutUpdateParams,
  };
}
