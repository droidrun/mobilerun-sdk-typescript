// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as Shared from '../../shared';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Versions extends APIResource {
  /**
   * Upload a new immutable version
   */
  create(
    functionID: string,
    body: VersionCreateParams,
    options?: RequestOptions,
  ): APIPromise<VersionCreateResponse> {
    return this._client.post(path`/compute/functions/${functionID}/versions`, { body, ...options });
  }

  /**
   * Get an exact version
   */
  retrieve(
    version: 'latest' | number,
    params: VersionRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<VersionRetrieveResponse> {
    const { functionId } = params;
    return this._client.get(path`/compute/functions/${functionId}/versions/${version}`, options);
  }

  /**
   * List active versions, newest first
   */
  list(
    functionID: string,
    query: VersionListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<VersionListResponse> {
    return this._client.get(path`/compute/functions/${functionID}/versions`, { query, ...options });
  }

  /**
   * Delete a version except the last active version
   */
  delete(version: number, params: VersionDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { functionId } = params;
    return this._client.delete(path`/compute/functions/${functionId}/versions/${version}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export interface VersionCreateResponse {
  data: VersionCreateResponse.Data;
}

export namespace VersionCreateResponse {
  export interface Data {
    apiKey: Data.Permissions | Data.Full;

    /**
     * SHA-256 of the RFC 8785 contract (apiKey, datasetKey, inputSchema, manifest,
     * outputKind, outputSchema, requires); null until the version is ready.
     */
    contractSha256: string | null;

    createdAt: string;

    /**
     * The stored source of this version, as files-api describes it; null when there is
     * none.
     */
    file: Data.File | null;

    functionId: string;

    inputSchema: { [key: string]: unknown } | null;

    inspectError: Data.InspectError | null;

    manifest: Data.Manifest;

    /**
     * SHA-256 of the manifest in A1 v2 canonical bytes (code-point key order, ASCII).
     */
    manifestSha256: string;

    outputKind: string | null;

    outputSchema: { [key: string]: unknown } | null;

    /**
     * What the function declares it needs; null for a version inspected by an older
     * runtime.
     */
    requires: Data.Requires | null;

    /**
     * The runtime this version is pinned to; null for a version created before
     * pinning.
     */
    runtimeVersion: string | null;

    sha256: string;

    /**
     * @deprecated Deprecated: use file.sizeBytes.
     */
    sizeBytes: number;

    status: 'pending_inspection' | 'ready' | 'rejected';

    version: number;
  }

  export namespace Data {
    export interface Permissions {
      permissions: { [key: string]: Array<string> };
    }

    export interface Full {
      full: true;
    }

    /**
     * The stored source of this version, as files-api describes it; null when there is
     * none.
     */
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

    export interface InspectError {
      code: string;

      message: string;

      errors?: Array<InspectError.Error>;
    }

    export namespace InspectError {
      export interface Error {
        code: string;

        message: string;

        line?: number;

        repair?: Error.Repair;
      }

      export namespace Error {
        export interface Repair {
          action: string;

          hint: string;
        }
      }
    }

    export interface Manifest {
      credentials?: Array<Manifest.Credential>;

      hosts?: Array<string>;

      scopes?: Array<string>;
    }

    export namespace Manifest {
      export interface Credential {
        name: string;

        packageName: string;
      }
    }

    /**
     * What the function declares it needs; null for a version inspected by an older
     * runtime.
     */
    export interface Requires {
      /**
       * Package names of the vault credentials the function reads, sorted and unique.
       */
      credentials: Array<string>;

      /**
       * The function needs a device; a run without one is refused.
       */
      device: boolean;

      /**
       * The function uses a mailbox.
       */
      mailbox: boolean;

      /**
       * The function uses a proxy.
       */
      proxy: boolean;

      /**
       * The function starts tasks.
       */
      tasks: boolean;

      /**
       * The function calls the platform AI; usage is billed to the run organization.
       */
      ai?: boolean;

      /**
       * Label of the mailbox the function binds with binding(label=...); absent when it
       * takes the owner's only mailbox or uses none.
       */
      mailboxLabel?: string;
    }
  }
}

export interface VersionRetrieveResponse {
  data: VersionRetrieveResponse.Data;
}

export namespace VersionRetrieveResponse {
  export interface Data {
    apiKey: Data.Permissions | Data.Full;

    /**
     * SHA-256 of the RFC 8785 contract (apiKey, datasetKey, inputSchema, manifest,
     * outputKind, outputSchema, requires); null until the version is ready.
     */
    contractSha256: string | null;

    createdAt: string;

    /**
     * The stored source of this version, as files-api describes it; null when there is
     * none.
     */
    file: Data.File | null;

    functionId: string;

    inputSchema: { [key: string]: unknown } | null;

    inspectError: Data.InspectError | null;

    manifest: Data.Manifest;

    /**
     * SHA-256 of the manifest in A1 v2 canonical bytes (code-point key order, ASCII).
     */
    manifestSha256: string;

    outputKind: string | null;

    outputSchema: { [key: string]: unknown } | null;

    /**
     * What the function declares it needs; null for a version inspected by an older
     * runtime.
     */
    requires: Data.Requires | null;

    /**
     * The runtime this version is pinned to; null for a version created before
     * pinning.
     */
    runtimeVersion: string | null;

    sha256: string;

    /**
     * @deprecated Deprecated: use file.sizeBytes.
     */
    sizeBytes: number;

    status: 'pending_inspection' | 'ready' | 'rejected';

    version: number;
  }

  export namespace Data {
    export interface Permissions {
      permissions: { [key: string]: Array<string> };
    }

    export interface Full {
      full: true;
    }

    /**
     * The stored source of this version, as files-api describes it; null when there is
     * none.
     */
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

    export interface InspectError {
      code: string;

      message: string;

      errors?: Array<InspectError.Error>;
    }

    export namespace InspectError {
      export interface Error {
        code: string;

        message: string;

        line?: number;

        repair?: Error.Repair;
      }

      export namespace Error {
        export interface Repair {
          action: string;

          hint: string;
        }
      }
    }

    export interface Manifest {
      credentials?: Array<Manifest.Credential>;

      hosts?: Array<string>;

      scopes?: Array<string>;
    }

    export namespace Manifest {
      export interface Credential {
        name: string;

        packageName: string;
      }
    }

    /**
     * What the function declares it needs; null for a version inspected by an older
     * runtime.
     */
    export interface Requires {
      /**
       * Package names of the vault credentials the function reads, sorted and unique.
       */
      credentials: Array<string>;

      /**
       * The function needs a device; a run without one is refused.
       */
      device: boolean;

      /**
       * The function uses a mailbox.
       */
      mailbox: boolean;

      /**
       * The function uses a proxy.
       */
      proxy: boolean;

      /**
       * The function starts tasks.
       */
      tasks: boolean;

      /**
       * The function calls the platform AI; usage is billed to the run organization.
       */
      ai?: boolean;

      /**
       * Label of the mailbox the function binds with binding(label=...); absent when it
       * takes the owner's only mailbox or uses none.
       */
      mailboxLabel?: string;
    }
  }
}

export interface VersionListResponse {
  data: VersionListResponse.Data;
}

export namespace VersionListResponse {
  export interface Data {
    items: Array<Data.Item>;

    pagination: Shared.Pagination;
  }

  export namespace Data {
    export interface Item {
      apiKey: Item.Permissions | Item.Full;

      /**
       * SHA-256 of the RFC 8785 contract (apiKey, datasetKey, inputSchema, manifest,
       * outputKind, outputSchema, requires); null until the version is ready.
       */
      contractSha256: string | null;

      createdAt: string;

      /**
       * The stored source of this version, as files-api describes it; null when there is
       * none.
       */
      file: Item.File | null;

      functionId: string;

      inputSchema: { [key: string]: unknown } | null;

      inspectError: Item.InspectError | null;

      manifest: Item.Manifest;

      /**
       * SHA-256 of the manifest in A1 v2 canonical bytes (code-point key order, ASCII).
       */
      manifestSha256: string;

      outputKind: string | null;

      outputSchema: { [key: string]: unknown } | null;

      /**
       * What the function declares it needs; null for a version inspected by an older
       * runtime.
       */
      requires: Item.Requires | null;

      /**
       * The runtime this version is pinned to; null for a version created before
       * pinning.
       */
      runtimeVersion: string | null;

      sha256: string;

      /**
       * @deprecated Deprecated: use file.sizeBytes.
       */
      sizeBytes: number;

      status: 'pending_inspection' | 'ready' | 'rejected';

      version: number;
    }

    export namespace Item {
      export interface Permissions {
        permissions: { [key: string]: Array<string> };
      }

      export interface Full {
        full: true;
      }

      /**
       * The stored source of this version, as files-api describes it; null when there is
       * none.
       */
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

      export interface InspectError {
        code: string;

        message: string;

        errors?: Array<InspectError.Error>;
      }

      export namespace InspectError {
        export interface Error {
          code: string;

          message: string;

          line?: number;

          repair?: Error.Repair;
        }

        export namespace Error {
          export interface Repair {
            action: string;

            hint: string;
          }
        }
      }

      export interface Manifest {
        credentials?: Array<Manifest.Credential>;

        hosts?: Array<string>;

        scopes?: Array<string>;
      }

      export namespace Manifest {
        export interface Credential {
          name: string;

          packageName: string;
        }
      }

      /**
       * What the function declares it needs; null for a version inspected by an older
       * runtime.
       */
      export interface Requires {
        /**
         * Package names of the vault credentials the function reads, sorted and unique.
         */
        credentials: Array<string>;

        /**
         * The function needs a device; a run without one is refused.
         */
        device: boolean;

        /**
         * The function uses a mailbox.
         */
        mailbox: boolean;

        /**
         * The function uses a proxy.
         */
        proxy: boolean;

        /**
         * The function starts tasks.
         */
        tasks: boolean;

        /**
         * The function calls the platform AI; usage is billed to the run organization.
         */
        ai?: boolean;

        /**
         * Label of the mailbox the function binds with binding(label=...); absent when it
         * takes the owner's only mailbox or uses none.
         */
        mailboxLabel?: string;
      }
    }
  }
}

export interface VersionCreateParams {
  source: string;

  apiKey?: VersionCreateParams.Permissions | VersionCreateParams.Full;

  manifest?: VersionCreateParams.Manifest;

  /**
   * Runtime to pin the new version to; see GET /compute/functions/runtimes. Omit it
   * to use the default runtime.
   */
  runtimeVersion?: string;
}

export namespace VersionCreateParams {
  export interface Permissions {
    permissions: { [key: string]: Array<string> };
  }

  export interface Full {
    full: true;
  }

  export interface Manifest {
    credentials?: Array<Manifest.Credential>;

    hosts?: Array<string>;

    scopes?: Array<string>;
  }

  export namespace Manifest {
    export interface Credential {
      name: string;

      packageName: string;
    }
  }
}

export interface VersionRetrieveParams {
  functionId: string;
}

export interface VersionListParams {
  page?: number;

  pageSize?: number;
}

export interface VersionDeleteParams {
  functionId: string;
}

export declare namespace Versions {
  export {
    type VersionCreateResponse as VersionCreateResponse,
    type VersionRetrieveResponse as VersionRetrieveResponse,
    type VersionListResponse as VersionListResponse,
    type VersionCreateParams as VersionCreateParams,
    type VersionRetrieveParams as VersionRetrieveParams,
    type VersionListParams as VersionListParams,
    type VersionDeleteParams as VersionDeleteParams,
  };
}
