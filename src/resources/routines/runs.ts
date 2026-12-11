// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Runs extends APIResource {
  /**
   * Fetch a single flow execution by its ID, including its status, kind, result or
   * error, and start/finish timestamps. Add `include=input` to get what each step
   * ran with. Returns 404 if no execution matches.
   */
  retrieve(
    executionID: string,
    query: RunRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RunRetrieveResponse> {
    return this._client.get(path`/routines/runs/${executionID}`, { query, ...options });
  }

  /**
   * Return a paginated history of flow executions. Supports filtering by `flowId`
   * (one or more flows), `agentId`, `triggerId`, `invocationId` (the client/verify
   * key), `status`, `kind` (one or more execution kinds), and a `from`/`to` time
   * range, plus free-text `search` and ordering by startedAt, finishedAt, or status.
   * With `perFlow` the newest executions of each listed flow come back in one read
   * without pagination (one page: `page` 1, `total` equals the item count).
   */
  list(query: RunListParams | null | undefined = {}, options?: RequestOptions): APIPromise<RunListResponse> {
    return this._client.get('/routines/runs', { query, ...options });
  }

  /**
   * Stops the execution between steps and marks it cancelled. Idempotent-ish:
   * already-terminal executions return 409.
   */
  abort(executionID: string, options?: RequestOptions): APIPromise<RunAbortResponse> {
    return this._client.post(path`/routines/runs/${executionID}/abort`, options);
  }

  /**
   * Return aggregate execution metrics — total count, counts by status, average
   * duration, and the last execution time. Can be scoped by `flowId` (one or more
   * flows), `agentId`, `triggerId`, and a `from`/`to` time range.
   */
  metrics(
    query: RunMetricsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RunMetricsResponse> {
    return this._client.get('/routines/runs/metrics', { query, ...options });
  }

  /**
   * Redirects (302) to a freshly signed, time-limited image URL for a screenshot
   * captured during this execution. Owner-gated: 404 if the execution or the
   * screenshot does not belong to the caller.
   */
  screenshot(screenshotID: string, params: RunScreenshotParams, options?: RequestOptions): APIPromise<void> {
    const { executionId } = params;
    return this._client.get(path`/routines/runs/${executionId}/screenshots/${screenshotID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export interface RunRetrieveResponse {
  data: RunRetrieveResponse.Data;
}

export namespace RunRetrieveResponse {
  export interface Data {
    id: string;

    /**
     * Current agent assignment of the owner-scoped parent flow; null when unassigned.
     */
    agentId: string | null;

    artifactIssues: Array<'artifact_limit_reached' | 'files_unavailable'>;

    /**
     * Every file of this run: the files the steps produced, the uploads and agent
     * outputs of runs from before artifacts (`output`, no `stepId`, listed once), and
     * the legacy screenshots of runs that stored them before screenshots became Files.
     * Those come after the other artifacts in the order of `files`; screenshots follow
     * in capture order.
     */
    artifacts: Array<Data.Artifact>;

    /**
     * Flow batch this execution ran an item of; null for every other run.
     */
    batchId: string | null;

    /**
     * Index of the batch item this execution ran; null when `batchId` is null.
     */
    batchItemIndex: number | null;

    createdBy: string | null;

    /**
     * OneDrive/Google Drive delivery lifecycle for this run's recording, file, and
     * screenshot uploads, ordered by startedAt. Empty when the flow has no delivery
     * configured.
     */
    deliveries: Array<Data.Delivery>;

    /**
     * Device this execution targets (the job's deviceId). Null for device-less
     * (event-only) runs.
     */
    deviceId: string | null;

    /**
     * When the execution was enqueued; fixed for the life of the execution. Null on
     * executions created before this field was recorded.
     */
    enqueuedAt: string | null;

    error: string | null;

    eventId: string | null;

    /**
     * @deprecated Deprecated: use artifacts. Files produced by files.upload steps,
     * plus files an agent.run step reported on its terminal response (agent-created
     * output or a workflow upload minted during the turn); derived server-side at read
     * time.
     */
    files: Array<Data.File>;

    finishedAt: string | null;

    flowId: string;

    flowName: string | null;

    /**
     * Client/verify invocation key this row belongs to. Set on live custom fires (one
     * row per device fan-out) and on verification runs; null for event/schedule live
     * rows.
     */
    invocationId: string | null;

    kind: 'live' | 'dry_run' | 'verification';

    /**
     * Live progress; null for runs started before this feature.
     */
    progress: Data.Progress | null;

    recordingDeviceId: string | null;

    /**
     * Device recording id for this execution, set once recording starts. Null when the
     * flow has recording disabled, no device is bound, or the recording failed to
     * start.
     */
    recordingId: string | null;

    /**
     * Durable recording segments ordered by step/loop coordinate and retry attempt.
     * Whole-flow recordings use -1 for every coordinate.
     */
    recordings: Array<Data.Recording>;

    repair: Data.Repair | null;

    /**
     * @deprecated Deprecated: use artifacts. Compatibility projection of legacy
     * screenshots and screenshot artifacts, ordered by seq. Use artifacts for File
     * metadata. Image bytes are never returned here — fetch a fresh signed URL via GET
     * /executions/{id}/screenshots/{screenshotId}.
     */
    screenshots: Array<Data.Screenshot>;

    /**
     * When the execution started running. Null while it waits and for an execution
     * that never started.
     */
    startedAt: string | null;

    status: 'pending' | 'running' | 'success' | 'failed' | 'cancelled' | 'skipped' | 'invalid' | null;

    /**
     * True once the execution can no longer change status (success, failed, cancelled,
     * skipped or invalid).
     */
    terminal: boolean;

    triggerId: string;

    triggerName: string | null;

    /**
     * Why a pending run has not started yet: the current phone state when the phone is
     * busy, otherwise the last reason the dispatcher observed (may lag up to one
     * dispatcher pass); null for every other execution. starting: a phone is being
     * prepared, a start is being given back, or the job is submitted. phone_busy: the
     * phone this execution needs is running another execution or held by another task.
     * previous_run_active: an earlier run of the same flow is still active.
     * phone_not_ready: the phone was last observed not ready and is retried shortly.
     * no_free_phone: every phone of the batch pool was last observed busy.
     * repair_in_progress: the flow was last observed being repaired. batch_paused: the
     * batch was last observed not admitting runs. queued: waiting its turn.
     */
    waitingReason:
      | 'starting'
      | 'phone_busy'
      | 'previous_run_active'
      | 'phone_not_ready'
      | 'no_free_phone'
      | 'repair_in_progress'
      | 'batch_paused'
      | 'queued'
      | null;

    /**
     * Opaque result blob ({ steps: [...] } or historical dry-run { actions: [...] }).
     * Steps and nested loop/action children carry `uses` (authored step name,
     * including hidden executable steps; null when unavailable). Admin execution list
     * responses do not carry `uses`. The retained `service` and `method` fields are
     * deprecated; use `uses`. Each step additionally carries a `verdict` field ({
     * outcome, summary, reason? } | null) when it is an agent.run step that opted into
     * a verdict — null otherwise. Steps of current executions also carry a `status`
     * string (e.g. success/failed/stopped); it is optional and absent on older
     * executions, so clients must not assume its presence. With `include=input` on the
     * detail request each step (loop children included) also carries `input`; see that
     * parameter. Function steps carry `marketplace`: true when the run belongs to a
     * function of another organisation.
     */
    result?: unknown;
  }

  export namespace Data {
    export interface Artifact {
      /**
       * The stored file as files-api describes it. Null when there is no files-api file
       * for this entry (an older entry without one, or a file files-api no longer
       * returns).
       */
      file: Artifact.File | null;

      /**
       * Null for a legacy screenshot that has no files-api File; use screenshotId.
       */
      fileId: string | null;

      /**
       * The producer's role for the file: `output`, `screenshot`, `recording` or `log`.
       * A kind added later is returned as it came.
       */
      kind: string;

      /**
       * Legacy screenshot id; image via GET
       * /executions/{executionId}/screenshots/{screenshotId}. Null for every files-api
       * artifact.
       */
      screenshotId: string | null;

      /**
       * The step that produced the file; null when that step has no stored row.
       */
      stepId: string | null;
    }

    export namespace Artifact {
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

    export interface Delivery {
      artifact: 'recording' | 'file' | 'screenshot';

      destination: 'mobilerun' | 'one_drive' | 'google_drive';

      errorCode: string | null;

      filename: string;

      finishedAt: string | null;

      folder: string | null;

      startedAt: string | null;

      status: 'waiting' | 'uploading' | 'succeeded' | 'failed' | 'unknown' | 'cancelled';

      stepIndex: number | null;

      webUrl: string | null;
    }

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

    /**
     * Live progress; null for runs started before this feature.
     */
    export interface Progress {
      currentIndex: number | null;

      steps: Array<Progress.Step>;

      total: number;
    }

    export namespace Progress {
      export interface Step {
        finishedAt: string | null;

        index: number;

        /**
         * @deprecated Deprecated: use uses.
         */
        method: string;

        name: string;

        /**
         * @deprecated Deprecated: use uses.
         */
        service: string;

        sessionId: string | null;

        startedAt: string | null;

        status: 'pending' | 'running' | 'success' | 'failed' | 'skipped' | 'cancelled';

        /**
         * Authored step name; null when this step has no name. Includes hidden executable
         * steps.
         */
        uses: string | null;

        /**
         * Zero-based retry attempt of the execution job during which this step last ran (0
         * = initial attempt). Not a per-step retry counter; may undercount after crash
         * recovery.
         */
        attempt?: number;
      }
    }

    export interface Recording {
      id: string;

      attempt: number;

      childIndex: number;

      flowActionId: string | null;

      iterationIndex: number;

      lastError: string | null;

      parentIndex: number;

      recordingDeviceId: string | null;

      recordingId: string | null;

      scope: 'flow' | 'step';

      startedAt: string | null;

      status: 'starting' | 'recording' | 'stopping' | 'stopped' | 'failed';

      stepIndex: number;

      stoppedAt: string | null;
    }

    export interface Repair {
      chatSessionId: string | null;

      episode: number;

      episodeId: string;

      status: 'pending' | 'running' | 'canary' | 'promoting' | 'repaired' | 'failed' | 'escalated';

      terminal: boolean;

      verdict: Repair.Verdict | null;
    }

    export namespace Repair {
      export interface Verdict {
        outcome: 'ok' | 'flaky' | 'broken';

        summary: string;

        reason?: string;
      }
    }

    export interface Screenshot {
      id: string;

      capturedAt: string | null;

      iterationIndex: number;

      mimeType: string;

      seq: number;

      source: 'task' | 'agent' | 'recording';

      stepIndex: number;

      stepName: string;
    }
  }
}

export interface RunListResponse {
  items: Array<RunListResponse.Item>;

  pagination: Shared.Pagination;
}

export namespace RunListResponse {
  export interface Item {
    id: string;

    /**
     * Agent the run's flow is assigned to now (the flow's `agentId`); null when the
     * flow has no agent or no longer exists.
     */
    agentId: string | null;

    /**
     * Flow batch this execution ran an item of; null for every other run.
     */
    batchId: string | null;

    /**
     * Index of the batch item this execution ran; null when `batchId` is null.
     */
    batchItemIndex: number | null;

    createdBy: string | null;

    /**
     * Device this execution targets (the job's deviceId). Null for device-less
     * (event-only) runs.
     */
    deviceId: string | null;

    /**
     * When the execution was enqueued; fixed for the life of the execution. Null on
     * executions created before this field was recorded.
     */
    enqueuedAt: string | null;

    error: string | null;

    eventId: string | null;

    finishedAt: string | null;

    /**
     * True when the run's flow is deleted, archived or no longer exists.
     */
    flowArchived: boolean;

    flowId: string;

    flowName: string | null;

    /**
     * Client/verify invocation key this row belongs to. Set on live custom fires (one
     * row per device fan-out) and on verification runs; null for event/schedule live
     * rows.
     */
    invocationId: string | null;

    kind: 'live' | 'dry_run' | 'verification';

    recordingDeviceId: string | null;

    /**
     * Device recording id for this execution, set once recording starts. Null when the
     * flow has recording disabled, no device is bound, or the recording failed to
     * start.
     */
    recordingId: string | null;

    /**
     * Durable recording segments ordered by step/loop coordinate and retry attempt.
     * Whole-flow recordings use -1 for every coordinate.
     */
    recordings: Array<Item.Recording>;

    /**
     * When the execution started running. Null while it waits and for an execution
     * that never started.
     */
    startedAt: string | null;

    status: 'pending' | 'running' | 'success' | 'failed' | 'cancelled' | 'skipped' | 'invalid' | null;

    /**
     * True once the execution can no longer change status (success, failed, cancelled,
     * skipped or invalid).
     */
    terminal: boolean;

    triggerId: string;

    triggerName: string | null;

    /**
     * Why a pending run has not started yet: the current phone state when the phone is
     * busy, otherwise the last reason the dispatcher observed (may lag up to one
     * dispatcher pass); null for every other execution. starting: a phone is being
     * prepared, a start is being given back, or the job is submitted. phone_busy: the
     * phone this execution needs is running another execution or held by another task.
     * previous_run_active: an earlier run of the same flow is still active.
     * phone_not_ready: the phone was last observed not ready and is retried shortly.
     * no_free_phone: every phone of the batch pool was last observed busy.
     * repair_in_progress: the flow was last observed being repaired. batch_paused: the
     * batch was last observed not admitting runs. queued: waiting its turn.
     */
    waitingReason:
      | 'starting'
      | 'phone_busy'
      | 'previous_run_active'
      | 'phone_not_ready'
      | 'no_free_phone'
      | 'repair_in_progress'
      | 'batch_paused'
      | 'queued'
      | null;

    /**
     * Opaque result blob ({ steps: [...] } or historical dry-run { actions: [...] }).
     * Steps and nested loop/action children carry `uses` (authored step name,
     * including hidden executable steps; null when unavailable). Admin execution list
     * responses do not carry `uses`. The retained `service` and `method` fields are
     * deprecated; use `uses`. Each step additionally carries a `verdict` field ({
     * outcome, summary, reason? } | null) when it is an agent.run step that opted into
     * a verdict — null otherwise. Steps of current executions also carry a `status`
     * string (e.g. success/failed/stopped); it is optional and absent on older
     * executions, so clients must not assume its presence. With `include=input` on the
     * detail request each step (loop children included) also carries `input`; see that
     * parameter. Function steps carry `marketplace`: true when the run belongs to a
     * function of another organisation.
     */
    result?: unknown;
  }

  export namespace Item {
    export interface Recording {
      id: string;

      attempt: number;

      childIndex: number;

      flowActionId: string | null;

      iterationIndex: number;

      lastError: string | null;

      parentIndex: number;

      recordingDeviceId: string | null;

      recordingId: string | null;

      scope: 'flow' | 'step';

      startedAt: string | null;

      status: 'starting' | 'recording' | 'stopping' | 'stopped' | 'failed';

      stepIndex: number;

      stoppedAt: string | null;
    }
  }
}

export interface RunAbortResponse {
  data: RunAbortResponse.Data;
}

export namespace RunAbortResponse {
  export interface Data {
    id: string;

    /**
     * Flow batch this execution ran an item of; null for every other run.
     */
    batchId: string | null;

    /**
     * Device this execution targets (the job's deviceId). Null for device-less
     * (event-only) runs.
     */
    deviceId: string | null;

    /**
     * When the execution was enqueued; fixed for the life of the execution. Null on
     * executions created before this field was recorded.
     */
    enqueuedAt: string | null;

    error: string | null;

    eventId: string | null;

    finishedAt: string | null;

    flowId: string;

    flowName: string | null;

    /**
     * Client/verify invocation key this row belongs to. Set on live custom fires (one
     * row per device fan-out) and on verification runs; null for event/schedule live
     * rows.
     */
    invocationId: string | null;

    kind: 'live' | 'dry_run' | 'verification';

    recordingDeviceId: string | null;

    /**
     * Device recording id for this execution, set once recording starts. Null when the
     * flow has recording disabled, no device is bound, or the recording failed to
     * start.
     */
    recordingId: string | null;

    /**
     * When the execution started running. Null while it waits and for an execution
     * that never started.
     */
    startedAt: string | null;

    status: 'pending' | 'running' | 'success' | 'failed' | 'cancelled' | 'skipped' | 'invalid' | null;

    /**
     * True once the execution can no longer change status (success, failed, cancelled,
     * skipped or invalid).
     */
    terminal: boolean;

    triggerId: string;

    triggerName: string | null;

    /**
     * Why a pending run has not started yet: the current phone state when the phone is
     * busy, otherwise the last reason the dispatcher observed (may lag up to one
     * dispatcher pass); null for every other execution. starting: a phone is being
     * prepared, a start is being given back, or the job is submitted. phone_busy: the
     * phone this execution needs is running another execution or held by another task.
     * previous_run_active: an earlier run of the same flow is still active.
     * phone_not_ready: the phone was last observed not ready and is retried shortly.
     * no_free_phone: every phone of the batch pool was last observed busy.
     * repair_in_progress: the flow was last observed being repaired. batch_paused: the
     * batch was last observed not admitting runs. queued: waiting its turn.
     */
    waitingReason:
      | 'starting'
      | 'phone_busy'
      | 'previous_run_active'
      | 'phone_not_ready'
      | 'no_free_phone'
      | 'repair_in_progress'
      | 'batch_paused'
      | 'queued'
      | null;

    /**
     * Opaque result blob ({ steps: [...] } or historical dry-run { actions: [...] }).
     * Steps and nested loop/action children carry `uses` (authored step name,
     * including hidden executable steps; null when unavailable). Admin execution list
     * responses do not carry `uses`. The retained `service` and `method` fields are
     * deprecated; use `uses`. Each step additionally carries a `verdict` field ({
     * outcome, summary, reason? } | null) when it is an agent.run step that opted into
     * a verdict — null otherwise. Steps of current executions also carry a `status`
     * string (e.g. success/failed/stopped); it is optional and absent on older
     * executions, so clients must not assume its presence. With `include=input` on the
     * detail request each step (loop children included) also carries `input`; see that
     * parameter. Function steps carry `marketplace`: true when the run belongs to a
     * function of another organisation.
     */
    result?: unknown;
  }
}

export interface RunMetricsResponse {
  data: RunMetricsResponse.Data;
}

export namespace RunMetricsResponse {
  export interface Data {
    avgDurationMs: number | null;

    byStatus: Data.ByStatus;

    lastExecutionAt: string | null;

    total: number;
  }

  export namespace Data {
    export interface ByStatus {
      cancelled: number;

      failed: number;

      invalid: number;

      pending: number;

      running: number;

      skipped: number;

      success: number;
    }
  }
}

export interface RunRetrieveParams {
  /**
   * Extra data to add to each step of `result.steps` (loop children included).
   * `input` adds a field `input` per step: what the step ran with, resolved after
   * templating and without values the platform adds (ids, session and idempotency
   * keys, script state). For sandbox steps, nested `input` is the effective input
   * when available, otherwise the submitted input. The value is the input object, a
   * marker `{ "notRecorded": "too_large" | "invalid" | "unavailable" }` (`too_large`
   * adds `bytes`) when it could not be stored or exceeds 64 KiB, or null for a step
   * without a recorded input, such as a run from before inputs were stored. Secrets
   * are redacted before storing, best effort and by key name only: a value is
   * replaced with `[REDACTED]` at any depth when its key, read as words
   * (`clientSecret`, `x-auth-token`), contains `password`, `passwd`, `passphrase`,
   * `secret`, `token`, `authorization`, `cookie`, `credential`, `signature`,
   * `api key`, `private key`, `client key` or `card number`, or is exactly `pwd`,
   * `otp`, `totp`, `pin`, `cvv` or `cvc`. `Bearer`, `Basic` and `Token`
   * authorization values in strings are masked too. Secrets inside other strings
   * (for example agent prompts) or under other key names are not detected. The
   * content of file uploads is never stored, only its size, encoding and type.
   * Without `include` the response has no `input` fields.
   */
  include?: 'input';
}

export interface RunListParams {
  /**
   * Only include executions of flows currently assigned to these agents.
   * Comma-separated, at most 100.
   */
  agentId?: Array<string>;

  /**
   * Only include executions of this flow batch.
   */
  batchId?: string;

  /**
   * Only include executions of these flows. Comma-separated, at most 100.
   */
  flowId?: Array<string>;

  from?: string | null;

  invocationId?: string;

  /**
   * Only include these execution kinds. Omit to include all kinds. Comma-separated,
   * at most 100.
   */
  kind?: Array<'live' | 'dry_run' | 'verification'>;

  orderBy?: 'startedAt' | 'finishedAt' | 'status';

  orderByDirection?: 'asc' | 'desc';

  /**
   * Page number, starting at 1. Not allowed with `perFlow`.
   */
  page?: number;

  /**
   * Items per page. Not allowed with `perFlow`.
   */
  pageSize?: number;

  /**
   * Return the newest `perFlow` executions of each flow in `flowId` (1 to 50) in one
   * read, flows in request order, newest first within a flow, without pagination.
   * Requires `flowId`; only `flowId`, `kind` and `status` may be combined with it. A
   * sparse `kind` or `status` filter may scan a flow's history.
   */
  perFlow?: number;

  search?: string;

  status?: 'pending' | 'running' | 'success' | 'failed' | 'cancelled' | 'skipped' | 'invalid';

  to?: string | null;

  triggerId?: string;
}

export interface RunMetricsParams {
  flowId?: string;

  from?: string | null;

  to?: string | null;

  triggerId?: string;
}

export interface RunScreenshotParams {
  executionId: string;
}

export declare namespace Runs {
  export {
    type RunRetrieveResponse as RunRetrieveResponse,
    type RunListResponse as RunListResponse,
    type RunAbortResponse as RunAbortResponse,
    type RunMetricsResponse as RunMetricsResponse,
    type RunRetrieveParams as RunRetrieveParams,
    type RunListParams as RunListParams,
    type RunMetricsParams as RunMetricsParams,
    type RunScreenshotParams as RunScreenshotParams,
  };
}
