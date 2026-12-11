// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Files extends APIResource {
  /**
   * Partial update of `displayName` and/or `enabled`. Only files with `zone=skills`
   * are mutable; other zones return 422 `unsupported_zone`.
   */
  update(
    fileID: string,
    body: FileUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FileUpdateResponse> {
    return this._client.patch(path`/agents/files/${fileID}`, { body, ...options });
  }

  /**
   * List the ready files of one agent, optionally filtered by zone.
   */
  list(
    agentID: string,
    query: FileListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FileListResponse> {
    return this._client.get(path`/agents/${agentID}/files`, { query, ...options });
  }

  /**
   * Hard-delete a file.
   */
  delete(fileID: string, options?: RequestOptions): APIPromise<FileDeleteResponse> {
    return this._client.delete(path`/agents/files/${fileID}`, options);
  }

  /**
   * Soft-cancels an in-flight upload before confirm, transitioning it to expired and
   * deleting the underlying object. Only acts on `pending` uploads — refuses to
   * touch `ready` files, so confirmed files are never removed. Idempotent:
   * `{ cancelled: false }` if the file exists but is no longer pending.
   */
  cancelPending(fileID: string, options?: RequestOptions): APIPromise<FileCancelPendingResponse> {
    return this._client.delete(path`/agents/files/${fileID}/pending`, options);
  }

  /**
   * Confirm a file upload after validating the stored object with a server-side HEAD
   * request.
   */
  confirm(fileID: string, options?: RequestOptions): APIPromise<FileConfirmResponse> {
    return this._client.post(path`/agents/files/${fileID}/confirm`, options);
  }

  /**
   * Redirects to a short-lived presigned download URL. Missing, non-ready, and files
   * owned by another tenant all return the same 404 response.
   */
  download(fileID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.get(path`/agents/files/${fileID}/download`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * List the user's ready files, optionally filtered by zone.
   */
  listAll(
    query: FileListAllParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FileListAllResponse> {
    return this._client.get('/agents/files', { query, ...options });
  }

  /**
   * Mint a presigned PUT URL and a fileId for uploading a user file.
   */
  uploadURL(body: FileUploadURLParams, options?: RequestOptions): APIPromise<FileUploadURLResponse> {
    return this._client.post('/agents/files/upload-url', { body, ...options });
  }
}

export interface FileUpdateResponse {
  /**
   * @deprecated Deprecated: use file.createdAt.
   */
  createdAt: string;

  createdBy: 'user' | 'agent' | 'workflow';

  displayName: string | null;

  enabled: boolean;

  file: FileUpdateResponse.File | null;

  fileId: string;

  /**
   * @deprecated Deprecated: use file.filename.
   */
  filename: string;

  /**
   * @deprecated Deprecated: use file.mimeType.
   */
  mimeType: string;

  /**
   * @deprecated Deprecated: use file.sizeBytes.
   */
  sizeBytes: number;

  /**
   * True when the agent receives this file as an image (supported image type within
   * the size limit). Not a promise that it is attached to the next turn (per-turn
   * limit).
   */
  visionEligible: boolean;

  zone: 'user' | 'agent' | 'workflow' | 'skills';

  agentId?: string;

  collectionStatus?: FileUpdateResponse.UnionMember0 | FileUpdateResponse.UnionMember1;
}

export namespace FileUpdateResponse {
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

  export interface UnionMember0 {
    completeness: 'complete' | 'partial' | 'none' | 'unknown';

    coverage: 'exhaustive' | 'bounded' | 'unknown';

    endReached: boolean;

    records: UnionMember0.Records;

    resumable: boolean;

    version: 1;
  }

  export namespace UnionMember0 {
    export interface Records {
      reported: number;

      unit: string;
    }
  }

  export interface UnionMember1 {
    completeness: 'unknown';

    coverage: 'unknown';

    endReached: false;

    resumable: false;

    version: 1;
  }
}

export interface FileListResponse {
  files: Array<FileListResponse.File>;
}

export namespace FileListResponse {
  export interface File {
    /**
     * @deprecated Deprecated: use file.createdAt.
     */
    createdAt: string;

    createdBy: 'user' | 'agent' | 'workflow';

    displayName: string | null;

    enabled: boolean;

    file: File.File | null;

    fileId: string;

    /**
     * @deprecated Deprecated: use file.filename.
     */
    filename: string;

    /**
     * @deprecated Deprecated: use file.mimeType.
     */
    mimeType: string;

    /**
     * @deprecated Deprecated: use file.sizeBytes.
     */
    sizeBytes: number;

    /**
     * True when the agent receives this file as an image (supported image type within
     * the size limit). Not a promise that it is attached to the next turn (per-turn
     * limit).
     */
    visionEligible: boolean;

    zone: 'user' | 'agent' | 'workflow' | 'skills';

    agentId?: string;

    collectionStatus?: File.UnionMember0 | File.UnionMember1;
  }

  export namespace File {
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

    export interface UnionMember0 {
      completeness: 'complete' | 'partial' | 'none' | 'unknown';

      coverage: 'exhaustive' | 'bounded' | 'unknown';

      endReached: boolean;

      records: UnionMember0.Records;

      resumable: boolean;

      version: 1;
    }

    export namespace UnionMember0 {
      export interface Records {
        reported: number;

        unit: string;
      }
    }

    export interface UnionMember1 {
      completeness: 'unknown';

      coverage: 'unknown';

      endReached: false;

      resumable: false;

      version: 1;
    }
  }
}

export interface FileDeleteResponse {
  ok: true;
}

export interface FileCancelPendingResponse {
  cancelled: boolean;
}

export interface FileConfirmResponse {
  /**
   * @deprecated Deprecated: use file.sizeBytes.
   */
  actualSizeBytes: number;

  /**
   * @deprecated Deprecated: use file.createdAt.
   */
  createdAt: string;

  createdBy: 'user' | 'agent' | 'workflow';

  displayName: string | null;

  enabled: boolean;

  file: FileConfirmResponse.File | null;

  fileId: string;

  /**
   * @deprecated Deprecated: use file.filename.
   */
  filename: string;

  /**
   * @deprecated Deprecated: use file.mimeType.
   */
  mimeType: string;

  /**
   * @deprecated Deprecated: use file.sizeBytes.
   */
  sizeBytes: number;

  state: 'ready';

  /**
   * True when the agent receives this file as an image (supported image type within
   * the size limit). Not a promise that it is attached to the next turn (per-turn
   * limit).
   */
  visionEligible: boolean;

  zone: 'user' | 'agent' | 'workflow' | 'skills';

  agentId?: string;

  collectionStatus?: FileConfirmResponse.UnionMember0 | FileConfirmResponse.UnionMember1;
}

export namespace FileConfirmResponse {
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

  export interface UnionMember0 {
    completeness: 'complete' | 'partial' | 'none' | 'unknown';

    coverage: 'exhaustive' | 'bounded' | 'unknown';

    endReached: boolean;

    records: UnionMember0.Records;

    resumable: boolean;

    version: 1;
  }

  export namespace UnionMember0 {
    export interface Records {
      reported: number;

      unit: string;
    }
  }

  export interface UnionMember1 {
    completeness: 'unknown';

    coverage: 'unknown';

    endReached: false;

    resumable: false;

    version: 1;
  }
}

export interface FileListAllResponse {
  files: Array<FileListAllResponse.File>;
}

export namespace FileListAllResponse {
  export interface File {
    /**
     * @deprecated Deprecated: use file.createdAt.
     */
    createdAt: string;

    createdBy: 'user' | 'agent' | 'workflow';

    displayName: string | null;

    enabled: boolean;

    file: File.File | null;

    fileId: string;

    /**
     * @deprecated Deprecated: use file.filename.
     */
    filename: string;

    /**
     * @deprecated Deprecated: use file.mimeType.
     */
    mimeType: string;

    /**
     * @deprecated Deprecated: use file.sizeBytes.
     */
    sizeBytes: number;

    /**
     * True when the agent receives this file as an image (supported image type within
     * the size limit). Not a promise that it is attached to the next turn (per-turn
     * limit).
     */
    visionEligible: boolean;

    zone: 'user' | 'agent' | 'workflow' | 'skills';

    agentId?: string;

    collectionStatus?: File.UnionMember0 | File.UnionMember1;
  }

  export namespace File {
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

    export interface UnionMember0 {
      completeness: 'complete' | 'partial' | 'none' | 'unknown';

      coverage: 'exhaustive' | 'bounded' | 'unknown';

      endReached: boolean;

      records: UnionMember0.Records;

      resumable: boolean;

      version: 1;
    }

    export namespace UnionMember0 {
      export interface Records {
        reported: number;

        unit: string;
      }
    }

    export interface UnionMember1 {
      completeness: 'unknown';

      coverage: 'unknown';

      endReached: false;

      resumable: false;

      version: 1;
    }
  }
}

export interface FileUploadURLResponse {
  /**
   * @deprecated Deprecated: use upload.expiresAt.
   */
  expiresAt: string;

  fileId: string;

  /**
   * @deprecated Deprecated: use upload.url.
   */
  putUrl: string;

  file?: FileUploadURLResponse.File;

  /**
   * @deprecated Deprecated: use upload.headers.
   */
  putHeaders?: { [key: string]: string };

  upload?: FileUploadURLResponse.Upload;
}

export namespace FileUploadURLResponse {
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

  export interface Upload {
    expiresAt: string;

    headers: { [key: string]: string };

    method: 'PUT';

    url: string;
  }
}

export interface FileUpdateParams {
  displayName?: string | null;

  enabled?: boolean;
}

export interface FileListParams {
  zone?: 'user' | 'agent' | 'workflow' | 'skills';
}

export interface FileListAllParams {
  zone?: 'user' | 'agent' | 'workflow' | 'skills';
}

export interface FileUploadURLParams {
  filename: string;

  mimeType: string;

  sizeBytes: number;

  chatSessionId?: string;

  zone?: 'user' | 'skills';
}

export declare namespace Files {
  export {
    type FileUpdateResponse as FileUpdateResponse,
    type FileListResponse as FileListResponse,
    type FileDeleteResponse as FileDeleteResponse,
    type FileCancelPendingResponse as FileCancelPendingResponse,
    type FileConfirmResponse as FileConfirmResponse,
    type FileListAllResponse as FileListAllResponse,
    type FileUploadURLResponse as FileUploadURLResponse,
    type FileUpdateParams as FileUpdateParams,
    type FileListParams as FileListParams,
    type FileListAllParams as FileListAllParams,
    type FileUploadURLParams as FileUploadURLParams,
  };
}
