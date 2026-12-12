// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Files extends APIResource {
  /**
   * Get a file
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<FileRetrieveResponse> {
    return this._client.get(path`/files/${id}`, options);
  }

  /**
   * List files
   */
  list(
    query: FileListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FileListResponse> {
    return this._client.get('/files', { query, ...options });
  }

  /**
   * Idempotent deletion of one file the owner may delete (see `deletable`);
   * repeating returns 204. Object bytes are removed eventually.
   */
  delete(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/files/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Download file contents
   */
  contents(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.get(path`/files/${id}/contents`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Get file usage
   */
  usage(options?: RequestOptions): APIPromise<FileUsageResponse> {
    return this._client.get('/files/usage', options);
  }
}

export interface FileRetrieveResponse {
  data: FileRetrieveResponse.Data;
}

export namespace FileRetrieveResponse {
  export interface Data {
    id: string;

    attachedTo: Data.AttachedTo | null;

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

  export namespace Data {
    export interface AttachedTo {
      id: string;

      type: string;
    }
  }
}

export interface FileListResponse {
  data: FileListResponse.Data;
}

export namespace FileListResponse {
  export interface Data {
    items: Array<Data.Item>;

    nextCursor: string | null;
  }

  export namespace Data {
    export interface Item {
      id: string;

      attachedTo: Item.AttachedTo | null;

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

    export namespace Item {
      export interface AttachedTo {
        id: string;

        type: string;
      }
    }
  }
}

export interface FileUsageResponse {
  data: FileUsageResponse.Data;
}

export namespace FileUsageResponse {
  export interface Data {
    byPurpose: { [key: string]: Data.ByPurpose };

    includedBytes: number | null;

    maxBytes: number | null;

    overageAllowed: boolean | null;

    reservedBytes: number;

    usedBytes: number;
  }

  export namespace Data {
    export interface ByPurpose {
      reservedBytes: number;

      usedBytes: number;
    }
  }
}

export interface FileListParams {
  attachedId?: string;

  attachedType?: string;

  /**
   * true: only Files whose purpose bills storage (gifted imports of such purposes
   * included); false: only Files of purposes that never bill. Absent: every purpose.
   */
  billable?: 'true' | 'false';

  cursor?: string;

  limit?: number;

  purpose?:
    | 'agent_file'
    | 'routine_file'
    | 'routine_screenshot'
    | 'routine_recording_video'
    | 'app_package'
    | 'app_icon'
    | 'store_screenshot'
    | 'device_recording_video'
    | 'device_recording_trajectory'
    | 'device_screenshot'
    | 'agent_screenshot'
    | 'task_screenshot'
    | 'task_ui_state'
    | 'task_gif'
    | 'sandbox_script'
    | 'sandbox_run_output'
    | 'sandbox_run_log'
    | 'stream_feedback';

  /**
   * Without status, deleted and deleting files are omitted.
   */
  status?: 'pending' | 'ready' | 'deleting' | 'deleted';
}

export declare namespace Files {
  export {
    type FileRetrieveResponse as FileRetrieveResponse,
    type FileListResponse as FileListResponse,
    type FileUsageResponse as FileUsageResponse,
    type FileListParams as FileListParams,
  };
}
