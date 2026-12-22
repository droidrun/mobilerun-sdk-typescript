// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as BatchesAPI from './batches';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { JSONLDecoder } from '../../internal/decoders/jsonl';
import { path } from '../../internal/utils/path';

export class Batches extends APIResource {
  /**
   * Creates a batch: a queue of 1 to 1000 items, each run as one flow execution with
   * its own payload on a phone of the pool, at most `parallelism` at a time. A
   * failed item is retried up to `backoffLimitPerItem` times; `maxFailedItems` and
   * `activeDeadlineSeconds` stop the whole batch. Item payloads are validated like
   * the payload of Run now. Supports an optional Idempotency-Key; a replay returns
   * the current batch with the original 201 status.
   */
  create(flowID: string, body: BatchCreateParams, options?: RequestOptions): APIPromise<BatchCreateResponse> {
    return this._client.post(path`/routines/${flowID}/batches`, { body, ...options });
  }

  /**
   * Get a batch
   */
  retrieve(
    batchID: string,
    params: BatchRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<BatchRetrieveResponse> {
    const { flowId } = params;
    return this._client.get(path`/routines/${flowId}/batches/${batchID}`, options);
  }

  /**
   * Suspending stops new items and cancels the running attempts without using a
   * retry; resuming continues and restarts the deadline clock.
   */
  update(
    batchID: string,
    params: BatchUpdateParams,
    options?: RequestOptions,
  ): APIPromise<BatchUpdateResponse> {
    const { flowId, ...body } = params;
    return this._client.patch(path`/routines/${flowId}/batches/${batchID}`, { body, ...options });
  }

  /**
   * Newest first. Filter with `status`.
   */
  list(
    flowID: string,
    query: BatchListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BatchListResponse> {
    return this._client.get(path`/routines/${flowID}/batches`, { query, ...options });
  }

  /**
   * Cancels the pending items and the running attempts. Cancelling an already
   * cancelled batch returns it unchanged.
   */
  cancel(
    batchID: string,
    params: BatchCancelParams,
    options?: RequestOptions,
  ): APIPromise<BatchCancelResponse> {
    const { flowId } = params;
    return this._client.post(path`/routines/${flowId}/batches/${batchID}/cancel`, options);
  }

  /**
   * Ordered by item index. Filter with `status`; add current attempt results with
   * `include=result`.
   */
  listItems(
    batchID: string,
    params: BatchListItemsParams,
    options?: RequestOptions,
  ): APIPromise<BatchListItemsResponse> {
    const { flowId, ...query } = params;
    return this._client.get(path`/routines/${flowId}/batches/${batchID}/items`, { query, ...options });
  }

  /**
   * Streams one JSON object per item in index order, including unfinished items with
   * `result: null`. Only the current attempt is included. Step bodies above 256 KiB
   * use a response-cap marker; results above 1 MiB replace every step body with that
   * marker and set `result.truncated: true`. If file metadata is unavailable after
   * the response has started, the stream ends with an error; retry from the last
   * cursor. Results remain available while the batch exists.
   */
  results(
    batchID: string,
    params: BatchResultsParams,
    options?: RequestOptions,
  ): APIPromise<JSONLDecoder<BatchItemWithResult>> {
    const { flowId } = params;
    return this._client
      .get(path`/routines/${flowId}/batches/${batchID}/results`, {
        ...options,
        headers: buildHeaders([{ Accept: 'application/x-ndjson' }, options?.headers]),
        stream: true,
        __binaryResponse: true,
      })
      ._thenUnwrap((_, props) => JSONLDecoder.fromResponse(props.response, props.controller)) as APIPromise<
      JSONLDecoder<BatchItemWithResult>
    >;
  }
}

export interface Batch {
  id: string;

  activeDeadlineSeconds: number | null;

  /**
   * Control actions the batch accepts now. Empty once the batch has finished.
   */
  allowedActions: Array<'suspend' | 'resume' | 'cancel'>;

  backoffLimitPerItem: number;

  /**
   * Items that reached a final state: succeeded + failed + cancelled.
   */
  completedCount: number;

  conditions: Array<BatchCondition>;

  counts: BatchCounts;

  createdAt: string;

  deviceIds: Array<string>;

  /**
   * Pool phones taken out of the batch after repeated phone-level failures.
   */
  excludedDeviceIds: Array<string>;

  finishedAt: string | null;

  flowId: string;

  maxFailedItems: number | null;

  parallelism: number;

  scheduledFor: string | null;

  scheduleId: string | null;

  scheduleName: string | null;

  startAt: string | null;

  startedAt: string | null;

  status: 'pending' | 'running' | 'suspended' | 'succeeded' | 'failed' | 'cancelled';

  /**
   * Percentage 0–100 of finished items that succeeded: succeeded ÷ (succeeded +
   * failed), by each item's final outcome; cancelled items are not counted. Null
   * when no item finished.
   */
  successRate: number | null;
}

export interface BatchCondition {
  at: string;

  reason: string;

  type: 'Complete' | 'Failed' | 'Suspended' | 'RepairInProgress';
}

export interface BatchCounts {
  active: number;

  cancelled: number;

  failed: number;

  pending: number;

  succeeded: number;

  total: number;
}

export interface BatchItem {
  attempt: number;

  deviceId: string | null;

  error: string | null;

  executionId: string | null;

  finishedAt: string | null;

  generation: number;

  index: number;

  payload: { [key: string]: unknown };

  startedAt: string | null;

  status: 'pending' | 'active' | 'succeeded' | 'failed' | 'cancelled';
}

export interface BatchItemResult {
  executionStatus: 'pending' | 'running' | 'success' | 'failed' | 'cancelled' | 'skipped' | 'invalid';

  files: Array<BatchItemResult.File>;

  /**
   * Current attempt steps, including nested loop iterations, as in execution detail.
   */
  steps: Array<{ [key: string]: unknown }>;

  /**
   * True when the item result exceeded 1 MiB and step bodies were replaced.
   */
  truncated: boolean;
}

export namespace BatchItemResult {
  export interface File {
    /**
     * The stored file as files-api describes it. Null when there is no files-api file
     * for this entry (an older entry without one, or a file files-api no longer
     * returns).
     */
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
  }

  export namespace File {
    /**
     * The stored file as files-api describes it. Null when there is no files-api file
     * for this entry (an older entry without one, or a file files-api no longer
     * returns).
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
  }
}

export interface BatchItemWithResult extends BatchItem {
  result: BatchItemResult | null;
}

export interface BatchCreateResponse {
  data: Batch;
}

export interface BatchRetrieveResponse {
  data: Batch;
}

export interface BatchUpdateResponse {
  data: Batch;
}

export interface BatchListResponse {
  items: Array<Batch>;

  pagination: Shared.Pagination;
}

export interface BatchCancelResponse {
  data: Batch;
}

export interface BatchListItemsResponse {
  items: Array<BatchListItemsResponse.Item>;

  pagination: Shared.Pagination;
}

export namespace BatchListItemsResponse {
  export interface Item extends BatchesAPI.BatchItem {
    result?: BatchesAPI.BatchItemResult | null;
  }
}

export interface BatchCreateParams {
  /**
   * The work items. Item `index` is the position in this list; each payload is
   * validated like the payload of Run now.
   */
  items: Array<BatchCreateParams.Item>;

  /**
   * Running time after which the batch fails. The clock starts at the first start
   * and restarts on resume. Unlimited when omitted or null.
   */
  activeDeadlineSeconds?: number | null;

  /**
   * Retries per failed item. Defaults to 0.
   */
  backoffLimitPerItem?: number;

  /**
   * The phone pool. Defaults to the devices bound to the flow.
   */
  deviceIds?: Array<string>;

  /**
   * The batch fails once more items than this have failed (0 stops at the first
   * failed item). Unlimited when omitted or null.
   */
  maxFailedItems?: number | null;

  /**
   * Items running at once, 1 to the pool size. Defaults to the pool size.
   */
  parallelism?: number;

  /**
   * RFC 3339 time with an offset, at most 30 days ahead. A time in the past starts
   * the batch now.
   */
  startAt?: string;

  /**
   * Create the batch suspended; resume it with PATCH.
   */
  suspend?: boolean;
}

export namespace BatchCreateParams {
  export interface Item {
    /**
     * For schedule flows, payload fields override stored inputs for this run only.
     * Other stored fields are kept.
     */
    payload?: { [key: string]: unknown };
  }
}

export interface BatchRetrieveParams {
  flowId: string;
}

export interface BatchUpdateParams {
  /**
   * Path param
   */
  flowId: string;

  /**
   * Body param: true suspends the batch, false resumes it.
   */
  suspend: boolean;
}

export interface BatchListParams {
  page?: number;

  pageSize?: number;

  scheduleId?: string;

  status?: 'pending' | 'running' | 'suspended' | 'succeeded' | 'failed' | 'cancelled';
}

export interface BatchCancelParams {
  flowId: string;
}

export interface BatchListItemsParams {
  /**
   * Path param
   */
  flowId: string;

  /**
   * Query param: Add the finished current attempt’s steps and files as `result`;
   * null for unfinished items.
   */
  include?: 'result';

  /**
   * Query param
   */
  page?: number;

  /**
   * Query param
   */
  pageSize?: number;

  /**
   * Query param
   */
  status?: 'pending' | 'active' | 'succeeded' | 'failed' | 'cancelled';
}

export interface BatchResultsParams {
  flowId: string;
}

export declare namespace Batches {
  export {
    type Batch as Batch,
    type BatchCondition as BatchCondition,
    type BatchCounts as BatchCounts,
    type BatchItem as BatchItem,
    type BatchItemResult as BatchItemResult,
    type BatchItemWithResult as BatchItemWithResult,
    type BatchCreateResponse as BatchCreateResponse,
    type BatchRetrieveResponse as BatchRetrieveResponse,
    type BatchUpdateResponse as BatchUpdateResponse,
    type BatchListResponse as BatchListResponse,
    type BatchCancelResponse as BatchCancelResponse,
    type BatchListItemsResponse as BatchListItemsResponse,
    type BatchCreateParams as BatchCreateParams,
    type BatchRetrieveParams as BatchRetrieveParams,
    type BatchUpdateParams as BatchUpdateParams,
    type BatchListParams as BatchListParams,
    type BatchCancelParams as BatchCancelParams,
    type BatchListItemsParams as BatchListItemsParams,
    type BatchResultsParams as BatchResultsParams,
  };
}
