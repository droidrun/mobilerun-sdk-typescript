// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as ApprovalsAPI from './approvals';
import { ApprovalDecideParams, ApprovalDecideResponse, Approvals } from './approvals';
import * as ScreenshotsAPI from './screenshots';
import {
  ScreenshotListResponse,
  ScreenshotRetrieveParams,
  ScreenshotRetrieveResponse,
  Screenshots,
} from './screenshots';
import * as UiStatesAPI from './ui-states';
import { UiStateListResponse, UiStateRetrieveParams, UiStateRetrieveResponse, UiStates } from './ui-states';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Tasks API
 */
export class Tasks extends APIResource {
  screenshots: ScreenshotsAPI.Screenshots = new ScreenshotsAPI.Screenshots(this._client);
  uiStates: UiStatesAPI.UiStates = new UiStatesAPI.UiStates(this._client);
  approvals: ApprovalsAPI.Approvals = new ApprovalsAPI.Approvals(this._client);

  /**
   * Get full details of a task by ID.
   */
  retrieve(taskID: string, options?: RequestOptions): APIPromise<TaskRetrieveResponse> {
    return this._client.get(path`/tasks/${taskID}`, options);
  }

  /**
   * List tasks with optional filtering, sorting, and pagination.
   */
  list(
    query: TaskListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<TaskListResponse> {
    return this._client.get('/tasks', { query, ...options });
  }

  /**
   * Attach to a running task and receive its events as an SSE stream.
   */
  attach(taskID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.get(path`/tasks/${taskID}/attach`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Get the status of a task.
   */
  getStatus(taskID: string, options?: RequestOptions): APIPromise<TaskGetStatusResponse> {
    return this._client.get(path`/tasks/${taskID}/status`, options);
  }

  /**
   * Get the trajectory of a task.
   */
  getTrajectory(taskID: string, options?: RequestOptions): APIPromise<TaskGetTrajectoryResponse> {
    return this._client.get(path`/tasks/${taskID}/trajectory`, options);
  }

  /**
   * Create and dispatch a new agent task. Returns the task ID and device stream
   * details.
   */
  run(body: TaskRunParams, options?: RequestOptions): APIPromise<TaskRunResponse> {
    return this._client.post('/tasks', { body, ...options });
  }

  /**
   * Create and dispatch a new agent task, returning an SSE stream of task events.
   * Cancels the task if the client disconnects.
   */
  runStreamed(body: TaskRunStreamedParams, options?: RequestOptions): APIPromise<unknown> {
    return this._client.post('/tasks/stream', { body, ...options });
  }

  /**
   * Send a message to a running agent task. The message ID is delivered via SSE
   * (UserMessageEvent with action=queued).
   */
  sendMessage(
    taskID: string,
    body: TaskSendMessageParams,
    options?: RequestOptions,
  ): APIPromise<TaskSendMessageResponse> {
    return this._client.post(path`/tasks/${taskID}/message`, { body, ...options });
  }

  /**
   * Task outcome counts per time bucket, success rate, duration percentiles and top
   * failure reasons for a window. Tasks are bucketed by creation time.
   */
  stats(query: TaskStatsParams, options?: RequestOptions): APIPromise<TaskStatsResponse> {
    return this._client.get('/tasks/stats', { query, ...options });
  }

  /**
   * Cancel a running task. Returns an error if the task is already in a terminal
   * state.
   */
  stop(taskID: string, options?: RequestOptions): APIPromise<TaskStopResponse> {
    return this._client.post(path`/tasks/${taskID}/cancel`, options);
  }
}

export interface TaskRetrieveResponse {
  /**
   * The task
   */
  task: TaskRetrieveResponse.Task;

  /**
   * The task's screenshot Files in files-api, in index order
   */
  artifacts?: Array<TaskRetrieveResponse.Artifact>;
}

export namespace TaskRetrieveResponse {
  /**
   * The task
   */
  export interface Task {
    id: string;

    deviceId: string;

    displayId: number;

    /**
     * The LLM model identifier to use for the task (e.g. 'gemini/gemini-2.5-flash')
     */
    llmModel: string;

    ownerId: string;

    status:
      'prepared' | 'queued' | 'created' | 'running' | 'cancelling' | 'completed' | 'failed' | 'cancelled';

    task: string;

    /**
     * True once the task has reached a final status.
     */
    terminal: boolean;

    tmpDevice: boolean;

    /**
     * @deprecated Deprecated: use ownerId (tenancy) / createdBy (actor).
     */
    userId: string;

    accessibility?: boolean;

    apps?: Array<string>;

    cancelRequestedAt?: string | null;

    claimedAt?: string | null;

    continueOnFailure?: boolean;

    createdAt?: string;

    createdBy?: string | null;

    credentials?: Array<Task.Credential>;

    creditsUsed?: number | null;

    dispatchedAt?: string | null;

    executionTimeout?: number;

    /**
     * Why a failed task failed, as a stable category. Known values: device_not_ready:
     * the device could not be acquired; device_lookup_failed: the device could not be
     * looked up; device_busy: another task held the device past the wait;
     * device_recording_unsupported: the device cannot record video as requested;
     * device_lease_lost: the device lease was lost during the run;
     * insufficient_credit: credit ran out during the run; execution_timeout: the task
     * exceeded its time limit; worker_lost: the worker died or could not settle the
     * task; agent_failed: the agent failed or ended without a result;
     * task_enqueue_failed: the task could not be queued; task_dispatch_failed: the
     * queued task could not be dispatched; credential_reference_invalid: a referenced
     * credential is missing or changed; credential_service_unavailable: credentials
     * could not be validated; payment_cards_unsupported_engine: the agent engine does
     * not support payment cards; card_approval_denied: the card approval was denied;
     * card_approval_expired: the card approval expired; card_approval_unavailable: the
     * card approval could not be requested. Null for tasks that did not fail, were
     * cancelled, or failed before this field existed. Open string: new values may be
     * added.
     */
    failureCode?: string | null;

    /**
     * The owning service's code for failureCode, passed through unchanged, for example
     * DEVICE_UNAVAILABLE, DEVICE_PARKING, DEVICE_BUSY or DEVICE_RECORDING_UNSUPPORTED
     * for the device codes. Null when there is none. Open string: new values may be
     * added.
     */
    failureReasonCode?: string | null;

    files?: Array<string>;

    finishedAt?: string | null;

    /**
     * Whether human-like input was requested.
     */
    humanize?: boolean;

    /**
     * True for a task started by an agent on the owner's behalf (see
     * TaskCreate.internal).
     */
    internal?: boolean;

    maxSteps?: number;

    message?: string | null;

    output?: { [key: string]: unknown } | null;

    outputSchema?: { [key: string]: unknown } | null;

    /**
     * A human approval the running task is waiting for.
     */
    pendingApproval?: Task.PendingApproval | null;

    reasoning?: boolean;

    recordingDeviceId?: string | null;

    /**
     * Record device video for the whole task and persist a retrievable reference
     */
    recordingEnabled?: boolean;

    recordingId?: string | null;

    /**
     * Where the task came from: 'api' for tasks created via POST /tasks, 'agent' for
     * tasks spawned by an agent step or created with internal=true. 'source'
     * classifies visibility only: tasks created with internal=true stay controllable
     * via this API, while tasks spawned by an agent step are readable (status,
     * trajectory, media) but not controllable.
     */
    source?: 'api' | 'agent';

    steps?: number | null;

    /**
     * @deprecated Deprecated: build the stream viewer from deviceId and a stream token
     * from POST /v1/identity/stream-keys (SDK: streamTokens.create).
     */
    streamUrl?: string | null;

    /**
     * LLM model used by sub-agent roles: executor, app_opener, structured_output
     */
    subagentModel?: string;

    succeeded?: boolean | null;

    /**
     * @deprecated Deprecated and ignored. Sampling behavior is controlled by the model
     * provider.
     */
    temperature?: number;

    updatedAt?: string;

    /**
     * Who may read the task: 'owner' for a normal task, 'agent' for a task started by
     * an agent on the owner's behalf (created with internal=true). Null for a task its
     * owner cannot read.
     */
    visibility?: 'owner' | 'agent' | null;

    vision?: boolean;

    vpnCountry?: 'US' | 'BR' | 'FR' | 'DE' | 'IN' | 'JP' | 'KR' | 'ZA' | null;
  }

  export namespace Task {
    export interface Credential {
      credentialNames: Array<string>;

      packageName: string;
    }

    /**
     * A human approval the running task is waiting for.
     */
    export interface PendingApproval {
      /**
       * Identifies the approval
       */
      approvalId: string;

      /**
       * Kind-specific, non-secret context (payment_card: label, secretGroup,
       * targetPackage, targetHost?)
       */
      details: { [key: string]: unknown };

      /**
       * Without an answer by this time the task fails
       */
      expiresAt: string;

      /**
       * What is being approved, e.g. payment_card; new kinds may be added
       */
      kind: string;

      /**
       * Device the task runs on, so a client can show it next to the approval
       */
      deviceId?: string | null;
    }
  }

  export interface Artifact {
    fileId: string;

    kind: 'screenshot';
  }
}

export interface TaskListResponse {
  /**
   * The paginated items
   */
  items: Array<TaskListResponse.Item>;

  /**
   * Pagination metadata
   */
  pagination: Shared.PaginationMeta;
}

export namespace TaskListResponse {
  /**
   * Task representation for list endpoints — omits the large trajectory field.
   */
  export interface Item {
    id: string;

    deviceId: string;

    displayId: number;

    /**
     * The LLM model identifier to use for the task (e.g. 'gemini/gemini-2.5-flash')
     */
    llmModel: string;

    ownerId: string;

    status:
      'prepared' | 'queued' | 'created' | 'running' | 'cancelling' | 'completed' | 'failed' | 'cancelled';

    task: string;

    /**
     * True once the task has reached a final status.
     */
    terminal: boolean;

    tmpDevice: boolean;

    /**
     * @deprecated Deprecated: use ownerId (tenancy) / createdBy (actor).
     */
    userId: string;

    accessibility?: boolean;

    apps?: Array<string>;

    cancelRequestedAt?: string | null;

    claimedAt?: string | null;

    continueOnFailure?: boolean;

    createdAt?: string;

    createdBy?: string | null;

    credentials?: Array<Item.Credential>;

    creditsUsed?: number | null;

    dispatchedAt?: string | null;

    executionTimeout?: number;

    /**
     * Why a failed task failed, as a stable category. Known values: device_not_ready:
     * the device could not be acquired; device_lookup_failed: the device could not be
     * looked up; device_busy: another task held the device past the wait;
     * device_recording_unsupported: the device cannot record video as requested;
     * device_lease_lost: the device lease was lost during the run;
     * insufficient_credit: credit ran out during the run; execution_timeout: the task
     * exceeded its time limit; worker_lost: the worker died or could not settle the
     * task; agent_failed: the agent failed or ended without a result;
     * task_enqueue_failed: the task could not be queued; task_dispatch_failed: the
     * queued task could not be dispatched; credential_reference_invalid: a referenced
     * credential is missing or changed; credential_service_unavailable: credentials
     * could not be validated; payment_cards_unsupported_engine: the agent engine does
     * not support payment cards; card_approval_denied: the card approval was denied;
     * card_approval_expired: the card approval expired; card_approval_unavailable: the
     * card approval could not be requested. Null for tasks that did not fail, were
     * cancelled, or failed before this field existed. Open string: new values may be
     * added.
     */
    failureCode?: string | null;

    /**
     * The owning service's code for failureCode, passed through unchanged, for example
     * DEVICE_UNAVAILABLE, DEVICE_PARKING, DEVICE_BUSY or DEVICE_RECORDING_UNSUPPORTED
     * for the device codes. Null when there is none. Open string: new values may be
     * added.
     */
    failureReasonCode?: string | null;

    files?: Array<string>;

    finishedAt?: string | null;

    /**
     * Whether human-like input was requested.
     */
    humanize?: boolean;

    /**
     * True for a task started by an agent on the owner's behalf (see
     * TaskCreate.internal).
     */
    internal?: boolean;

    maxSteps?: number;

    message?: string | null;

    output?: { [key: string]: unknown } | null;

    outputSchema?: { [key: string]: unknown } | null;

    /**
     * A human approval the running task is waiting for.
     */
    pendingApproval?: Item.PendingApproval | null;

    reasoning?: boolean;

    recordingDeviceId?: string | null;

    /**
     * Record device video for the whole task and persist a retrievable reference
     */
    recordingEnabled?: boolean;

    recordingId?: string | null;

    /**
     * Where the task came from: 'api' for tasks created via POST /tasks, 'agent' for
     * tasks spawned by an agent step or created with internal=true. 'source'
     * classifies visibility only: tasks created with internal=true stay controllable
     * via this API, while tasks spawned by an agent step are readable (status,
     * trajectory, media) but not controllable.
     */
    source?: 'api' | 'agent';

    steps?: number | null;

    /**
     * @deprecated Deprecated: build the stream viewer from deviceId and a stream token
     * from POST /v1/identity/stream-keys (SDK: streamTokens.create).
     */
    streamUrl?: string | null;

    /**
     * LLM model used by sub-agent roles: executor, app_opener, structured_output
     */
    subagentModel?: string;

    succeeded?: boolean | null;

    /**
     * @deprecated Deprecated and ignored. Sampling behavior is controlled by the model
     * provider.
     */
    temperature?: number;

    updatedAt?: string;

    /**
     * Who may read the task: 'owner' for a normal task, 'agent' for a task started by
     * an agent on the owner's behalf (created with internal=true). Null for a task its
     * owner cannot read.
     */
    visibility?: 'owner' | 'agent' | null;

    vision?: boolean;

    vpnCountry?: 'US' | 'BR' | 'FR' | 'DE' | 'IN' | 'JP' | 'KR' | 'ZA' | null;
  }

  export namespace Item {
    export interface Credential {
      credentialNames: Array<string>;

      packageName: string;
    }

    /**
     * A human approval the running task is waiting for.
     */
    export interface PendingApproval {
      /**
       * Identifies the approval
       */
      approvalId: string;

      /**
       * Kind-specific, non-secret context (payment_card: label, secretGroup,
       * targetPackage, targetHost?)
       */
      details: { [key: string]: unknown };

      /**
       * Without an answer by this time the task fails
       */
      expiresAt: string;

      /**
       * What is being approved, e.g. payment_card; new kinds may be added
       */
      kind: string;

      /**
       * Device the task runs on, so a client can show it next to the approval
       */
      deviceId?: string | null;
    }
  }
}

export interface TaskGetStatusResponse {
  /**
   * The status of the task
   */
  status: 'prepared' | 'queued' | 'created' | 'running' | 'cancelling' | 'completed' | 'failed' | 'cancelled';

  /**
   * True when the task has reached a final status and will not change again
   */
  terminal: boolean;

  /**
   * Execution metadata for abnormal terminal outcomes
   */
  execution?: TaskGetStatusResponse.Execution | null;

  /**
   * Why a failed task failed, as a stable category. Known values: device_not_ready:
   * the device could not be acquired; device_lookup_failed: the device could not be
   * looked up; device_busy: another task held the device past the wait;
   * device_recording_unsupported: the device cannot record video as requested;
   * device_lease_lost: the device lease was lost during the run;
   * insufficient_credit: credit ran out during the run; execution_timeout: the task
   * exceeded its time limit; worker_lost: the worker died or could not settle the
   * task; agent_failed: the agent failed or ended without a result;
   * task_enqueue_failed: the task could not be queued; task_dispatch_failed: the
   * queued task could not be dispatched; credential_reference_invalid: a referenced
   * credential is missing or changed; credential_service_unavailable: credentials
   * could not be validated; payment_cards_unsupported_engine: the agent engine does
   * not support payment cards; card_approval_denied: the card approval was denied;
   * card_approval_expired: the card approval expired; card_approval_unavailable: the
   * card approval could not be requested. Null for tasks that did not fail, were
   * cancelled, or failed before this field existed. Open string: new values may be
   * added.
   */
  failureCode?: string | null;

  /**
   * The owning service's code for failureCode, passed through unchanged, for example
   * DEVICE_UNAVAILABLE, DEVICE_PARKING, DEVICE_BUSY or DEVICE_RECORDING_UNSUPPORTED
   * for the device codes. Null when there is none. Open string: new values may be
   * added.
   */
  failureReasonCode?: string | null;

  /**
   * The last agent response (FastAgentResponseEvent or ManagerPlanEvent)
   */
  lastResponse?: { [key: string]: unknown } | null;

  /**
   * The agent's final answer or failure reason
   */
  message?: string | null;

  /**
   * Structured output if outputSchema was set
   */
  output?: { [key: string]: unknown } | null;

  /**
   * A human approval the running task is waiting for.
   */
  pendingApproval?: TaskGetStatusResponse.PendingApproval | null;

  /**
   * Device ID associated with recordingId
   */
  recordingDeviceId?: string | null;

  /**
   * ID of the task's whole-task video recording, if recordingEnabled was set
   */
  recordingId?: string | null;

  /**
   * Number of steps taken
   */
  steps?: number | null;

  /**
   * Whether the task succeeded
   */
  succeeded?: boolean | null;
}

export namespace TaskGetStatusResponse {
  /**
   * Execution metadata for abnormal terminal outcomes
   */
  export interface Execution {
    checkpoint: Execution.Checkpoint;

    terminationReason: 'execution_timeout' | 'worker_lost' | 'cancelled' | 'agent_failed';

    retrySafety?: 'unknown';
  }

  export namespace Execution {
    export interface Checkpoint {
      currentSubgoal?: string | null;

      plan?: string | null;

      progressSummary?: string | null;

      steps?: number;
    }
  }

  /**
   * A human approval the running task is waiting for.
   */
  export interface PendingApproval {
    /**
     * Identifies the approval
     */
    approvalId: string;

    /**
     * Kind-specific, non-secret context (payment_card: label, secretGroup,
     * targetPackage, targetHost?)
     */
    details: { [key: string]: unknown };

    /**
     * Without an answer by this time the task fails
     */
    expiresAt: string;

    /**
     * What is being approved, e.g. payment_card; new kinds may be added
     */
    kind: string;

    /**
     * Device the task runs on, so a client can show it next to the approval
     */
    deviceId?: string | null;
  }
}

export interface TaskGetTrajectoryResponse {
  /**
   * The trajectory of the task
   */
  trajectory: Array<
    | TaskGetTrajectoryResponse.TrajectoryQueuedEvent
    | TaskGetTrajectoryResponse.TrajectoryCreatedEvent
    | TaskGetTrajectoryResponse.TrajectoryExceptionEvent
    | TaskGetTrajectoryResponse.TrajectoryCancelEvent
    | TaskGetTrajectoryResponse.TrajectoryScreenshotEvent
    | TaskGetTrajectoryResponse.TrajectoryStartEvent
    | TaskGetTrajectoryResponse.TrajectoryFinalizeEvent
    | TaskGetTrajectoryResponse.TrajectoryStopEvent
    | TaskGetTrajectoryResponse.TrajectoryResultEvent
    | TaskGetTrajectoryResponse.TrajectoryManagerInputEvent
    | TaskGetTrajectoryResponse.TrajectoryManagerPlanEvent
    | TaskGetTrajectoryResponse.TrajectoryExecutorInputEvent
    | TaskGetTrajectoryResponse.TrajectoryExecutorResultEvent
    | TaskGetTrajectoryResponse.TrajectoryFastAgentInputEvent
    | TaskGetTrajectoryResponse.TrajectoryFastAgentResponseEvent
    | TaskGetTrajectoryResponse.TrajectoryFastAgentToolCallEvent
    | TaskGetTrajectoryResponse.TrajectoryFastAgentOutputEvent
    | TaskGetTrajectoryResponse.TrajectoryFastAgentEndEvent
    | TaskGetTrajectoryResponse.TrajectoryFastAgentExecuteEvent
    | TaskGetTrajectoryResponse.TrajectoryFastAgentResultEvent
    | TaskGetTrajectoryResponse.TrajectoryToolExecutionEvent
    | TaskGetTrajectoryResponse.TrajectoryRecordUiStateEvent
    | TaskGetTrajectoryResponse.TrajectoryManagerContextEvent
    | TaskGetTrajectoryResponse.TrajectoryManagerResponseEvent
    | TaskGetTrajectoryResponse.TrajectoryManagerPlanDetailsEvent
    | TaskGetTrajectoryResponse.TrajectoryExecutorContextEvent
    | TaskGetTrajectoryResponse.TrajectoryExecutorResponseEvent
    | TaskGetTrajectoryResponse.TrajectoryExecutorActionEvent
    | TaskGetTrajectoryResponse.TrajectoryExecutorActionResultEvent
    | TaskGetTrajectoryResponse.TrajectoryUserMessageEvent
    | TaskGetTrajectoryResponse.TrajectoryUnknownEvent
  >;
}

export namespace TaskGetTrajectoryResponse {
  export interface TrajectoryQueuedEvent {
    /**
     * Emitted to SSE clients when the task is waiting in the device queue.
     */
    data: TrajectoryQueuedEvent.Data;

    event: 'QueuedEvent';
  }

  export namespace TrajectoryQueuedEvent {
    /**
     * Emitted to SSE clients when the task is waiting in the device queue.
     */
    export interface Data {
      id: string;

      status?: string;
    }
  }

  export interface TrajectoryCreatedEvent {
    data: TrajectoryCreatedEvent.Data;

    event: 'CreatedEvent';
  }

  export namespace TrajectoryCreatedEvent {
    export interface Data {
      id: string;

      /**
       * @deprecated Deprecated: build the stream viewer from deviceId and a stream token
       * from POST /v1/identity/stream-keys (SDK: streamTokens.create).
       */
      streamUrl: string;
    }
  }

  export interface TrajectoryExceptionEvent {
    data: TrajectoryExceptionEvent.Data;

    event: 'ExceptionEvent';
  }

  export namespace TrajectoryExceptionEvent {
    export interface Data {
      exception: string;

      /**
       * Why a failed task failed, as a stable category. Known values: device_not_ready:
       * the device could not be acquired; device_lookup_failed: the device could not be
       * looked up; device_busy: another task held the device past the wait;
       * device_recording_unsupported: the device cannot record video as requested;
       * device_lease_lost: the device lease was lost during the run;
       * insufficient_credit: credit ran out during the run; execution_timeout: the task
       * exceeded its time limit; worker_lost: the worker died or could not settle the
       * task; agent_failed: the agent failed or ended without a result;
       * task_enqueue_failed: the task could not be queued; task_dispatch_failed: the
       * queued task could not be dispatched; credential_reference_invalid: a referenced
       * credential is missing or changed; credential_service_unavailable: credentials
       * could not be validated; payment_cards_unsupported_engine: the agent engine does
       * not support payment cards; card_approval_denied: the card approval was denied;
       * card_approval_expired: the card approval expired; card_approval_unavailable: the
       * card approval could not be requested. Null for tasks that did not fail, were
       * cancelled, or failed before this field existed. Open string: new values may be
       * added.
       */
      failureCode?: string | null;

      /**
       * The owning service's code for failureCode, passed through unchanged, for example
       * DEVICE_UNAVAILABLE, DEVICE_PARKING, DEVICE_BUSY or DEVICE_RECORDING_UNSUPPORTED
       * for the device codes. Null when there is none. Open string: new values may be
       * added.
       */
      failureReasonCode?: string | null;
    }
  }

  export interface TrajectoryCancelEvent {
    data: TrajectoryCancelEvent.Data;

    event: 'CancelEvent';
  }

  export namespace TrajectoryCancelEvent {
    export interface Data {
      reason: string;
    }
  }

  export interface TrajectoryScreenshotEvent {
    data: TrajectoryScreenshotEvent.Data;

    event: 'ScreenshotEvent';
  }

  export namespace TrajectoryScreenshotEvent {
    export interface Data {
      index: number;

      url: string;
    }
  }

  export interface TrajectoryStartEvent {
    data: unknown;

    event: 'StartEvent';
  }

  export interface TrajectoryFinalizeEvent {
    data: TrajectoryFinalizeEvent.Data;

    event: 'FinalizeEvent';
  }

  export namespace TrajectoryFinalizeEvent {
    export interface Data {
      reason: string;

      success: boolean;
    }
  }

  export interface TrajectoryStopEvent {
    data: unknown;

    event: 'StopEvent';
  }

  export interface TrajectoryResultEvent {
    /**
     * Final result event of a task.
     */
    data: TrajectoryResultEvent.Data;

    event: 'ResultEvent';
  }

  export namespace TrajectoryResultEvent {
    /**
     * Final result event of a task.
     */
    export interface Data {
      /**
       * Why a failed task failed, as a stable category. Known values: device_not_ready:
       * the device could not be acquired; device_lookup_failed: the device could not be
       * looked up; device_busy: another task held the device past the wait;
       * device_recording_unsupported: the device cannot record video as requested;
       * device_lease_lost: the device lease was lost during the run;
       * insufficient_credit: credit ran out during the run; execution_timeout: the task
       * exceeded its time limit; worker_lost: the worker died or could not settle the
       * task; agent_failed: the agent failed or ended without a result;
       * task_enqueue_failed: the task could not be queued; task_dispatch_failed: the
       * queued task could not be dispatched; credential_reference_invalid: a referenced
       * credential is missing or changed; credential_service_unavailable: credentials
       * could not be validated; payment_cards_unsupported_engine: the agent engine does
       * not support payment cards; card_approval_denied: the card approval was denied;
       * card_approval_expired: the card approval expired; card_approval_unavailable: the
       * card approval could not be requested. Null for tasks that did not fail, were
       * cancelled, or failed before this field existed. Open string: new values may be
       * added.
       */
      failureCode?: string | null;

      /**
       * The owning service's code for failureCode, passed through unchanged, for example
       * DEVICE_UNAVAILABLE, DEVICE_PARKING, DEVICE_BUSY or DEVICE_RECORDING_UNSUPPORTED
       * for the device codes. Null when there is none. Open string: new values may be
       * added.
       */
      failureReasonCode?: string | null;

      message?: string | null;

      steps?: number | null;

      structured_output?: { [key: string]: unknown } | null;

      success?: boolean | null;
    }
  }

  export interface TrajectoryManagerInputEvent {
    data: unknown;

    event: 'ManagerInputEvent';
  }

  export interface TrajectoryManagerPlanEvent {
    data: TrajectoryManagerPlanEvent.Data;

    event: 'ManagerPlanEvent';
  }

  export namespace TrajectoryManagerPlanEvent {
    export interface Data {
      current_subgoal: string;

      plan: string;

      thought: string;

      answer?: string;

      success?: boolean | null;
    }
  }

  export interface TrajectoryExecutorInputEvent {
    data: TrajectoryExecutorInputEvent.Data;

    event: 'ExecutorInputEvent';
  }

  export namespace TrajectoryExecutorInputEvent {
    export interface Data {
      current_subgoal: string;
    }
  }

  export interface TrajectoryExecutorResultEvent {
    data: TrajectoryExecutorResultEvent.Data;

    event: 'ExecutorResultEvent';
  }

  export namespace TrajectoryExecutorResultEvent {
    export interface Data {
      action: { [key: string]: unknown };

      error: string;

      outcome: boolean;

      summary: string;
    }
  }

  export interface TrajectoryFastAgentInputEvent {
    data: unknown;

    event: 'FastAgentInputEvent';
  }

  export interface TrajectoryFastAgentResponseEvent {
    data: TrajectoryFastAgentResponseEvent.Data;

    event: 'FastAgentResponseEvent';
  }

  export namespace TrajectoryFastAgentResponseEvent {
    export interface Data {
      thought: string;

      code?: string | null;

      /**
       * Classification of tool-call markup in an LLM response.
       */
      tool_call_status?: 'valid' | 'no_markup' | 'malformed';

      usage?: Data.Usage | null;
    }

    export namespace Data {
      export interface Usage {
        request_tokens: number;

        requests: number;

        response_tokens: number;

        total_tokens: number;
      }
    }
  }

  export interface TrajectoryFastAgentToolCallEvent {
    data: TrajectoryFastAgentToolCallEvent.Data;

    event: 'FastAgentToolCallEvent';
  }

  export namespace TrajectoryFastAgentToolCallEvent {
    export interface Data {
      tool_calls_repr: string;
    }
  }

  export interface TrajectoryFastAgentOutputEvent {
    data: TrajectoryFastAgentOutputEvent.Data;

    event: 'FastAgentOutputEvent';
  }

  export namespace TrajectoryFastAgentOutputEvent {
    export interface Data {
      output: string;
    }
  }

  export interface TrajectoryFastAgentEndEvent {
    data: TrajectoryFastAgentEndEvent.Data;

    event: 'FastAgentEndEvent';
  }

  export namespace TrajectoryFastAgentEndEvent {
    export interface Data {
      reason: string;

      success: boolean;

      tool_call_count?: number;
    }
  }

  export interface TrajectoryFastAgentExecuteEvent {
    data: TrajectoryFastAgentExecuteEvent.Data;

    event: 'FastAgentExecuteEvent';
  }

  export namespace TrajectoryFastAgentExecuteEvent {
    export interface Data {
      instruction: string;
    }
  }

  export interface TrajectoryFastAgentResultEvent {
    data: TrajectoryFastAgentResultEvent.Data;

    event: 'FastAgentResultEvent';
  }

  export namespace TrajectoryFastAgentResultEvent {
    export interface Data {
      instruction: string;

      reason: string;

      success: boolean;
    }
  }

  export interface TrajectoryToolExecutionEvent {
    data: TrajectoryToolExecutionEvent.Data;

    event: 'ToolExecutionEvent';
  }

  export namespace TrajectoryToolExecutionEvent {
    export interface Data {
      success: boolean;

      summary: string;

      tool_args: { [key: string]: unknown };

      tool_name: string;
    }
  }

  export interface TrajectoryRecordUiStateEvent {
    data: TrajectoryRecordUiStateEvent.Data;

    event: 'RecordUIStateEvent';
  }

  export namespace TrajectoryRecordUiStateEvent {
    export interface Data {
      index: number;

      url: string;
    }
  }

  export interface TrajectoryManagerContextEvent {
    data: unknown;

    event: 'ManagerContextEvent';
  }

  export interface TrajectoryManagerResponseEvent {
    data: TrajectoryManagerResponseEvent.Data;

    event: 'ManagerResponseEvent';
  }

  export namespace TrajectoryManagerResponseEvent {
    export interface Data {
      response: string;

      usage?: Data.Usage | null;
    }

    export namespace Data {
      export interface Usage {
        request_tokens: number;

        requests: number;

        response_tokens: number;

        total_tokens: number;
      }
    }
  }

  export interface TrajectoryManagerPlanDetailsEvent {
    data: TrajectoryManagerPlanDetailsEvent.Data;

    event: 'ManagerPlanDetailsEvent';
  }

  export namespace TrajectoryManagerPlanDetailsEvent {
    export interface Data {
      plan: string;

      subgoal: string;

      thought: string;

      answer?: string;

      full_response?: string;

      memory_update?: string;

      progress_summary?: string;

      success?: boolean | null;
    }
  }

  export interface TrajectoryExecutorContextEvent {
    data: TrajectoryExecutorContextEvent.Data;

    event: 'ExecutorContextEvent';
  }

  export namespace TrajectoryExecutorContextEvent {
    export interface Data {
      subgoal: string;
    }
  }

  export interface TrajectoryExecutorResponseEvent {
    data: TrajectoryExecutorResponseEvent.Data;

    event: 'ExecutorResponseEvent';
  }

  export namespace TrajectoryExecutorResponseEvent {
    export interface Data {
      response: string;

      usage?: Data.Usage | null;
    }

    export namespace Data {
      export interface Usage {
        request_tokens: number;

        requests: number;

        response_tokens: number;

        total_tokens: number;
      }
    }
  }

  export interface TrajectoryExecutorActionEvent {
    data: TrajectoryExecutorActionEvent.Data;

    event: 'ExecutorActionEvent';
  }

  export namespace TrajectoryExecutorActionEvent {
    export interface Data {
      action_json: string;

      description: string;

      thought: string;

      full_response?: string;
    }
  }

  export interface TrajectoryExecutorActionResultEvent {
    data: TrajectoryExecutorActionResultEvent.Data;

    event: 'ExecutorActionResultEvent';
  }

  export namespace TrajectoryExecutorActionResultEvent {
    export interface Data {
      action: { [key: string]: unknown };

      error: string;

      success: boolean;

      summary: string;

      full_response?: string;

      thought?: string;
    }
  }

  export interface TrajectoryUserMessageEvent {
    /**
     * Tracks the lifecycle of an external user message: queued → applied | dropped.
     */
    data: TrajectoryUserMessageEvent.Data;

    event: 'UserMessageEvent';
  }

  export namespace TrajectoryUserMessageEvent {
    /**
     * Tracks the lifecycle of an external user message: queued → applied | dropped.
     */
    export interface Data {
      action: string;

      message_ids: Array<string>;

      consumer?: string | null;

      reason?: string | null;

      step_number?: number | null;
    }
  }

  export interface TrajectoryUnknownEvent {
    event: string;

    data?: { [key: string]: unknown };
  }
}

export interface TaskRunResponse {
  /**
   * The ID of the task
   */
  id: string;

  /**
   * The status of the task (queued or created)
   */
  status: 'prepared' | 'queued' | 'created' | 'running' | 'cancelling' | 'completed' | 'failed' | 'cancelled';

  /**
   * @deprecated The URL of the stream (null when queued). Deprecated: build the
   * stream viewer from deviceId and a stream token from POST
   * /v1/identity/stream-keys (SDK: streamTokens.create).
   */
  streamUrl?: string | null;
}

export type TaskRunStreamedResponse = unknown;

export interface TaskSendMessageResponse {
  /**
   * Whether the message was queued for delivery
   */
  sent: boolean;
}

export interface TaskStatsResponse {
  bucket: 'hour' | 'day';

  /**
   * Every bucket in the window, zero-filled
   */
  buckets: Array<TaskStatsResponse.Bucket>;

  /**
   * finishedAt - claimedAt of finished tasks created in the window
   */
  durationSeconds: TaskStatsResponse.DurationSeconds;

  /**
   * Window start (UTC, inclusive)
   */
  from: string;

  /**
   * Window end (UTC, exclusive)
   */
  to: string;

  /**
   * Up to 5 most common failure messages
   */
  topFailures: Array<TaskStatsResponse.TopFailure>;

  totals: TaskStatsResponse.Totals;
}

export namespace TaskStatsResponse {
  export interface Bucket {
    cancelled: number;

    failed: number;

    /**
     * Tasks not finished yet (prepared, queued, created, running, cancelling)
     */
    running: number;

    /**
     * Bucket start (UTC, floored to the bucket size)
     */
    start: string;

    succeeded: number;
  }

  /**
   * finishedAt - claimedAt of finished tasks created in the window
   */
  export interface DurationSeconds {
    /**
     * Median seconds from claim to finish
     */
    p50?: number | null;

    /**
     * 95th percentile seconds from claim to finish
     */
    p95?: number | null;
  }

  export interface TopFailure {
    count: number;

    /**
     * Failure message: first line, trimmed, max 80 chars
     */
    message: string;
  }

  export interface Totals {
    cancelled: number;

    failed: number;

    /**
     * Tasks not finished yet (prepared, queued, created, running, cancelling)
     */
    running: number;

    succeeded: number;

    /**
     * succeeded / (succeeded + failed); null when nothing finished
     */
    successRate?: number | null;
  }
}

export interface TaskStopResponse {
  /**
   * Whether the task was cancelled
   */
  cancelled: boolean;
}

export interface TaskListParams {
  /**
   * Only tasks created by this user id.
   */
  createdBy?: string | null;

  /**
   * Only tasks that ran on this device.
   */
  deviceId?: string | null;

  /**
   * Only tasks created by the calling user.
   */
  mine?: boolean;

  orderBy?: 'id' | 'createdAt' | 'finishedAt' | 'status' | null;

  orderByDirection?: 'asc' | 'desc';

  page?: number;

  pageSize?: number;

  /**
   * Search in task description.
   */
  query?: string | null;

  /**
   * Only tasks created via the API ('api') or tasks spawned by an agent step or
   * created with internal=true ('agent').
   */
  source?: 'api' | 'agent' | null;

  status?:
    | 'prepared'
    | 'queued'
    | 'created'
    | 'running'
    | 'cancelling'
    | 'completed'
    | 'failed'
    | 'cancelled'
    | null;
}

export interface TaskRunParams {
  /**
   * The ID of the device to run the task on.
   */
  deviceId: string;

  task: string;

  accessibility?: boolean;

  apps?: Array<string>;

  continueOnFailure?: boolean;

  credentials?: Array<TaskRunParams.Credential>;

  /**
   * The display ID of the device to run the task on.
   */
  displayId?: number;

  /**
   * Maximum agent execution time in seconds (1–2700).
   */
  executionTimeout?: number;

  files?: Array<string>;

  /**
   * Request human-like input where supported by the device.
   */
  humanize?: boolean;

  /**
   * Mark a task started by an agent or worker on the user's behalf. It is listed as
   * source='agent' (excluded from source='api' lists) and its events carry
   * internal=true so user-facing notifications and webhooks skip it, except task
   * approval events, which always reach the owner. It is still billed, controllable
   * and retrievable by id.
   */
  internal?: boolean;

  /**
   * The LLM model identifier to use for the task (e.g.
   * 'mobilerun/mobile-agent-fast'). When omitted with reasoning=false, the fast-mode
   * default model is used.
   */
  llmModel?: string;

  maxSteps?: number;

  outputSchema?: { [key: string]: unknown } | null;

  reasoning?: boolean;

  /**
   * Record device video for the whole task and persist a retrievable reference
   */
  recordingEnabled?: boolean;

  /**
   * LLM model used by sub-agent roles: executor, app_opener, structured_output
   */
  subagentModel?: string;

  /**
   * Optional custom behavioral overlay applied on top of the agent's default system
   * prompts. Never echoed back in responses or errors.
   */
  systemPrompt?: string | null;

  /**
   * @deprecated Deprecated and ignored. Sampling behavior is controlled by the model
   * provider.
   */
  temperature?: number;

  vision?: boolean;

  vpnCountry?: 'US' | 'BR' | 'FR' | 'DE' | 'IN' | 'JP' | 'KR' | 'ZA' | null;
}

export namespace TaskRunParams {
  export interface Credential {
    credentialNames: Array<string>;

    packageName: string;
  }
}

export interface TaskRunStreamedParams {
  /**
   * The ID of the device to run the task on.
   */
  deviceId: string;

  task: string;

  accessibility?: boolean;

  apps?: Array<string>;

  continueOnFailure?: boolean;

  credentials?: Array<TaskRunStreamedParams.Credential>;

  /**
   * The display ID of the device to run the task on.
   */
  displayId?: number;

  /**
   * Maximum agent execution time in seconds (1–2700).
   */
  executionTimeout?: number;

  files?: Array<string>;

  /**
   * Request human-like input where supported by the device.
   */
  humanize?: boolean;

  /**
   * Mark a task started by an agent or worker on the user's behalf. It is listed as
   * source='agent' (excluded from source='api' lists) and its events carry
   * internal=true so user-facing notifications and webhooks skip it, except task
   * approval events, which always reach the owner. It is still billed, controllable
   * and retrievable by id.
   */
  internal?: boolean;

  /**
   * The LLM model identifier to use for the task (e.g.
   * 'mobilerun/mobile-agent-fast'). When omitted with reasoning=false, the fast-mode
   * default model is used.
   */
  llmModel?: string;

  maxSteps?: number;

  outputSchema?: { [key: string]: unknown } | null;

  reasoning?: boolean;

  /**
   * Record device video for the whole task and persist a retrievable reference
   */
  recordingEnabled?: boolean;

  /**
   * LLM model used by sub-agent roles: executor, app_opener, structured_output
   */
  subagentModel?: string;

  /**
   * Optional custom behavioral overlay applied on top of the agent's default system
   * prompts. Never echoed back in responses or errors.
   */
  systemPrompt?: string | null;

  /**
   * @deprecated Deprecated and ignored. Sampling behavior is controlled by the model
   * provider.
   */
  temperature?: number;

  vision?: boolean;

  vpnCountry?: 'US' | 'BR' | 'FR' | 'DE' | 'IN' | 'JP' | 'KR' | 'ZA' | null;
}

export namespace TaskRunStreamedParams {
  export interface Credential {
    credentialNames: Array<string>;

    packageName: string;
  }
}

export interface TaskSendMessageParams {
  /**
   * Message to send to the running agent
   */
  message: string;
}

export interface TaskStatsParams {
  /**
   * Window start, ISO 8601 UTC (inclusive).
   */
  from: string;

  /**
   * Window end, ISO 8601 UTC (exclusive). At most 90 days after `from`.
   */
  to: string;

  /**
   * Bucket size. `hour` only for windows of at most 7 days.
   */
  bucket?: 'hour' | 'day';

  /**
   * Only tasks created via the API ('api') or tasks spawned by an agent step or
   * created with internal=true ('agent').
   */
  source?: 'api' | 'agent' | null;
}

Tasks.Screenshots = Screenshots;
Tasks.UiStates = UiStates;
Tasks.Approvals = Approvals;

export declare namespace Tasks {
  export {
    type TaskRetrieveResponse as TaskRetrieveResponse,
    type TaskListResponse as TaskListResponse,
    type TaskGetStatusResponse as TaskGetStatusResponse,
    type TaskGetTrajectoryResponse as TaskGetTrajectoryResponse,
    type TaskRunResponse as TaskRunResponse,
    type TaskRunStreamedResponse as TaskRunStreamedResponse,
    type TaskSendMessageResponse as TaskSendMessageResponse,
    type TaskStatsResponse as TaskStatsResponse,
    type TaskStopResponse as TaskStopResponse,
    type TaskListParams as TaskListParams,
    type TaskRunParams as TaskRunParams,
    type TaskRunStreamedParams as TaskRunStreamedParams,
    type TaskSendMessageParams as TaskSendMessageParams,
    type TaskStatsParams as TaskStatsParams,
  };

  export {
    Screenshots as Screenshots,
    type ScreenshotRetrieveResponse as ScreenshotRetrieveResponse,
    type ScreenshotListResponse as ScreenshotListResponse,
    type ScreenshotRetrieveParams as ScreenshotRetrieveParams,
  };

  export {
    UiStates as UiStates,
    type UiStateRetrieveResponse as UiStateRetrieveResponse,
    type UiStateListResponse as UiStateListResponse,
    type UiStateRetrieveParams as UiStateRetrieveParams,
  };

  export {
    Approvals as Approvals,
    type ApprovalDecideResponse as ApprovalDecideResponse,
    type ApprovalDecideParams as ApprovalDecideParams,
  };
}
