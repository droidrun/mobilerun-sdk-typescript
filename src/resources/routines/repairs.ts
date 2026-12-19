// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Repairs extends APIResource {
  /**
   * Get a self-healing repair episode
   */
  retrieve(
    episodeID: string,
    params: RepairRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<RepairRetrieveResponse> {
    const { flowId } = params;
    return this._client.get(path`/routines/${flowId}/repairs/${episodeID}`, options);
  }

  /**
   * List self-healing repair episodes
   */
  list(flowID: string, options?: RequestOptions): APIPromise<RepairListResponse> {
    return this._client.get(path`/routines/${flowID}/repairs`, options);
  }
}

export interface RepairRetrieveResponse {
  data: RepairRetrieveResponse.Data;
}

export namespace RepairRetrieveResponse {
  export interface Data {
    id: string;

    agentId: string | null;

    agentRunId: string | null;

    attempt: number;

    canaryRunId: string | null;

    candidateSlug: string | null;

    candidateVersion: number | null;

    chatSessionId: string | null;

    createdAt: string | null;

    deviceId: string | null;

    episode: number;

    error: string | null;

    failedStepIndex: number;

    failedVersion: number | null;

    finishedAt: string | null;

    flowId: string;

    flowStatus: 'healthy' | 'failing' | 'blocked';

    functionId: string | null;

    maxAttempts: number;

    originalSlug: string | null;

    publicationRevision: number | null;

    publishedVersion: number | null;

    sourceExecutionId: string;

    startedAt: string | null;

    status: 'pending' | 'running' | 'canary' | 'promoting' | 'repaired' | 'failed' | 'escalated';

    targetKind: 'script' | 'function';

    terminal: boolean;

    updatedAt: string | null;

    verdict: Data.Verdict | null;
  }

  export namespace Data {
    export interface Verdict {
      outcome: 'ok' | 'flaky' | 'broken';

      summary: string;

      reason?: string;
    }
  }
}

export interface RepairListResponse {
  data: Array<RepairListResponse.Data>;
}

export namespace RepairListResponse {
  export interface Data {
    id: string;

    agentId: string | null;

    agentRunId: string | null;

    attempt: number;

    canaryRunId: string | null;

    candidateSlug: string | null;

    candidateVersion: number | null;

    chatSessionId: string | null;

    createdAt: string | null;

    deviceId: string | null;

    episode: number;

    error: string | null;

    failedStepIndex: number;

    failedVersion: number | null;

    finishedAt: string | null;

    flowId: string;

    functionId: string | null;

    maxAttempts: number;

    originalSlug: string | null;

    publicationRevision: number | null;

    publishedVersion: number | null;

    sourceExecutionId: string;

    startedAt: string | null;

    status: 'pending' | 'running' | 'canary' | 'promoting' | 'repaired' | 'failed' | 'escalated';

    targetKind: 'script' | 'function';

    terminal: boolean;

    updatedAt: string | null;

    verdict: Data.Verdict | null;
  }

  export namespace Data {
    export interface Verdict {
      outcome: 'ok' | 'flaky' | 'broken';

      summary: string;

      reason?: string;
    }
  }
}

export interface RepairRetrieveParams {
  flowId: string;
}

export declare namespace Repairs {
  export {
    type RepairRetrieveResponse as RepairRetrieveResponse,
    type RepairListResponse as RepairListResponse,
    type RepairRetrieveParams as RepairRetrieveParams,
  };
}
