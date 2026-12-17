// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Recordings extends APIResource {
  /**
   * List device recordings
   */
  list(
    deviceID: string,
    query: RecordingListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RecordingListResponse | null> {
    return this._client.get(path`/devices/${deviceID}/recordings`, { query, ...options });
  }

  /**
   * Delete a device recording
   */
  delete(recordingID: string, params: RecordingDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { deviceId } = params;
    return this._client.delete(path`/devices/${deviceId}/recordings/${recordingID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Recordings whose files are still stored across all devices, newest first,
   * including files whose device has been removed. Expired recordings are excluded.
   * Pass nextCursor as cursor to retrieve the next page.
   */
  listAll(
    query: RecordingListAllParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RecordingListAllResponse> {
    return this._client.get('/devices/recordings', { query, ...options });
  }

  /**
   * Screenshots saved into the recording with
   * `GET /devices/{deviceId}/screenshot?save=true`, oldest first, each with a
   * presigned download URL.
   */
  screenshots(
    recordingID: string,
    params: RecordingScreenshotsParams,
    options?: RequestOptions,
  ): APIPromise<RecordingScreenshotsResponse | null> {
    const { deviceId } = params;
    return this._client.get(path`/devices/${deviceId}/recordings/${recordingID}/screenshots`, options);
  }

  /**
   * Start a device recording
   */
  start(
    deviceID: string,
    body: RecordingStartParams,
    options?: RequestOptions,
  ): APIPromise<RecordingStartResponse> {
    return this._client.post(path`/devices/${deviceID}/recordings`, { body, ...options });
  }

  /**
   * Get a device recording
   */
  status(
    recordingID: string,
    params: RecordingStatusParams,
    options?: RequestOptions,
  ): APIPromise<RecordingStatusResponse> {
    const { deviceId } = params;
    return this._client.get(path`/devices/${deviceId}/recordings/${recordingID}`, options);
  }

  /**
   * Stop a device recording
   */
  stop(
    recordingID: string,
    params: RecordingStopParams,
    options?: RequestOptions,
  ): APIPromise<RecordingStopResponse> {
    const { deviceId } = params;
    return this._client.post(path`/devices/${deviceId}/recordings/${recordingID}`, options);
  }

  /**
   * Get a device recording trajectory
   */
  trajectory(
    recordingID: string,
    params: RecordingTrajectoryParams,
    options?: RequestOptions,
  ): APIPromise<void> {
    const { deviceId } = params;
    return this._client.get(path`/devices/${deviceId}/recordings/${recordingID}/trajectory`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Get a device recording video
   */
  video(recordingID: string, params: RecordingVideoParams, options?: RequestOptions): APIPromise<void> {
    const { deviceId } = params;
    return this._client.get(path`/devices/${deviceId}/recordings/${recordingID}/video`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export type RecordingListResponse = Array<RecordingListResponse.RecordingListResponseItem>;

export namespace RecordingListResponse {
  export interface RecordingListResponseItem {
    id: string;

    actions: number;

    deviceId: string;

    display: RecordingListResponseItem.Display;

    expiresAt: string;

    name: string;

    startedAt: string;

    status: string;

    types: Array<string> | null;

    /**
     * A URL to the JSON Schema for this object.
     */
    $schema?: string;

    endedAt?: string;

    error?: string;

    video?: RecordingListResponseItem.Video;
  }

  export namespace RecordingListResponseItem {
    export interface Display {
      height: number;

      rotation: number;

      width: number;
    }

    export interface Video {
      durationMs: number;

      format: string;

      sizeBytes: number;

      limited?: boolean;

      limitReason?: string;
    }
  }
}

export interface RecordingListAllResponse {
  items: Array<RecordingListAllResponse.Item> | null;

  nextCursor: string;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;
}

export namespace RecordingListAllResponse {
  export interface Item {
    id: string;

    actions: number;

    deviceId: string;

    display: Item.Display;

    expiresAt: string;

    name: string;

    startedAt: string;

    status: string;

    types: Array<string> | null;

    /**
     * A URL to the JSON Schema for this object.
     */
    $schema?: string;

    endedAt?: string;

    error?: string;

    video?: Item.Video;
  }

  export namespace Item {
    export interface Display {
      height: number;

      rotation: number;

      width: number;
    }

    export interface Video {
      durationMs: number;

      format: string;

      sizeBytes: number;

      limited?: boolean;

      limitReason?: string;
    }
  }
}

export type RecordingScreenshotsResponse =
  Array<RecordingScreenshotsResponse.RecordingScreenshotsResponseItem>;

export namespace RecordingScreenshotsResponse {
  export interface RecordingScreenshotsResponseItem {
    id: string;

    capturedAt: string;

    file: RecordingScreenshotsResponseItem.File | null;

    /**
     * @deprecated Deprecated: file.sizeBytes.
     */
    sizeBytes: number;

    /**
     * Deprecated: presigned URL, valid for 15 minutes.
     */
    url: string;

    /**
     * @deprecated Deprecated: use file.id.
     */
    fileId?: string;
  }

  export namespace RecordingScreenshotsResponseItem {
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

export interface RecordingStartResponse {
  id: string;

  actions: number;

  deviceId: string;

  display: RecordingStartResponse.Display;

  expiresAt: string;

  name: string;

  startedAt: string;

  status: string;

  types: Array<string> | null;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;

  endedAt?: string;

  error?: string;

  video?: RecordingStartResponse.Video;
}

export namespace RecordingStartResponse {
  export interface Display {
    height: number;

    rotation: number;

    width: number;
  }

  export interface Video {
    durationMs: number;

    format: string;

    sizeBytes: number;

    limited?: boolean;

    limitReason?: string;
  }
}

export interface RecordingStatusResponse {
  id: string;

  actions: number;

  deviceId: string;

  display: RecordingStatusResponse.Display;

  expiresAt: string;

  name: string;

  startedAt: string;

  status: string;

  types: Array<string> | null;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;

  endedAt?: string;

  error?: string;

  video?: RecordingStatusResponse.Video;
}

export namespace RecordingStatusResponse {
  export interface Display {
    height: number;

    rotation: number;

    width: number;
  }

  export interface Video {
    durationMs: number;

    format: string;

    sizeBytes: number;

    limited?: boolean;

    limitReason?: string;
  }
}

export interface RecordingStopResponse {
  id: string;

  actions: number;

  deviceId: string;

  display: RecordingStopResponse.Display;

  expiresAt: string;

  name: string;

  startedAt: string;

  status: string;

  types: Array<string> | null;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;

  endedAt?: string;

  error?: string;

  video?: RecordingStopResponse.Video;
}

export namespace RecordingStopResponse {
  export interface Display {
    height: number;

    rotation: number;

    width: number;
  }

  export interface Video {
    durationMs: number;

    format: string;

    sizeBytes: number;

    limited?: boolean;

    limitReason?: string;
  }
}

export interface RecordingListParams {
  status?: string;

  type?: string;
}

export interface RecordingDeleteParams {
  deviceId: string;
}

export interface RecordingListAllParams {
  cursor?: string;

  deviceId?: string;

  limit?: number;

  status?: string;

  type?: string;
}

export interface RecordingScreenshotsParams {
  deviceId: string;
}

export interface RecordingStartParams {
  name?: string;

  /**
   * Capture quality from 1 (lowest) to 10 (full stream quality). Defaults to the
   * device's full quality. Honored only by devices that support adjustable capture
   * quality.
   */
  quality?: number;

  retentionDays?: number;

  /**
   * Artifacts to capture: trajectory (input actions; on some devices only when the
   * device announces trajectory capture), video, and audio (captured into the video
   * artifact, so it requires video; honored only by devices that support audio
   * capture). Defaults to trajectory and video, narrowed to what the device
   * produces.
   */
  types?: Array<string> | null;
}

export interface RecordingStatusParams {
  deviceId: string;
}

export interface RecordingStopParams {
  deviceId: string;
}

export interface RecordingTrajectoryParams {
  deviceId: string;
}

export interface RecordingVideoParams {
  deviceId: string;
}

export declare namespace Recordings {
  export {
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
}
