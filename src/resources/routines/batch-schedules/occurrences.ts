// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as Shared from '../../shared';
import * as BatchSchedulesAPI from './batch-schedules';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Occurrences extends APIResource {
  /**
   * Only planned, paused or skipped occurrences within their starting deadline are
   * editable.
   */
  update(
    occurrenceID: string,
    params: OccurrenceUpdateParams,
    options?: RequestOptions,
  ): APIPromise<OccurrenceUpdateResponse> {
    const { flowId, scheduleId, ...body } = params;
    return this._client.patch(
      path`/routines/${flowId}/batch-schedules/${scheduleId}/occurrences/${occurrenceID}`,
      { body, ...options },
    );
  }

  /**
   * Upcoming editable occurrences by default, ordered by nominal time. Use
   * status=all for history.
   */
  list(
    scheduleID: string,
    params: OccurrenceListParams,
    options?: RequestOptions,
  ): APIPromise<OccurrenceListResponse> {
    const { flowId, ...query } = params;
    return this._client.get(path`/routines/${flowId}/batch-schedules/${scheduleID}/occurrences`, {
      query,
      ...options,
    });
  }
}

export interface OccurrenceUpdateResponse {
  data: BatchSchedulesAPI.BatchScheduleOccurrence;
}

export interface OccurrenceListResponse {
  items: Array<BatchSchedulesAPI.BatchScheduleOccurrence>;

  pagination: Shared.Pagination;
}

export interface OccurrenceUpdateParams {
  /**
   * Path param
   */
  flowId: string;

  /**
   * Path param
   */
  scheduleId: string;

  /**
   * Body param
   */
  status: 'planned' | 'paused' | 'skipped';
}

export interface OccurrenceListParams {
  /**
   * Path param
   */
  flowId: string;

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
  status?: 'upcoming' | 'all';
}

export declare namespace Occurrences {
  export {
    type OccurrenceUpdateResponse as OccurrenceUpdateResponse,
    type OccurrenceListResponse as OccurrenceListResponse,
    type OccurrenceUpdateParams as OccurrenceUpdateParams,
    type OccurrenceListParams as OccurrenceListParams,
  };
}
