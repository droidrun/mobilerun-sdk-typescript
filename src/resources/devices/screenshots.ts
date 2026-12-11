// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Screenshots extends APIResource {
  /**
   * Saved screenshots, newest first. Pass nextCursor as cursor to retrieve the next
   * page.
   */
  list(
    deviceID: string,
    query: ScreenshotListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ScreenshotListResponse> {
    return this._client.get(path`/devices/${deviceID}/screenshots`, { query, ...options });
  }

  /**
   * Delete a device screenshot
   */
  delete(screenshotID: string, params: ScreenshotDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { deviceId } = params;
    return this._client.delete(path`/devices/${deviceId}/screenshots/${screenshotID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Captures the device screen and returns it as a PNG image. Pass save=true to
   * store it as device media.
   */
  capture(
    deviceID: string,
    params: ScreenshotCaptureParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<string> {
    const { hideOverlay, save, 'X-Device-Display-ID': xDeviceDisplayID } = params ?? {};
    return this._client.post(path`/devices/${deviceID}/screenshots`, {
      query: { hideOverlay, save },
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
   * Redirects to a presigned PNG URL valid for 15 minutes.
   */
  image(screenshotID: string, params: ScreenshotImageParams, options?: RequestOptions): APIPromise<void> {
    const { deviceId } = params;
    return this._client.get(path`/devices/${deviceId}/screenshots/${screenshotID}/image`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Saved screenshots across all devices, newest first, including files whose device
   * has been removed. Pass nextCursor as cursor to retrieve the next page.
   */
  listAll(
    query: ScreenshotListAllParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ScreenshotListAllResponse> {
    return this._client.get('/devices/screenshots', { query, ...options });
  }

  /**
   * Captures a PNG and returns a confirmed File. Idempotency-Key is required. Size
   * and retention limits are enforced by the files service. Deleting a recording
   * also deletes its saved screenshots. A retry returns the same File. If an
   * unuploaded capture has changed, use a new key to save the new screen.
   */
  save(
    deviceID: string,
    params: ScreenshotSaveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ScreenshotSaveResponse> {
    const { hideOverlay, 'X-Device-Display-ID': xDeviceDisplayID, ...body } = params ?? {};
    return this._client.post(path`/devices/${deviceID}/screenshots/save`, {
      query: { hideOverlay },
      body,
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
}

export interface ScreenshotListResponse {
  items: Array<ScreenshotListResponse.Item> | null;

  nextCursor: string;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;
}

export namespace ScreenshotListResponse {
  export interface Item {
    id: string;

    capturedAt: string;

    deviceId: string;

    /**
     * @deprecated Deprecated: file.expiresAt.
     */
    expiresAt: string;

    file: Item.File | null;

    recordingId: string | null;

    /**
     * @deprecated Deprecated: file.sizeBytes.
     */
    sizeBytes: number;

    /**
     * @deprecated Deprecated: use file.id.
     */
    fileId?: string;
  }

  export namespace Item {
    export interface File {
      id: string;

      attachedTo: File.AttachedTo | null;

      billed: boolean;

      createdAt: string;

      createdBy: string | null;

      /**
       * Whether the owner may delete this File through DELETE /files/{id}
       */
      deletable: boolean;

      deletedAt: string | null;

      deleteReason: 'expired' | 'user' | 'resource' | 'abandoned' | null;

      expiresAt: string | null;

      filename: string;

      md5: string | null;

      mimeType: string;

      /**
       * Purpose name, see the purposes list.
       */
      purpose: string;

      sha256: string | null;

      sizeBytes: number;

      source: 'user' | 'agent' | 'workflow' | 'system';

      status: 'pending' | 'ready' | 'deleting' | 'deleted';

      url: string;
    }

    export namespace File {
      export interface AttachedTo {
        id: string;

        type: string;
      }
    }
  }
}

export type ScreenshotCaptureResponse = string;

export interface ScreenshotListAllResponse {
  items: Array<ScreenshotListAllResponse.Item> | null;

  nextCursor: string;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;
}

export namespace ScreenshotListAllResponse {
  export interface Item {
    id: string;

    capturedAt: string;

    deviceId: string;

    /**
     * @deprecated Deprecated: file.expiresAt.
     */
    expiresAt: string;

    file: Item.File | null;

    recordingId: string | null;

    /**
     * @deprecated Deprecated: file.sizeBytes.
     */
    sizeBytes: number;

    /**
     * @deprecated Deprecated: use file.id.
     */
    fileId?: string;
  }

  export namespace Item {
    export interface File {
      id: string;

      attachedTo: File.AttachedTo | null;

      billed: boolean;

      createdAt: string;

      createdBy: string | null;

      /**
       * Whether the owner may delete this File through DELETE /files/{id}
       */
      deletable: boolean;

      deletedAt: string | null;

      deleteReason: 'expired' | 'user' | 'resource' | 'abandoned' | null;

      expiresAt: string | null;

      filename: string;

      md5: string | null;

      mimeType: string;

      /**
       * Purpose name, see the purposes list.
       */
      purpose: string;

      sha256: string | null;

      sizeBytes: number;

      source: 'user' | 'agent' | 'workflow' | 'system';

      status: 'pending' | 'ready' | 'deleting' | 'deleted';

      url: string;
    }

    export namespace File {
      export interface AttachedTo {
        id: string;

        type: string;
      }
    }
  }
}

export interface ScreenshotSaveResponse {
  id: string;

  attachedTo: ScreenshotSaveResponse.AttachedTo | null;

  billed: boolean;

  createdAt: string;

  createdBy: string | null;

  /**
   * Whether the owner may delete this File through DELETE /files/{id}
   */
  deletable: boolean;

  deletedAt: string | null;

  deleteReason: 'expired' | 'user' | 'resource' | 'abandoned' | null;

  expiresAt: string | null;

  filename: string;

  md5: string | null;

  mimeType: string;

  /**
   * Purpose name, see the purposes list.
   */
  purpose: string;

  sha256: string | null;

  sizeBytes: number;

  source: 'user' | 'agent' | 'workflow' | 'system';

  status: 'pending' | 'ready' | 'deleting' | 'deleted';

  url: string;
}

export namespace ScreenshotSaveResponse {
  export interface AttachedTo {
    id: string;

    type: string;
  }
}

export interface ScreenshotListParams {
  cursor?: string;

  limit?: number;
}

export interface ScreenshotDeleteParams {
  deviceId: string;
}

export interface ScreenshotCaptureParams {
  /**
   * Query param
   */
  hideOverlay?: boolean;

  /**
   * Query param: Store the screenshot as device media: in the owner's active
   * recording, or standalone for 7 days. Without save=true nothing is stored. The
   * PNG response is unchanged; X-Screenshot-Saved reports whether it was stored.
   */
  save?: boolean;

  /**
   * Header param
   */
  'X-Device-Display-ID'?: number;
}

export interface ScreenshotImageParams {
  deviceId: string;
}

export interface ScreenshotListAllParams {
  cursor?: string;

  deviceId?: string;

  limit?: number;
}

export interface ScreenshotSaveParams {
  /**
   * Query param
   */
  hideOverlay?: boolean;

  /**
   * Body param: Active recording retention overrides this value.
   */
  retentionDays?: number;

  /**
   * Header param
   */
  'X-Device-Display-ID'?: number;
}

export declare namespace Screenshots {
  export {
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
}
