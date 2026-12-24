// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as Shared from '../../shared';
import * as OccurrencesAPI from './occurrences';
import {
  OccurrenceListParams,
  OccurrenceListResponse,
  OccurrenceUpdateParams,
  OccurrenceUpdateResponse,
  Occurrences,
} from './occurrences';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class BatchSchedules extends APIResource {
  occurrences: OccurrencesAPI.Occurrences = new OccurrencesAPI.Occurrences(this._client);

  /**
   * Saves a batch template and nominal start rules. Coincident rules start one
   * batch. Occurrences are independent: after an outage or resume, every occurrence
   * within its starting deadline starts its own batch. Supports Idempotency-Key; a
   * replay returns the current schedule with the original 201 status.
   */
  create(
    flowID: string,
    body: BatchScheduleCreateParams,
    options?: RequestOptions,
  ): APIPromise<BatchScheduleCreateResponse> {
    return this._client.post(path`/routines/${flowID}/batch-schedules`, { body, ...options });
  }

  /**
   * Get a batch schedule
   */
  retrieve(
    scheduleID: string,
    params: BatchScheduleRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<BatchScheduleRetrieveResponse> {
    const { flowId } = params;
    return this._client.get(path`/routines/${flowId}/batch-schedules/${scheduleID}`, options);
  }

  /**
   * Rule changes materialise independent occurrences for the next 30 days, up to 50.
   * Retained times keep their pause or skip choices. Suspension pauses firing
   * without changing occurrences. Occurrences are independent: after an outage or
   * resume, every occurrence within its starting deadline starts its own batch.
   */
  update(
    scheduleID: string,
    params: BatchScheduleUpdateParams,
    options?: RequestOptions,
  ): APIPromise<BatchScheduleUpdateResponse> {
    const { flowId, ...body } = params;
    return this._client.patch(path`/routines/${flowId}/batch-schedules/${scheduleID}`, { body, ...options });
  }

  /**
   * Newest first. Returns item counts without the saved items.
   */
  list(
    flowID: string,
    query: BatchScheduleListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BatchScheduleListResponse> {
    return this._client.get(path`/routines/${flowID}/batch-schedules`, { query, ...options });
  }

  /**
   * Stops future occurrences. Batches that already started keep running.
   */
  delete(scheduleID: string, params: BatchScheduleDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { flowId } = params;
    return this._client.delete(path`/routines/${flowId}/batch-schedules/${scheduleID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export interface BatchSchedule extends BatchScheduleSummary {
  batchTemplate: BatchSchedule.BatchTemplate;
}

export namespace BatchSchedule {
  export interface BatchTemplate {
    /**
     * The work items. Item `index` is the position in this list; each payload is
     * validated like the payload of Run now.
     */
    items: Array<BatchTemplate.Item>;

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
  }

  export namespace BatchTemplate {
    export interface Item {
      /**
       * For schedule flows, payload fields override stored inputs for this run only.
       * Other stored fields are kept.
       */
      payload?: { [key: string]: unknown };
    }
  }
}

export interface BatchScheduleCronRule {
  id: string;

  expression: string;

  type: 'cron';
}

export interface BatchScheduleOccurrence {
  id: string;

  batchId: string | null;

  createdAt: string;

  reason:
    | 'starting_deadline_exceeded'
    | 'items_invalid'
    | 'batch_pool_empty'
    | 'flow_has_no_steps'
    | 'device_unavailable'
    | 'flow_blocked'
    | 'flow_disabled'
    | null;

  scheduledFor: string;

  scheduleId: string;

  status: 'planned' | 'paused' | 'skipped' | 'started' | 'missed' | 'failed';

  updatedAt: string;
}

export interface BatchScheduleOnceRule {
  id: string;

  dateTime: string;

  type: 'once';
}

export interface BatchScheduleRecurringRule {
  id: string;

  rrule: string;

  type: 'recurring';
}

export interface BatchScheduleSummary {
  id: string;

  activeBatchIds: Array<string>;

  createdAt: string;

  flowId: string;

  itemCount: number;

  lastOutcome: BatchScheduleSummary.LastOutcome | null;

  name: string;

  nextFireAt: string | null;

  rules: Array<BatchScheduleOnceRule | BatchScheduleCronRule | BatchScheduleRecurringRule>;

  startingDeadlineSeconds: number;

  suspend: boolean;

  timeZone: string;

  updatedAt: string;
}

export namespace BatchScheduleSummary {
  export interface LastOutcome {
    batchId: string | null;

    reason:
      | 'starting_deadline_exceeded'
      | 'items_invalid'
      | 'batch_pool_empty'
      | 'flow_has_no_steps'
      | 'device_unavailable'
      | 'flow_blocked'
      | 'flow_disabled'
      | null;

    scheduledFor: string;

    status: 'started' | 'skipped' | 'failed' | 'missed';
  }
}

export interface BatchScheduleCreateResponse {
  data: BatchSchedule;
}

export interface BatchScheduleRetrieveResponse {
  data: BatchSchedule;
}

export interface BatchScheduleUpdateResponse {
  data: BatchSchedule;
}

export interface BatchScheduleListResponse {
  items: Array<BatchScheduleSummary>;

  pagination: Shared.Pagination;
}

export interface BatchScheduleCreateParams {
  batchTemplate: BatchScheduleCreateParams.BatchTemplate;

  name: string;

  rules: Array<
    | BatchScheduleCreateParams.UnionMember0
    | BatchScheduleCreateParams.UnionMember1
    | BatchScheduleCreateParams.UnionMember2
  >;

  timeZone: string;

  startingDeadlineSeconds?: number;

  suspend?: boolean;
}

export namespace BatchScheduleCreateParams {
  export interface BatchTemplate {
    /**
     * The work items. Item `index` is the position in this list; each payload is
     * validated like the payload of Run now.
     */
    items: Array<BatchTemplate.Item>;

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
  }

  export namespace BatchTemplate {
    export interface Item {
      /**
       * For schedule flows, payload fields override stored inputs for this run only.
       * Other stored fields are kept.
       */
      payload?: { [key: string]: unknown };
    }
  }

  export interface UnionMember0 {
    dateTime: string;

    type: 'once';
  }

  export interface UnionMember1 {
    expression: string;

    type: 'cron';
  }

  export interface UnionMember2 {
    rrule: string;

    type: 'recurring';
  }
}

export interface BatchScheduleRetrieveParams {
  flowId: string;
}

export interface BatchScheduleUpdateParams {
  /**
   * Path param
   */
  flowId: string;

  /**
   * Body param
   */
  batchTemplate?: BatchScheduleUpdateParams.BatchTemplate;

  /**
   * Body param
   */
  name?: string;

  /**
   * Body param
   */
  rules?: Array<
    | BatchScheduleUpdateParams.UnionMember0
    | BatchScheduleUpdateParams.UnionMember1
    | BatchScheduleUpdateParams.UnionMember2
  >;

  /**
   * Body param
   */
  startingDeadlineSeconds?: number;

  /**
   * Body param
   */
  suspend?: boolean;

  /**
   * Body param
   */
  timeZone?: string;
}

export namespace BatchScheduleUpdateParams {
  export interface BatchTemplate {
    /**
     * The work items. Item `index` is the position in this list; each payload is
     * validated like the payload of Run now.
     */
    items: Array<BatchTemplate.Item>;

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
  }

  export namespace BatchTemplate {
    export interface Item {
      /**
       * For schedule flows, payload fields override stored inputs for this run only.
       * Other stored fields are kept.
       */
      payload?: { [key: string]: unknown };
    }
  }

  export interface UnionMember0 {
    dateTime: string;

    type: 'once';
  }

  export interface UnionMember1 {
    expression: string;

    type: 'cron';
  }

  export interface UnionMember2 {
    rrule: string;

    type: 'recurring';
  }
}

export interface BatchScheduleListParams {
  page?: number;

  pageSize?: number;
}

export interface BatchScheduleDeleteParams {
  flowId: string;
}

BatchSchedules.Occurrences = Occurrences;

export declare namespace BatchSchedules {
  export {
    type BatchSchedule as BatchSchedule,
    type BatchScheduleCronRule as BatchScheduleCronRule,
    type BatchScheduleOccurrence as BatchScheduleOccurrence,
    type BatchScheduleOnceRule as BatchScheduleOnceRule,
    type BatchScheduleRecurringRule as BatchScheduleRecurringRule,
    type BatchScheduleSummary as BatchScheduleSummary,
    type BatchScheduleCreateResponse as BatchScheduleCreateResponse,
    type BatchScheduleRetrieveResponse as BatchScheduleRetrieveResponse,
    type BatchScheduleUpdateResponse as BatchScheduleUpdateResponse,
    type BatchScheduleListResponse as BatchScheduleListResponse,
    type BatchScheduleCreateParams as BatchScheduleCreateParams,
    type BatchScheduleRetrieveParams as BatchScheduleRetrieveParams,
    type BatchScheduleUpdateParams as BatchScheduleUpdateParams,
    type BatchScheduleListParams as BatchScheduleListParams,
    type BatchScheduleDeleteParams as BatchScheduleDeleteParams,
  };

  export {
    Occurrences as Occurrences,
    type OccurrenceUpdateResponse as OccurrenceUpdateResponse,
    type OccurrenceListResponse as OccurrenceListResponse,
    type OccurrenceUpdateParams as OccurrenceUpdateParams,
    type OccurrenceListParams as OccurrenceListParams,
  };
}
