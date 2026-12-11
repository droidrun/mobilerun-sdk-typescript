// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Runs extends APIResource {
  /**
   * Get a run
   */
  retrieve(
    runID: string,
    query: RunRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RunRetrieveResponse> {
    return this._client.get(path`/compute/runs/${runID}`, { query, ...options });
  }

  /**
   * List the runs started on the public routes, newest first
   */
  list(query: RunListParams | null | undefined = {}, options?: RequestOptions): APIPromise<RunListResponse> {
    return this._client.get('/compute/runs', { query, ...options });
  }

  /**
   * Cancel a run
   */
  cancel(runID: string, options?: RequestOptions): APIPromise<RunCancelResponse> {
    return this._client.post(path`/compute/runs/${runID}/cancel`, options);
  }

  /**
   * Run completion and log readiness are independent. Returns 404 logs_not_available
   * until logs are stored, including while logs are pending.
   */
  logs(runID: string, options?: RequestOptions): APIPromise<RunLogsResponse> {
    return this._client.get(path`/compute/runs/${runID}/logs`, options);
  }
}

export interface RunRetrieveResponse {
  data: RunRetrieveResponse.Data;
}

export namespace RunRetrieveResponse {
  export interface Data {
    id: string;

    /**
     * The Files the function registered as artifacts so far, in registration order;
     * once the run ended, its uploaded log follows when files-api lists it as an
     * artifact. Final once the run ended.
     */
    artifacts: Array<Data.Artifact>;

    deviceId: string | null;

    durationMs: number | null;

    endedAt: string | null;

    errorCode:
      | 'function_error'
      | 'input_invalid'
      | 'timeout'
      | 'cancelled'
      | 'device_lease_lost'
      | 'sandbox_lost'
      | 'sandbox_start_failed'
      | 'function_not_found'
      | 'consent_required'
      | 'internal_error'
      | 'output_invalid'
      | 'result_too_large'
      | 'state_too_large'
      | 'dataset_too_large'
      | 'executor_unavailable'
      | null;

    functionId: string;

    input: { [key: string]: unknown };

    /**
     * The stored full log, as files-api describes it. Null when the run has no stored
     * log file; on start and cancel also when file metadata was temporarily
     * unavailable.
     */
    logFile: Data.LogFile | null;

    /**
     * Log readiness is independent of run completion. Pending logs have no download
     * link until stored.
     */
    logs: 'none' | 'pending' | 'available' | 'gone';

    marketplace: boolean;

    outcome: 'succeeded' | 'partial' | 'failed' | null;

    result: { [key: string]: unknown } | Array<unknown> | string | number | boolean | null;

    startedAt: string | null;

    /**
     * Cancellation is terminal only once confirmed; a cancellation request alone
     * remains running.
     */
    status: 'running' | 'done' | 'failed' | 'cancelled';

    stderr: string;

    stdout: string;

    truncated: boolean;

    usedSeconds: number | null;

    version: number;

    apiKey?: Data.UnionMember0 | Data.UnionMember1;
  }

  export namespace Data {
    export interface Artifact {
      fileId: string;

      /**
       * files-api's artifact kind of the File (`output`, `screenshot`, `recording`,
       * `log`).
       */
      kind: string;
    }

    /**
     * The stored full log, as files-api describes it. Null when the run has no stored
     * log file; on start and cancel also when file metadata was temporarily
     * unavailable.
     */
    export interface LogFile {
      id: string;

      attachedTo: LogFile.AttachedTo | null;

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

    export namespace LogFile {
      export interface AttachedTo {
        id: string;

        type: string;
      }
    }

    export interface UnionMember0 {
      expiresAt: string;

      permissions: { [key: string]: Array<string> };
    }

    export interface UnionMember1 {
      expiresAt: string;

      full: true;
    }
  }
}

export interface RunListResponse {
  data: RunListResponse.Data;
}

export namespace RunListResponse {
  export interface Data {
    items: Array<Data.Item>;

    pagination: Shared.Pagination;
  }

  export namespace Data {
    export interface Item {
      id: string;

      deviceId: string | null;

      durationMs: number | null;

      endedAt: string | null;

      errorCode:
        | 'function_error'
        | 'input_invalid'
        | 'timeout'
        | 'cancelled'
        | 'device_lease_lost'
        | 'sandbox_lost'
        | 'sandbox_start_failed'
        | 'function_not_found'
        | 'consent_required'
        | 'internal_error'
        | 'output_invalid'
        | 'result_too_large'
        | 'state_too_large'
        | 'dataset_too_large'
        | 'executor_unavailable'
        | null;

      functionId: string;

      /**
       * Log readiness is independent of run completion. Pending logs have no download
       * link until stored.
       */
      logs: 'none' | 'pending' | 'available' | 'gone';

      outcome: 'succeeded' | 'partial' | 'failed' | null;

      startedAt: string | null;

      /**
       * Cancellation is terminal only once confirmed; a cancellation request alone
       * remains running.
       */
      status: 'running' | 'done' | 'failed' | 'cancelled';

      usedSeconds: number | null;

      version: number;

      apiKey?: Item.UnionMember0 | Item.UnionMember1;
    }

    export namespace Item {
      export interface UnionMember0 {
        expiresAt: string;

        permissions: { [key: string]: Array<string> };
      }

      export interface UnionMember1 {
        expiresAt: string;

        full: true;
      }
    }
  }
}

export interface RunCancelResponse {
  data: RunCancelResponse.Data;
}

export namespace RunCancelResponse {
  export interface Data {
    id: string;

    /**
     * The Files the function registered as artifacts so far, in registration order;
     * once the run ended, its uploaded log follows when files-api lists it as an
     * artifact. Final once the run ended.
     */
    artifacts: Array<Data.Artifact>;

    deviceId: string | null;

    durationMs: number | null;

    endedAt: string | null;

    errorCode:
      | 'function_error'
      | 'input_invalid'
      | 'timeout'
      | 'cancelled'
      | 'device_lease_lost'
      | 'sandbox_lost'
      | 'sandbox_start_failed'
      | 'function_not_found'
      | 'consent_required'
      | 'internal_error'
      | 'output_invalid'
      | 'result_too_large'
      | 'state_too_large'
      | 'dataset_too_large'
      | 'executor_unavailable'
      | null;

    functionId: string;

    input: { [key: string]: unknown };

    /**
     * The stored full log, as files-api describes it. Null when the run has no stored
     * log file; on start and cancel also when file metadata was temporarily
     * unavailable.
     */
    logFile: Data.LogFile | null;

    /**
     * Log readiness is independent of run completion. Pending logs have no download
     * link until stored.
     */
    logs: 'none' | 'pending' | 'available' | 'gone';

    marketplace: boolean;

    outcome: 'succeeded' | 'partial' | 'failed' | null;

    result: { [key: string]: unknown } | Array<unknown> | string | number | boolean | null;

    startedAt: string | null;

    /**
     * Cancellation is terminal only once confirmed; a cancellation request alone
     * remains running.
     */
    status: 'running' | 'done' | 'failed' | 'cancelled';

    stderr: string;

    stdout: string;

    truncated: boolean;

    usedSeconds: number | null;

    version: number;

    apiKey?: Data.UnionMember0 | Data.UnionMember1;
  }

  export namespace Data {
    export interface Artifact {
      fileId: string;

      /**
       * files-api's artifact kind of the File (`output`, `screenshot`, `recording`,
       * `log`).
       */
      kind: string;
    }

    /**
     * The stored full log, as files-api describes it. Null when the run has no stored
     * log file; on start and cancel also when file metadata was temporarily
     * unavailable.
     */
    export interface LogFile {
      id: string;

      attachedTo: LogFile.AttachedTo | null;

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

    export namespace LogFile {
      export interface AttachedTo {
        id: string;

        type: string;
      }
    }

    export interface UnionMember0 {
      expiresAt: string;

      permissions: { [key: string]: Array<string> };
    }

    export interface UnionMember1 {
      expiresAt: string;

      full: true;
    }
  }
}

export interface RunLogsResponse {
  data: RunLogsResponse.Data;
}

export namespace RunLogsResponse {
  export interface Data {
    expiresAt: string;

    /**
     * @deprecated Deprecated: use FunctionRun.logFile.sizeBytes.
     */
    sizeBytes: number;

    url: string;
  }
}

export interface RunRetrieveParams {
  /**
   * Seconds the reply waits for the run to end; 202 when it is still running.
   */
  waitS?: number | null;
}

export interface RunListParams {
  functionId?: string;

  page?: number;

  pageSize?: number;

  /**
   * Cancellation is terminal only once confirmed; a cancellation request alone
   * remains running.
   */
  status?: 'running' | 'done' | 'failed' | 'cancelled';
}

export declare namespace Runs {
  export {
    type RunRetrieveResponse as RunRetrieveResponse,
    type RunListResponse as RunListResponse,
    type RunCancelResponse as RunCancelResponse,
    type RunLogsResponse as RunLogsResponse,
    type RunRetrieveParams as RunRetrieveParams,
    type RunListParams as RunListParams,
  };
}
