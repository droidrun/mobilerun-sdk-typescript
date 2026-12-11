// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as FunctionsAPI from './functions';
import * as Shared from '../../shared';
import * as RunsAPI from './runs';
import { RunCreateParams, RunCreateResponse, RunListParams, RunListResponse, Runs } from './runs';
import * as ValidationsAPI from './validations';
import {
  FunctionValidation,
  ValidationCreateParams,
  ValidationCreateResponse,
  ValidationRetrieveParams,
  ValidationRetrieveResponse,
  Validations,
} from './validations';
import * as VersionsAPI from './versions';
import {
  VersionCreateParams,
  VersionCreateResponse,
  VersionDeleteParams,
  VersionListParams,
  VersionListResponse,
  VersionRetrieveParams,
  VersionRetrieveResponse,
  Versions,
} from './versions';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Functions extends APIResource {
  validations: ValidationsAPI.Validations = new ValidationsAPI.Validations(this._client);
  versions: VersionsAPI.Versions = new VersionsAPI.Versions(this._client);
  runs: RunsAPI.Runs = new RunsAPI.Runs(this._client);

  /**
   * Create a function with its first immutable version
   */
  create(body: FunctionCreateParams, options?: RequestOptions): APIPromise<FunctionCreateResponse> {
    return this._client.post('/compute/functions', { body, ...options });
  }

  /**
   * Get function metadata
   */
  retrieve(functionID: string, options?: RequestOptions): APIPromise<FunctionRetrieveResponse> {
    return this._client.get(path`/compute/functions/${functionID}`, options);
  }

  /**
   * Rename a function or update its description
   */
  update(
    functionID: string,
    body: FunctionUpdateParams,
    options?: RequestOptions,
  ): APIPromise<FunctionUpdateResponse> {
    return this._client.patch(path`/compute/functions/${functionID}`, { body, ...options });
  }

  /**
   * List functions owned by this organisation
   */
  list(
    query: FunctionListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FunctionListResponse> {
    return this._client.get('/compute/functions', { query, ...options });
  }

  /**
   * Delete a function
   */
  delete(functionID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/compute/functions/${functionID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * List the runtimes a function version can run on
   */
  runtimes(options?: RequestOptions): APIPromise<FunctionRuntimesResponse> {
    return this._client.get('/compute/functions/runtimes', options);
  }

  /**
   * Read verified function source
   */
  source(
    functionID: string,
    query: FunctionSourceParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FunctionSourceResponse> {
    return this._client.get(path`/compute/functions/${functionID}/source`, { query, ...options });
  }
}

export interface FunctionSource {
  functionId: string;

  sha256: string;

  sizeBytes: number;

  source: string;
}

export interface ServerlessFunction {
  id: string;

  agentReleasable: boolean;

  createdAt: string;

  description: string | null;

  /**
   * The version that `version: 'latest'` runs now; null when no version can run.
   */
  effectiveVersion: number | null;

  latestReadyVersion: number | null;

  latestVersion: ServerlessFunction.LatestVersion | null;

  managedBy: 'owner' | 'agent';

  name: string;

  releasedVersion: number | null;

  releaseMode: 'automatic' | 'manual';

  releaseRevision: number;

  updatedAt: string;

  versionCount: number;
}

export namespace ServerlessFunction {
  export interface LatestVersion {
    apiKey: LatestVersion.Permissions | LatestVersion.Full;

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
    file: LatestVersion.File | null;

    functionId: string;

    inputSchema: { [key: string]: unknown } | null;

    inspectError: LatestVersion.InspectError | null;

    manifest: LatestVersion.Manifest;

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
    requires: LatestVersion.Requires | null;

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

  export namespace LatestVersion {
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

export interface FunctionCreateResponse {
  data: ServerlessFunction;
}

export interface FunctionRetrieveResponse {
  data: ServerlessFunction;
}

export interface FunctionUpdateResponse {
  data: ServerlessFunction;
}

export interface FunctionListResponse {
  data: FunctionListResponse.Data;
}

export namespace FunctionListResponse {
  export interface Data {
    items: Array<FunctionsAPI.ServerlessFunction>;

    pagination: Shared.Pagination;
  }
}

export interface FunctionRuntimesResponse {
  data: FunctionRuntimesResponse.Data;
}

export namespace FunctionRuntimesResponse {
  export interface Data {
    items: Array<Data.Item>;
  }

  export namespace Data {
    export interface Item {
      /**
       * Value of `runtimeVersion` when creating a function, version or validation.
       */
      id: string;

      /**
       * Whether new versions get this runtime when `runtimeVersion` is omitted.
       */
      default: boolean;

      /**
       * Versions of the Mobilerun packages installed in the runtime.
       */
      packages: Item.Packages;

      python: string;

      /**
       * A deprecated runtime keeps running its versions but cannot be chosen for a new
       * one.
       */
      status: 'supported' | 'deprecated';
    }

    export namespace Item {
      /**
       * Versions of the Mobilerun packages installed in the runtime.
       */
      export interface Packages {
        'mobilerun-core': string;

        'mobilerun-functions': string;

        'mobilerun-sdk': string;
      }
    }
  }
}

export interface FunctionSourceResponse {
  data: FunctionSource;
}

export interface FunctionCreateParams {
  name: string;

  source: string;

  apiKey?: FunctionCreateParams.Permissions | FunctionCreateParams.Full;

  description?: string;

  manifest?: FunctionCreateParams.Manifest;

  /**
   * Runtime to pin the new version to; see GET /compute/functions/runtimes. Omit it
   * to use the default runtime.
   */
  runtimeVersion?: string;
}

export namespace FunctionCreateParams {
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

export interface FunctionUpdateParams {
  description?: string;

  name?: string;
}

export interface FunctionListParams {
  page?: number;

  pageSize?: number;

  /**
   * Case-insensitive substring match against the function name.
   */
  search?: string;
}

export interface FunctionSourceParams {
  version?: number;
}

Functions.Validations = Validations;
Functions.Versions = Versions;
Functions.Runs = Runs;

export declare namespace Functions {
  export {
    type FunctionSource as FunctionSource,
    type ServerlessFunction as ServerlessFunction,
    type FunctionCreateResponse as FunctionCreateResponse,
    type FunctionRetrieveResponse as FunctionRetrieveResponse,
    type FunctionUpdateResponse as FunctionUpdateResponse,
    type FunctionListResponse as FunctionListResponse,
    type FunctionRuntimesResponse as FunctionRuntimesResponse,
    type FunctionSourceResponse as FunctionSourceResponse,
    type FunctionCreateParams as FunctionCreateParams,
    type FunctionUpdateParams as FunctionUpdateParams,
    type FunctionListParams as FunctionListParams,
    type FunctionSourceParams as FunctionSourceParams,
  };

  export {
    Validations as Validations,
    type FunctionValidation as FunctionValidation,
    type ValidationCreateResponse as ValidationCreateResponse,
    type ValidationRetrieveResponse as ValidationRetrieveResponse,
    type ValidationCreateParams as ValidationCreateParams,
    type ValidationRetrieveParams as ValidationRetrieveParams,
  };

  export {
    Versions as Versions,
    type VersionCreateResponse as VersionCreateResponse,
    type VersionRetrieveResponse as VersionRetrieveResponse,
    type VersionListResponse as VersionListResponse,
    type VersionCreateParams as VersionCreateParams,
    type VersionRetrieveParams as VersionRetrieveParams,
    type VersionListParams as VersionListParams,
    type VersionDeleteParams as VersionDeleteParams,
  };

  export {
    Runs as Runs,
    type RunCreateResponse as RunCreateResponse,
    type RunListResponse as RunListResponse,
    type RunCreateParams as RunCreateParams,
    type RunListParams as RunListParams,
  };
}
