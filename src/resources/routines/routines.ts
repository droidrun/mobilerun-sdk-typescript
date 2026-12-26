// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as ActionsAPI from './actions';
import {
  ActionCreateParams,
  ActionCreateResponse,
  ActionDeleteParams,
  ActionDeleteResponse,
  ActionListResponse,
  ActionReplaceParams,
  ActionReplaceResponse,
  Actions,
} from './actions';
import * as BatchesAPI from './batches';
import {
  Batch,
  BatchCancelParams,
  BatchCancelResponse,
  BatchCondition,
  BatchCounts,
  BatchCreateParams,
  BatchCreateResponse,
  BatchItem,
  BatchItemResult,
  BatchItemWithResult,
  BatchListItemsParams,
  BatchListItemsResponse,
  BatchListParams,
  BatchListResponse,
  BatchResultsParams,
  BatchRetrieveParams,
  BatchRetrieveResponse,
  BatchUpdateParams,
  BatchUpdateResponse,
  Batches,
} from './batches';
import * as DeliveryAPI from './delivery';
import {
  Delivery as DeliveryAPIDelivery,
  DeliveryOptionsResponse,
  DeliveryRetrieveResponse,
  DeliveryUpdateParams,
  DeliveryUpdateResponse,
} from './delivery';
import * as DocumentAPI from './document';
import {
  Document,
  DocumentCreateParams,
  DocumentCreateResponse,
  DocumentReplaceParams,
  DocumentReplaceResponse,
  DocumentRetrieveResponse,
  DocumentSchemaParams,
  DocumentSchemaResponse,
  DocumentValidateParams,
  DocumentValidateResponse,
} from './document';
import * as RepairsAPI from './repairs';
import { RepairListResponse, RepairRetrieveParams, RepairRetrieveResponse, Repairs } from './repairs';
import * as RunsAPI from './runs';
import {
  RunAbortResponse,
  RunListParams,
  RunListResponse,
  RunMetricsParams,
  RunMetricsResponse,
  RunRetrieveParams,
  RunRetrieveResponse,
  Runs,
} from './runs';
import * as ScheduledRunsAPI from './scheduled-runs';
import {
  ScheduledRunCancelParams,
  ScheduledRunCancelResponse,
  ScheduledRunCreateParams,
  ScheduledRunCreateResponse,
  ScheduledRunListParams,
  ScheduledRunListResponse,
  ScheduledRuns,
} from './scheduled-runs';
import * as StateAPI from './state';
import {
  State,
  StateDeleteParams,
  StateDeleteResponse,
  StateListResponse,
  StateListVersionsParams,
  StateListVersionsResponse,
} from './state';
import * as BatchSchedulesAPI from './batch-schedules/batch-schedules';
import {
  BatchSchedule,
  BatchScheduleCreateParams,
  BatchScheduleCreateResponse,
  BatchScheduleCronRule,
  BatchScheduleDeleteParams,
  BatchScheduleListParams,
  BatchScheduleListResponse,
  BatchScheduleOccurrence,
  BatchScheduleOnceRule,
  BatchScheduleRecurringRule,
  BatchScheduleRetrieveParams,
  BatchScheduleRetrieveResponse,
  BatchScheduleSummary,
  BatchScheduleUpdateParams,
  BatchScheduleUpdateResponse,
  BatchSchedules,
} from './batch-schedules/batch-schedules';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Routines extends APIResource {
  runs: RunsAPI.Runs = new RunsAPI.Runs(this._client);
  batches: BatchesAPI.Batches = new BatchesAPI.Batches(this._client);
  batchSchedules: BatchSchedulesAPI.BatchSchedules = new BatchSchedulesAPI.BatchSchedules(this._client);
  scheduledRuns: ScheduledRunsAPI.ScheduledRuns = new ScheduledRunsAPI.ScheduledRuns(this._client);
  state: StateAPI.State = new StateAPI.State(this._client);
  actions: ActionsAPI.Actions = new ActionsAPI.Actions(this._client);
  delivery: DeliveryAPI.Delivery = new DeliveryAPI.Delivery(this._client);
  repairs: RepairsAPI.Repairs = new RepairsAPI.Repairs(this._client);
  document: DocumentAPI.Document = new DocumentAPI.Document(this._client);

  /**
   * Create a flow that binds a trigger to an ordered list of actions. Send either
   * `triggerId` (an existing trigger) or `trigger` (a new trigger created with the
   * flow in one transaction; if the create fails no trigger is left behind). The
   * list may be empty or omitted: a routine without steps is stored disabled and
   * cannot be enabled, run or verified until it has a step. Enabling it returns 400
   * with "Add a step before enabling this routine". Optional settings include target
   * `deviceIds`, a cooldown (`cooldownSeconds`/`cooldownScope`), and webhook
   * notifications on success or failure.
   *
   * Supports an optional `Idempotency-Key` header (1-255 printable ASCII
   * characters). Replays with the same key and an identical body return the original
   * 201; a changed body under the same key returns 422 `idempotency_key_reused`.
   */
  create(body: RoutineCreateParams, options?: RequestOptions): APIPromise<RoutineCreateResponse> {
    return this._client.post('/routines', { body, ...options });
  }

  /**
   * Fetch a single flow by its ID, including its trigger binding, configuration, and
   * current status. Returns 404 if no flow matches.
   */
  retrieve(flowID: string, options?: RequestOptions): APIPromise<RoutineRetrieveResponse> {
    return this._client.get(path`/routines/${flowID}`, options);
  }

  /**
   * Partially update a flow's settings — name, trigger binding, enabled state,
   * target devices, cooldown, or notifications; all fields are optional. `trigger`
   * (same rules as PATCH /triggers/{triggerId}) and `actions` (same rules as PUT
   * /flows/{flowId}/actions) save the whole routine in one request: everything is
   * applied in one transaction, so a rejected part leaves the flow, trigger and
   * steps unchanged. A trigger shared with another routine is copied for this
   * routine before it is edited; the response `triggerId` is then the new trigger.
   * `trigger` and `triggerId` are mutually exclusive. The owner can enable a routine
   * directly with `enabled: true` or `lifecycleStatus: "enabled"`, without
   * verification; at least one step is required. For the verified path used by agent
   * deploys, use POST /flows/{flowId}/verify then POST /flows/{flowId}/activate
   * instead. Returns 404 if the flow does not exist.
   */
  update(
    flowID: string,
    body: RoutineUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RoutineUpdateResponse> {
    return this._client.patch(path`/routines/${flowID}`, { body, ...options });
  }

  /**
   * Return a paginated list of flows. Supports filtering by `agentId` (UUID or
   * `unassigned`; omit for all buckets), `triggerId`, `enabled`, one or more health
   * `status` values (healthy, failing, blocked), `mine` (flows created by the
   * calling actor), `createdBy` (flows created by a given actor id — mutually
   * exclusive with `mine`), plus free-text `search` and ordering.
   */
  list(
    query: RoutineListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RoutineListResponse> {
    return this._client.get('/routines', { query, ...options });
  }

  /**
   * Terminally archive a flow by its ID. Archived flows cannot be restored and are
   * hidden from customer reads. Repeating the request is idempotent for the owner.
   * Files saved by its runs are deleted with it.
   */
  delete(flowID: string, options?: RequestOptions): APIPromise<RoutineDeleteResponse> {
    return this._client.delete(path`/routines/${flowID}`, options);
  }

  /**
   * The verified activation path used by agent deploys: first run POST
   * /flows/{flowId}/verify, then activate the disabled flow only when the supplied
   * verification execution succeeded and the flow graph has not changed since
   * verification. A fresh successful verification also clears an existing block
   * atomically with activation after all bound devices pass the same existence check
   * as unblock. An unavailable device returns 400 still_broken and preserves the
   * block. A block or graph edit after verification began makes it stale. Repeating
   * activation is idempotent for an already-enabled healthy flow. Alternatively, the
   * owner can enable a routine with at least one step directly through PATCH
   * /flows/{flowId} using `enabled: true` or `lifecycleStatus: "enabled"`, without
   * verification.
   */
  activate(
    flowID: string,
    body: RoutineActivateParams,
    options?: RequestOptions,
  ): APIPromise<RoutineActivateResponse> {
    return this._client.post(path`/routines/${flowID}/activate`, { body, ...options });
  }

  /**
   * Returns the environment routine limit and remaining capacity for this owner and
   * agent bucket, counting enabled and disabled non-deleted flows. Omit agentId (or
   * use unassigned) for the unassigned bucket. This is advisory; create and clone
   * enforce admission under a bucket lock.
   */
  capacity(
    query: RoutineCapacityParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RoutineCapacityResponse> {
    return this._client.get('/routines/capacity', { query, ...options });
  }

  /**
   * Create a copy of an existing flow, including its actions and settings. The copy
   * gets its own copy of the trigger (same activation, schedule, timezone, event
   * type, conditions, payload schema and payload) with a new trigger id, so editing
   * one flow's trigger never changes the other. The optional body can override the
   * new flow's `name` and target `deviceIds`. Returns 404 if the source flow does
   * not exist.
   *
   * Supports an optional `Idempotency-Key` header (1-255 printable ASCII
   * characters). Replays with the same key and an identical body return the original
   * 201; a changed body under the same key returns 422 `idempotency_key_reused`.
   */
  clone(
    flowID: string,
    body: RoutineCloneParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RoutineCloneResponse> {
    return this._client.post(path`/routines/${flowID}/clone`, { body, ...options });
  }

  /**
   * Simulate this flow firing without storing events, enqueuing jobs, or consuming
   * cooldown/rate-limit slots.
   *
   * Checks referenced Serverless Functions for owner access and version usability. A
   * missing or not-ready function makes validation invalid and the manual test not
   * ready. A transient function-check dependency failure returns 503
   * service_unavailable.
   *
   * Works for every trigger activation type:
   *
   * - `event`: validates the payload against the event catalog schema and evaluates
   *   the trigger conditions.
   * - `custom`: validates the payload against the custom payload schema (conditions
   *   do not apply).
   * - `schedule`: overlays request payload fields onto stored trigger inputs,
   *   validates the result and its step references, and reports the next fire time.
   *
   * The response reports `wouldFire` — whether the flow would actually run right now
   * — alongside the gates that decide it (enabled, device attached, blocked,
   * cooldown). `rateLimited` is informational and is not folded into `wouldFire`.
   */
  dryRun(
    flowID: string,
    body: RoutineDryRunParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RoutineDryRunResponse> {
    return this._client.post(path`/routines/${flowID}/dry-run`, { body, ...options });
  }

  /**
   * Immediately enqueue one live execution on every device bound to the flow,
   * regardless of whether its trigger is event-based, custom, or scheduled. A
   * routine without steps is refused with 409 `flow_has_no_steps`.
   *
   * Supports an optional `Idempotency-Key` header (1-255 printable ASCII
   * characters). The run identity is derived from the key, so a retry never starts a
   * second run. Replays with the same key and an identical body return the original
   * status and the original `executionIds`; a changed body under the same key
   * returns 422 `idempotency_key_reused`.
   */
  run(
    flowID: string,
    body: RoutineRunParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RoutineRunResponse> {
    return this._client.post(path`/routines/${flowID}/run`, { body, ...options });
  }

  /**
   * Get routine template context
   */
  templateContext(
    query: RoutineTemplateContextParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RoutineTemplateContextResponse> {
    return this._client.get('/routines/template-context', { query, ...options });
  }

  /**
   * Clear a flow's blocked status after fixing the underlying issue. Idempotent: a
   * non-blocked flow is returned unchanged, preserving failure evidence and
   * timestamps without function or device preflight.
   */
  unblock(flowID: string, options?: RequestOptions): APIPromise<RoutineUnblockResponse> {
    return this._client.post(path`/routines/${flowID}/unblock`, options);
  }

  /**
   * Validate a routine
   */
  validate(body: RoutineValidateParams, options?: RequestOptions): APIPromise<RoutineValidateResponse> {
    return this._client.post('/routines/validate', { body, ...options });
  }

  /**
   * Run a bound, deduplicated **verification** of this flow on exactly one device as
   * a real run.
   *
   * Unlike a normal trigger firing, verification:
   *
   * - runs a flow that is `enabled` OR `disabled` (an archived flow returns 404);
   * - refuses routines without steps with 409 `flow_has_no_steps`;
   * - targets one device (`deviceId`, or the single bound device);
   * - is idempotent per `invocationId`: a repeat returns the existing run
   *   (`deduplicated: true`, HTTP 200) instead of enqueuing another (HTTP 202);
   * - never mutates flow health, `lastTriggeredAt`, or the repair loop.
   *
   * Per-activation payload gate:
   *
   * - `custom`: validates the payload against the custom payload schema (422 on
   *   failure).
   * - `event`: validates the payload against the event catalog schema and evaluates
   *   the trigger conditions; a failing gate returns 409 `conditions_not_met` with
   *   the dry-run report.
   * - `schedule`: overlays request payload fields onto stored trigger inputs as
   *   event.payload for this run only.
   */
  verify(
    flowID: string,
    body: RoutineVerifyParams,
    options?: RequestOptions,
  ): APIPromise<RoutineVerifyResponse> {
    return this._client.post(path`/routines/${flowID}/verify`, { body, ...options });
  }
}

export interface RoutineCreateResponse {
  data: RoutineCreateResponse.Data;
}

export namespace RoutineCreateResponse {
  export interface Data {
    id: string;

    agentId: string | null;

    archivedAt: string | null;

    blockedAt: string | null;

    /**
     * Why the routine is blocked: phones (every phone is unavailable; it unblocks when
     * one returns), failures (repeated script failures) or config (invalid
     * configuration). Null when not blocked, and for blocks that predate this field.
     */
    blockSource: 'phones' | 'failures' | 'config' | null;

    consecutiveFailures: number;

    cooldownScope: 'flow' | 'device';

    cooldownSeconds: number | null;

    createdAt: string | null;

    createdBy: string | null;

    delivery: Data.Delivery | null;

    description: string | null;

    /**
     * The phones of this routine that cannot run it right now, one entry each; empty
     * when every phone is fine. Runs skip these phones and the routine blocks only
     * when none of its phones is left. A phone returns by itself once it is fine
     * again. Empty while health monitoring is off.
     */
    deviceHealth: Array<Data.DeviceHealth>;

    deviceIds: Array<string>;

    /**
     * Compatibility projection of lifecycleStatus; true only when lifecycleStatus is
     * enabled.
     */
    enabled: boolean;

    healthMonitoringEnabled: boolean;

    lastFailureAt: string | null;

    /**
     * Curated flow failure class. device_unavailable blocks immediately for a
     * terminated device or a device confirmed gone; event deviceState="gone" is
     * triggers-defined for a deleted/not-found device.
     */
    lastFailureCode:
      | 'device_not_found'
      | 'device_unavailable'
      | 'permission_denied'
      | 'client_error'
      | 'transient'
      | 'logic'
      | 'invalid_config'
      | null;

    lastTriggeredAt: string | null;

    lifecycleStatus: 'enabled' | 'disabled' | 'archived';

    name: string;

    notifyOnFailure: boolean;

    notifyOnSuccess: boolean;

    notifyWebhookId: string | null;

    ownerId: string;

    /**
     * Defaults to final.
     */
    ownerWake: 'final' | 'off';

    /**
     * @deprecated Deprecated: use recordingPolicy.mode ("flow" =
     * recordingEnabled=true, "off" = recordingEnabled=false).
     */
    recordingEnabled: boolean;

    recordingPolicy: Data.RecordingPolicy;

    /**
     * Effective routine result delivery: the stored setting, else message for a chat
     * sink, else none.
     */
    resultDelivery: 'none' | 'message' | 'wake';

    saveSandboxLogs: boolean;

    selfHealingEnabled: boolean;

    selfHealingMaxAttempts: number;

    status: 'healthy' | 'failing' | 'blocked';

    /**
     * Always 3: steps are addressed as {{steps.KEY...}}; trigger.payload is not
     * available.
     */
    templateResolutionVersion: number;

    triggerId: string;

    updatedAt: string | null;

    /**
     * @deprecated Deprecated: use ownerId (tenancy) / createdBy (actor).
     */
    userId: string;
  }

  export namespace Data {
    export interface Delivery {
      destination: 'mobilerun' | 'one_drive' | 'google_drive';

      /**
       * Absolute destination folder. For destination mobilerun, a folder turns on saving
       * a copy of the run's recording, screenshots and files.upload outputs in Mobilerun
       * storage under that folder (counts against storage). May contain {{meta.<name>}}
       * (for example {{meta.shortDate}} = YYMMDD, {{meta.fileTime}} = HH-mm, in the
       * trigger timezone) and {{event.payload.<field>}} placeholders, resolved once per
       * run so every artifact of that run lands in the same folder. Each substituted
       * value must be a single safe folder name (no "/", "\", "..", control characters);
       * otherwise delivery fails with invalid_delivery_folder. For OneDrive and Google
       * Drive, screenshots are delivered directly into the resolved folder with a
       * placeholder folder, and into a per-run "<flow>-<timestamp>-<id>-screenshots"
       * subfolder with a static folder. Mobilerun copies always go directly into the
       * folder.
       */
      folder?: string;

      recording?: Delivery.Recording;

      screenshots?: unknown;
    }

    export namespace Delivery {
      export interface Recording {
        filename: string;
      }
    }

    export interface DeviceHealth {
      deviceId: string;

      /**
       * device_not_found: the phone no longer exists; permission_denied: it no longer
       * belongs to the owner; device_terminated: it was terminated.
       */
      reason: 'device_not_found' | 'permission_denied' | 'device_terminated';

      /**
       * Start of the current unavailable episode; repeated failures keep it.
       */
      since: string | null;

      status: 'unavailable';
    }

    export interface RecordingPolicy {
      mode: 'off' | 'flow' | 'selected_steps';
    }
  }
}

export interface RoutineRetrieveResponse {
  data: RoutineRetrieveResponse.Data;
}

export namespace RoutineRetrieveResponse {
  export interface Data {
    id: string;

    agentId: string | null;

    archivedAt: string | null;

    blockedAt: string | null;

    /**
     * Why the routine is blocked: phones (every phone is unavailable; it unblocks when
     * one returns), failures (repeated script failures) or config (invalid
     * configuration). Null when not blocked, and for blocks that predate this field.
     */
    blockSource: 'phones' | 'failures' | 'config' | null;

    capabilities: Data.Capabilities;

    consecutiveFailures: number;

    cooldownScope: 'flow' | 'device';

    cooldownSeconds: number | null;

    createdAt: string | null;

    createdBy: string | null;

    delivery: Data.Delivery | null;

    description: string | null;

    /**
     * The phones of this routine that cannot run it right now, one entry each; empty
     * when every phone is fine. Runs skip these phones and the routine blocks only
     * when none of its phones is left. A phone returns by itself once it is fine
     * again. Empty while health monitoring is off.
     */
    deviceHealth: Array<Data.DeviceHealth>;

    deviceIds: Array<string>;

    /**
     * Compatibility projection of lifecycleStatus; true only when lifecycleStatus is
     * enabled.
     */
    enabled: boolean;

    health: Data.Health;

    healthMonitoringEnabled: boolean;

    lastFailureAt: string | null;

    /**
     * Curated flow failure class. device_unavailable blocks immediately for a
     * terminated device or a device confirmed gone; event deviceState="gone" is
     * triggers-defined for a deleted/not-found device.
     */
    lastFailureCode:
      | 'device_not_found'
      | 'device_unavailable'
      | 'permission_denied'
      | 'client_error'
      | 'transient'
      | 'logic'
      | 'invalid_config'
      | null;

    lastTriggeredAt: string | null;

    lifecycleStatus: 'enabled' | 'disabled' | 'archived';

    name: string;

    notifyOnFailure: boolean;

    notifyOnSuccess: boolean;

    notifyWebhookId: string | null;

    ownerId: string;

    /**
     * Defaults to final.
     */
    ownerWake: 'final' | 'off';

    /**
     * @deprecated Deprecated: use recordingPolicy.mode ("flow" =
     * recordingEnabled=true, "off" = recordingEnabled=false).
     */
    recordingEnabled: boolean;

    recordingPolicy: Data.RecordingPolicy;

    /**
     * Effective routine result delivery: the stored setting, else message for a chat
     * sink, else none.
     */
    resultDelivery: 'none' | 'message' | 'wake';

    saveSandboxLogs: boolean;

    selfHealingEnabled: boolean;

    selfHealingMaxAttempts: number;

    status: 'healthy' | 'failing' | 'blocked';

    /**
     * Always 3: steps are addressed as {{steps.KEY...}}; trigger.payload is not
     * available.
     */
    templateResolutionVersion: number;

    triggerId: string;

    updatedAt: string | null;

    /**
     * @deprecated Deprecated: use ownerId (tenancy) / createdBy (actor).
     */
    userId: string;
  }

  export namespace Data {
    export interface Capabilities {
      run: Capabilities.Run;

      schedule: Capabilities.Schedule;
    }

    export namespace Capabilities {
      export interface Run {
        /**
         * Reasons Run now would not start a run, in the order the operation checks them;
         * empty when ready.
         */
        blockers: Array<Run.Blocker>;

        ready: boolean;
      }

      export namespace Run {
        export interface Blocker {
          code:
            'flow_blocked' | 'flow_has_no_steps' | 'flow_disabled' | 'device_required' | 'device_unavailable';
        }
      }

      export interface Schedule {
        /**
         * Reasons scheduling a run is refused; empty when ready. A disabled routine can
         * still be scheduled.
         */
        blockers: Array<Schedule.Blocker>;

        ready: boolean;
      }

      export namespace Schedule {
        export interface Blocker {
          code: 'flow_blocked' | 'flow_has_no_steps' | 'scheduled_run_limit_reached';
        }
      }
    }

    export interface Delivery {
      destination: 'mobilerun' | 'one_drive' | 'google_drive';

      /**
       * Absolute destination folder. For destination mobilerun, a folder turns on saving
       * a copy of the run's recording, screenshots and files.upload outputs in Mobilerun
       * storage under that folder (counts against storage). May contain {{meta.<name>}}
       * (for example {{meta.shortDate}} = YYMMDD, {{meta.fileTime}} = HH-mm, in the
       * trigger timezone) and {{event.payload.<field>}} placeholders, resolved once per
       * run so every artifact of that run lands in the same folder. Each substituted
       * value must be a single safe folder name (no "/", "\", "..", control characters);
       * otherwise delivery fails with invalid_delivery_folder. For OneDrive and Google
       * Drive, screenshots are delivered directly into the resolved folder with a
       * placeholder folder, and into a per-run "<flow>-<timestamp>-<id>-screenshots"
       * subfolder with a static folder. Mobilerun copies always go directly into the
       * folder.
       */
      folder?: string;

      recording?: Delivery.Recording;

      screenshots?: unknown;
    }

    export namespace Delivery {
      export interface Recording {
        filename: string;
      }
    }

    export interface DeviceHealth {
      deviceId: string;

      /**
       * device_not_found: the phone no longer exists; permission_denied: it no longer
       * belongs to the owner; device_terminated: it was terminated.
       */
      reason: 'device_not_found' | 'permission_denied' | 'device_terminated';

      /**
       * Start of the current unavailable episode; repeated failures keep it.
       */
      since: string | null;

      status: 'unavailable';
    }

    export interface Health {
      /**
       * Whether automatic health-status transitions are enabled; healthMonitoringEnabled
       * must also be true.
       */
      autoBlockEnabled: boolean;

      blockThreshold: number;

      failingThreshold: number;

      /**
       * Default for new routines; this flow uses selfHealingMaxAttempts.
       */
      maxAttemptsDefault: number;

      /**
       * Permanent failure classes count toward the thresholds; invalid_config, preflight
       * device_not_found, and device_unavailable with a terminated or confirmed gone
       * device block immediately. Event deviceState="gone" is triggers-defined for a
       * deleted/not-found device. Other device_unavailable states use normal thresholds;
       * transient never counts.
       */
      permanentFailureCodes: Array<
        | 'device_not_found'
        | 'device_unavailable'
        | 'permission_denied'
        | 'client_error'
        | 'transient'
        | 'logic'
        | 'invalid_config'
        | null
      >;

      /**
       * Configuration eligibility: health monitoring and self-healing are both enabled,
       * and the flow is enabled and not deleted. Actual repair additionally requires an
       * enabled repair worker and an eligible script execution/timeout failure.
       */
      selfHealingEligible: boolean;
    }

    export interface RecordingPolicy {
      mode: 'off' | 'flow' | 'selected_steps';
    }
  }
}

export interface RoutineUpdateResponse {
  data: RoutineUpdateResponse.Data;
}

export namespace RoutineUpdateResponse {
  export interface Data {
    id: string;

    agentId: string | null;

    archivedAt: string | null;

    blockedAt: string | null;

    /**
     * Why the routine is blocked: phones (every phone is unavailable; it unblocks when
     * one returns), failures (repeated script failures) or config (invalid
     * configuration). Null when not blocked, and for blocks that predate this field.
     */
    blockSource: 'phones' | 'failures' | 'config' | null;

    consecutiveFailures: number;

    cooldownScope: 'flow' | 'device';

    cooldownSeconds: number | null;

    createdAt: string | null;

    createdBy: string | null;

    delivery: Data.Delivery | null;

    description: string | null;

    /**
     * The phones of this routine that cannot run it right now, one entry each; empty
     * when every phone is fine. Runs skip these phones and the routine blocks only
     * when none of its phones is left. A phone returns by itself once it is fine
     * again. Empty while health monitoring is off.
     */
    deviceHealth: Array<Data.DeviceHealth>;

    deviceIds: Array<string>;

    /**
     * Compatibility projection of lifecycleStatus; true only when lifecycleStatus is
     * enabled.
     */
    enabled: boolean;

    healthMonitoringEnabled: boolean;

    lastFailureAt: string | null;

    /**
     * Curated flow failure class. device_unavailable blocks immediately for a
     * terminated device or a device confirmed gone; event deviceState="gone" is
     * triggers-defined for a deleted/not-found device.
     */
    lastFailureCode:
      | 'device_not_found'
      | 'device_unavailable'
      | 'permission_denied'
      | 'client_error'
      | 'transient'
      | 'logic'
      | 'invalid_config'
      | null;

    lastTriggeredAt: string | null;

    lifecycleStatus: 'enabled' | 'disabled' | 'archived';

    name: string;

    notifyOnFailure: boolean;

    notifyOnSuccess: boolean;

    notifyWebhookId: string | null;

    ownerId: string;

    /**
     * Defaults to final.
     */
    ownerWake: 'final' | 'off';

    /**
     * @deprecated Deprecated: use recordingPolicy.mode ("flow" =
     * recordingEnabled=true, "off" = recordingEnabled=false).
     */
    recordingEnabled: boolean;

    recordingPolicy: Data.RecordingPolicy;

    /**
     * Effective routine result delivery: the stored setting, else message for a chat
     * sink, else none.
     */
    resultDelivery: 'none' | 'message' | 'wake';

    saveSandboxLogs: boolean;

    selfHealingEnabled: boolean;

    selfHealingMaxAttempts: number;

    status: 'healthy' | 'failing' | 'blocked';

    /**
     * Always 3: steps are addressed as {{steps.KEY...}}; trigger.payload is not
     * available.
     */
    templateResolutionVersion: number;

    triggerId: string;

    updatedAt: string | null;

    /**
     * @deprecated Deprecated: use ownerId (tenancy) / createdBy (actor).
     */
    userId: string;
  }

  export namespace Data {
    export interface Delivery {
      destination: 'mobilerun' | 'one_drive' | 'google_drive';

      /**
       * Absolute destination folder. For destination mobilerun, a folder turns on saving
       * a copy of the run's recording, screenshots and files.upload outputs in Mobilerun
       * storage under that folder (counts against storage). May contain {{meta.<name>}}
       * (for example {{meta.shortDate}} = YYMMDD, {{meta.fileTime}} = HH-mm, in the
       * trigger timezone) and {{event.payload.<field>}} placeholders, resolved once per
       * run so every artifact of that run lands in the same folder. Each substituted
       * value must be a single safe folder name (no "/", "\", "..", control characters);
       * otherwise delivery fails with invalid_delivery_folder. For OneDrive and Google
       * Drive, screenshots are delivered directly into the resolved folder with a
       * placeholder folder, and into a per-run "<flow>-<timestamp>-<id>-screenshots"
       * subfolder with a static folder. Mobilerun copies always go directly into the
       * folder.
       */
      folder?: string;

      recording?: Delivery.Recording;

      screenshots?: unknown;
    }

    export namespace Delivery {
      export interface Recording {
        filename: string;
      }
    }

    export interface DeviceHealth {
      deviceId: string;

      /**
       * device_not_found: the phone no longer exists; permission_denied: it no longer
       * belongs to the owner; device_terminated: it was terminated.
       */
      reason: 'device_not_found' | 'permission_denied' | 'device_terminated';

      /**
       * Start of the current unavailable episode; repeated failures keep it.
       */
      since: string | null;

      status: 'unavailable';
    }

    export interface RecordingPolicy {
      mode: 'off' | 'flow' | 'selected_steps';
    }
  }
}

export interface RoutineListResponse {
  items: Array<RoutineListResponse.Item>;

  pagination: Shared.Pagination;
}

export namespace RoutineListResponse {
  export interface Item {
    id: string;

    agentId: string | null;

    archivedAt: string | null;

    blockedAt: string | null;

    /**
     * Why the routine is blocked: phones (every phone is unavailable; it unblocks when
     * one returns), failures (repeated script failures) or config (invalid
     * configuration). Null when not blocked, and for blocks that predate this field.
     */
    blockSource: 'phones' | 'failures' | 'config' | null;

    capabilities: Item.Capabilities;

    consecutiveFailures: number;

    cooldownScope: 'flow' | 'device';

    cooldownSeconds: number | null;

    createdAt: string | null;

    createdBy: string | null;

    delivery: Item.Delivery | null;

    description: string | null;

    /**
     * The phones of this routine that cannot run it right now, one entry each; empty
     * when every phone is fine. Runs skip these phones and the routine blocks only
     * when none of its phones is left. A phone returns by itself once it is fine
     * again. Empty while health monitoring is off.
     */
    deviceHealth: Array<Item.DeviceHealth>;

    deviceIds: Array<string>;

    /**
     * Compatibility projection of lifecycleStatus; true only when lifecycleStatus is
     * enabled.
     */
    enabled: boolean;

    healthMonitoringEnabled: boolean;

    lastFailureAt: string | null;

    /**
     * Curated flow failure class. device_unavailable blocks immediately for a
     * terminated device or a device confirmed gone; event deviceState="gone" is
     * triggers-defined for a deleted/not-found device.
     */
    lastFailureCode:
      | 'device_not_found'
      | 'device_unavailable'
      | 'permission_denied'
      | 'client_error'
      | 'transient'
      | 'logic'
      | 'invalid_config'
      | null;

    lastTriggeredAt: string | null;

    lifecycleStatus: 'enabled' | 'disabled' | 'archived';

    name: string;

    notifyOnFailure: boolean;

    notifyOnSuccess: boolean;

    notifyWebhookId: string | null;

    ownerId: string;

    /**
     * Defaults to final.
     */
    ownerWake: 'final' | 'off';

    /**
     * @deprecated Deprecated: use recordingPolicy.mode ("flow" =
     * recordingEnabled=true, "off" = recordingEnabled=false).
     */
    recordingEnabled: boolean;

    recordingPolicy: Item.RecordingPolicy;

    /**
     * Effective routine result delivery: the stored setting, else message for a chat
     * sink, else none.
     */
    resultDelivery: 'none' | 'message' | 'wake';

    saveSandboxLogs: boolean;

    selfHealingEnabled: boolean;

    selfHealingMaxAttempts: number;

    status: 'healthy' | 'failing' | 'blocked';

    /**
     * Always 3: steps are addressed as {{steps.KEY...}}; trigger.payload is not
     * available.
     */
    templateResolutionVersion: number;

    triggerId: string;

    updatedAt: string | null;

    /**
     * @deprecated Deprecated: use ownerId (tenancy) / createdBy (actor).
     */
    userId: string;
  }

  export namespace Item {
    export interface Capabilities {
      run: Capabilities.Run;

      schedule: Capabilities.Schedule;
    }

    export namespace Capabilities {
      export interface Run {
        /**
         * Reasons Run now would not start a run, in the order the operation checks them;
         * empty when ready.
         */
        blockers: Array<Run.Blocker>;

        ready: boolean;
      }

      export namespace Run {
        export interface Blocker {
          code:
            'flow_blocked' | 'flow_has_no_steps' | 'flow_disabled' | 'device_required' | 'device_unavailable';
        }
      }

      export interface Schedule {
        /**
         * Reasons scheduling a run is refused; empty when ready. A disabled routine can
         * still be scheduled.
         */
        blockers: Array<Schedule.Blocker>;

        ready: boolean;
      }

      export namespace Schedule {
        export interface Blocker {
          code: 'flow_blocked' | 'flow_has_no_steps' | 'scheduled_run_limit_reached';
        }
      }
    }

    export interface Delivery {
      destination: 'mobilerun' | 'one_drive' | 'google_drive';

      /**
       * Absolute destination folder. For destination mobilerun, a folder turns on saving
       * a copy of the run's recording, screenshots and files.upload outputs in Mobilerun
       * storage under that folder (counts against storage). May contain {{meta.<name>}}
       * (for example {{meta.shortDate}} = YYMMDD, {{meta.fileTime}} = HH-mm, in the
       * trigger timezone) and {{event.payload.<field>}} placeholders, resolved once per
       * run so every artifact of that run lands in the same folder. Each substituted
       * value must be a single safe folder name (no "/", "\", "..", control characters);
       * otherwise delivery fails with invalid_delivery_folder. For OneDrive and Google
       * Drive, screenshots are delivered directly into the resolved folder with a
       * placeholder folder, and into a per-run "<flow>-<timestamp>-<id>-screenshots"
       * subfolder with a static folder. Mobilerun copies always go directly into the
       * folder.
       */
      folder?: string;

      recording?: Delivery.Recording;

      screenshots?: unknown;
    }

    export namespace Delivery {
      export interface Recording {
        filename: string;
      }
    }

    export interface DeviceHealth {
      deviceId: string;

      /**
       * device_not_found: the phone no longer exists; permission_denied: it no longer
       * belongs to the owner; device_terminated: it was terminated.
       */
      reason: 'device_not_found' | 'permission_denied' | 'device_terminated';

      /**
       * Start of the current unavailable episode; repeated failures keep it.
       */
      since: string | null;

      status: 'unavailable';
    }

    export interface RecordingPolicy {
      mode: 'off' | 'flow' | 'selected_steps';
    }
  }
}

export interface RoutineDeleteResponse {
  message: string;
}

export interface RoutineActivateResponse {
  data: RoutineActivateResponse.Data;
}

export namespace RoutineActivateResponse {
  export interface Data {
    id: string;

    agentId: string | null;

    archivedAt: string | null;

    blockedAt: string | null;

    /**
     * Why the routine is blocked: phones (every phone is unavailable; it unblocks when
     * one returns), failures (repeated script failures) or config (invalid
     * configuration). Null when not blocked, and for blocks that predate this field.
     */
    blockSource: 'phones' | 'failures' | 'config' | null;

    consecutiveFailures: number;

    cooldownScope: 'flow' | 'device';

    cooldownSeconds: number | null;

    createdAt: string | null;

    createdBy: string | null;

    delivery: Data.Delivery | null;

    description: string | null;

    /**
     * The phones of this routine that cannot run it right now, one entry each; empty
     * when every phone is fine. Runs skip these phones and the routine blocks only
     * when none of its phones is left. A phone returns by itself once it is fine
     * again. Empty while health monitoring is off.
     */
    deviceHealth: Array<Data.DeviceHealth>;

    deviceIds: Array<string>;

    /**
     * Compatibility projection of lifecycleStatus; true only when lifecycleStatus is
     * enabled.
     */
    enabled: boolean;

    healthMonitoringEnabled: boolean;

    lastFailureAt: string | null;

    /**
     * Curated flow failure class. device_unavailable blocks immediately for a
     * terminated device or a device confirmed gone; event deviceState="gone" is
     * triggers-defined for a deleted/not-found device.
     */
    lastFailureCode:
      | 'device_not_found'
      | 'device_unavailable'
      | 'permission_denied'
      | 'client_error'
      | 'transient'
      | 'logic'
      | 'invalid_config'
      | null;

    lastTriggeredAt: string | null;

    lifecycleStatus: 'enabled' | 'disabled' | 'archived';

    name: string;

    notifyOnFailure: boolean;

    notifyOnSuccess: boolean;

    notifyWebhookId: string | null;

    ownerId: string;

    /**
     * Defaults to final.
     */
    ownerWake: 'final' | 'off';

    /**
     * @deprecated Deprecated: use recordingPolicy.mode ("flow" =
     * recordingEnabled=true, "off" = recordingEnabled=false).
     */
    recordingEnabled: boolean;

    recordingPolicy: Data.RecordingPolicy;

    /**
     * Effective routine result delivery: the stored setting, else message for a chat
     * sink, else none.
     */
    resultDelivery: 'none' | 'message' | 'wake';

    saveSandboxLogs: boolean;

    selfHealingEnabled: boolean;

    selfHealingMaxAttempts: number;

    status: 'healthy' | 'failing' | 'blocked';

    /**
     * Always 3: steps are addressed as {{steps.KEY...}}; trigger.payload is not
     * available.
     */
    templateResolutionVersion: number;

    triggerId: string;

    updatedAt: string | null;

    /**
     * @deprecated Deprecated: use ownerId (tenancy) / createdBy (actor).
     */
    userId: string;
  }

  export namespace Data {
    export interface Delivery {
      destination: 'mobilerun' | 'one_drive' | 'google_drive';

      /**
       * Absolute destination folder. For destination mobilerun, a folder turns on saving
       * a copy of the run's recording, screenshots and files.upload outputs in Mobilerun
       * storage under that folder (counts against storage). May contain {{meta.<name>}}
       * (for example {{meta.shortDate}} = YYMMDD, {{meta.fileTime}} = HH-mm, in the
       * trigger timezone) and {{event.payload.<field>}} placeholders, resolved once per
       * run so every artifact of that run lands in the same folder. Each substituted
       * value must be a single safe folder name (no "/", "\", "..", control characters);
       * otherwise delivery fails with invalid_delivery_folder. For OneDrive and Google
       * Drive, screenshots are delivered directly into the resolved folder with a
       * placeholder folder, and into a per-run "<flow>-<timestamp>-<id>-screenshots"
       * subfolder with a static folder. Mobilerun copies always go directly into the
       * folder.
       */
      folder?: string;

      recording?: Delivery.Recording;

      screenshots?: unknown;
    }

    export namespace Delivery {
      export interface Recording {
        filename: string;
      }
    }

    export interface DeviceHealth {
      deviceId: string;

      /**
       * device_not_found: the phone no longer exists; permission_denied: it no longer
       * belongs to the owner; device_terminated: it was terminated.
       */
      reason: 'device_not_found' | 'permission_denied' | 'device_terminated';

      /**
       * Start of the current unavailable episode; repeated failures keep it.
       */
      since: string | null;

      status: 'unavailable';
    }

    export interface RecordingPolicy {
      mode: 'off' | 'flow' | 'selected_steps';
    }
  }
}

export interface RoutineCapacityResponse {
  data: RoutineCapacityResponse.Data;
}

export namespace RoutineCapacityResponse {
  export interface Data {
    included: number | null;

    remaining: number | null;

    status: 'available' | 'exhausted';

    used: number;
  }
}

export interface RoutineCloneResponse {
  data: RoutineCloneResponse.Data;
}

export namespace RoutineCloneResponse {
  export interface Data {
    id: string;

    agentId: string | null;

    archivedAt: string | null;

    blockedAt: string | null;

    /**
     * Why the routine is blocked: phones (every phone is unavailable; it unblocks when
     * one returns), failures (repeated script failures) or config (invalid
     * configuration). Null when not blocked, and for blocks that predate this field.
     */
    blockSource: 'phones' | 'failures' | 'config' | null;

    consecutiveFailures: number;

    cooldownScope: 'flow' | 'device';

    cooldownSeconds: number | null;

    createdAt: string | null;

    createdBy: string | null;

    delivery: Data.Delivery | null;

    description: string | null;

    /**
     * The phones of this routine that cannot run it right now, one entry each; empty
     * when every phone is fine. Runs skip these phones and the routine blocks only
     * when none of its phones is left. A phone returns by itself once it is fine
     * again. Empty while health monitoring is off.
     */
    deviceHealth: Array<Data.DeviceHealth>;

    deviceIds: Array<string>;

    /**
     * Compatibility projection of lifecycleStatus; true only when lifecycleStatus is
     * enabled.
     */
    enabled: boolean;

    healthMonitoringEnabled: boolean;

    lastFailureAt: string | null;

    /**
     * Curated flow failure class. device_unavailable blocks immediately for a
     * terminated device or a device confirmed gone; event deviceState="gone" is
     * triggers-defined for a deleted/not-found device.
     */
    lastFailureCode:
      | 'device_not_found'
      | 'device_unavailable'
      | 'permission_denied'
      | 'client_error'
      | 'transient'
      | 'logic'
      | 'invalid_config'
      | null;

    lastTriggeredAt: string | null;

    lifecycleStatus: 'enabled' | 'disabled' | 'archived';

    name: string;

    notifyOnFailure: boolean;

    notifyOnSuccess: boolean;

    notifyWebhookId: string | null;

    ownerId: string;

    /**
     * Defaults to final.
     */
    ownerWake: 'final' | 'off';

    /**
     * @deprecated Deprecated: use recordingPolicy.mode ("flow" =
     * recordingEnabled=true, "off" = recordingEnabled=false).
     */
    recordingEnabled: boolean;

    recordingPolicy: Data.RecordingPolicy;

    /**
     * Effective routine result delivery: the stored setting, else message for a chat
     * sink, else none.
     */
    resultDelivery: 'none' | 'message' | 'wake';

    saveSandboxLogs: boolean;

    selfHealingEnabled: boolean;

    selfHealingMaxAttempts: number;

    status: 'healthy' | 'failing' | 'blocked';

    /**
     * Always 3: steps are addressed as {{steps.KEY...}}; trigger.payload is not
     * available.
     */
    templateResolutionVersion: number;

    triggerId: string;

    updatedAt: string | null;

    /**
     * @deprecated Deprecated: use ownerId (tenancy) / createdBy (actor).
     */
    userId: string;
  }

  export namespace Data {
    export interface Delivery {
      destination: 'mobilerun' | 'one_drive' | 'google_drive';

      /**
       * Absolute destination folder. For destination mobilerun, a folder turns on saving
       * a copy of the run's recording, screenshots and files.upload outputs in Mobilerun
       * storage under that folder (counts against storage). May contain {{meta.<name>}}
       * (for example {{meta.shortDate}} = YYMMDD, {{meta.fileTime}} = HH-mm, in the
       * trigger timezone) and {{event.payload.<field>}} placeholders, resolved once per
       * run so every artifact of that run lands in the same folder. Each substituted
       * value must be a single safe folder name (no "/", "\", "..", control characters);
       * otherwise delivery fails with invalid_delivery_folder. For OneDrive and Google
       * Drive, screenshots are delivered directly into the resolved folder with a
       * placeholder folder, and into a per-run "<flow>-<timestamp>-<id>-screenshots"
       * subfolder with a static folder. Mobilerun copies always go directly into the
       * folder.
       */
      folder?: string;

      recording?: Delivery.Recording;

      screenshots?: unknown;
    }

    export namespace Delivery {
      export interface Recording {
        filename: string;
      }
    }

    export interface DeviceHealth {
      deviceId: string;

      /**
       * device_not_found: the phone no longer exists; permission_denied: it no longer
       * belongs to the owner; device_terminated: it was terminated.
       */
      reason: 'device_not_found' | 'permission_denied' | 'device_terminated';

      /**
       * Start of the current unavailable episode; repeated failures keep it.
       */
      since: string | null;

      status: 'unavailable';
    }

    export interface RecordingPolicy {
      mode: 'off' | 'flow' | 'selected_steps';
    }
  }
}

export interface RoutineDryRunResponse {
  data: RoutineDryRunResponse.Data;
}

export namespace RoutineDryRunResponse {
  export interface Data {
    actions: Array<Data.Action>;

    activation: 'event' | 'schedule' | 'custom';

    conditionsPassed: boolean | null;

    /**
     * Every reason the flow would not fire right now; empty when wouldFire is true.
     */
    fireBlockers: Array<Data.FireBlocker>;

    gates: Data.Gates;

    nextFireTime: string | null;

    rateLimited: boolean;

    testRun: Data.TestRun;

    validation: Data.Validation;

    wouldFire: boolean;
  }

  export namespace Data {
    export interface Action {
      continueOnError: boolean;

      flowActionId: string;

      key: string;

      /**
       * @deprecated Deprecated: use uses.
       */
      method: string;

      name: string;

      recordingEnabled: boolean;

      /**
       * @deprecated Deprecated: use uses.
       */
      service: string;

      /**
       * Authored step name; null when this step has no name. Includes hidden executable
       * steps.
       */
      uses: string | null;

      /**
       * Nested child actions (loop/branch bodies), each the same shape as a
       * ResolvedAction, including nullable uses and deprecated service/method.
       */
      children?: Array<unknown>;

      params?: { [key: string]: unknown };
    }

    export interface FireBlocker {
      code:
        | 'flow_disabled'
        | 'no_device'
        | 'flow_blocked'
        | 'cooldown_active'
        | 'conditions_not_met'
        | 'no_next_run'
        | 'validation';
    }

    export interface Gates {
      blocked: boolean;

      cooldownActive: boolean | null;

      deviceAttached: boolean;

      deviceIds: Array<string>;

      enabled: boolean;
    }

    export interface TestRun {
      /**
       * Reasons a manual test cannot start; empty when ready is true.
       */
      blockers: Array<TestRun.Blocker>;

      /**
       * Absent required or referenced input paths to supply at test time; empty for
       * stored schedule inputs.
       */
      missingInputs: Array<string>;

      /**
       * Whether verification can start, allowing paused or blocked flows and inputs
       * supplied at test time.
       */
      ready: boolean;
    }

    export namespace TestRun {
      export interface Blocker {
        /**
         * Blocking reason: invalid payload, failed conditions, required device absent,
         * account rate limit reached, or a deployment of the flow in progress,
         * respectively.
         */
        code: 'validation' | 'conditions_not_met' | 'no_device' | 'rate_limited' | 'deploy_in_progress';

        /**
         * Validation error field path, in the same format as validation.errors[].field.
         */
        field?: string;
      }
    }

    export interface Validation {
      valid: boolean;

      errors?: Array<Validation.Error>;
    }

    export namespace Validation {
      export interface Error {
        field: string;

        message: string;
      }
    }
  }
}

export interface RoutineRunResponse {
  data: RoutineRunResponse.Data;
}

export namespace RoutineRunResponse {
  export interface Data {
    enqueuedCount: number;

    /**
     * Ids of the executions this run created. An idempotent replay returns the ids of
     * the original run.
     */
    executionIds: Array<string>;

    /**
     * Why no execution was admitted: device_required means no device and actions are
     * not device-free eligible; flow_disabled means disabled at admission;
     * flow_unavailable means missing or archived at admission; device_unavailable
     * means the requested phone is unavailable for the routine (see deviceHealth on
     * the routine). Blocked flows keep their existing error response. Manual runs
     * ignore trigger conditions.
     */
    skipped?: Data.Skipped;
  }

  export namespace Data {
    /**
     * Why no execution was admitted: device_required means no device and actions are
     * not device-free eligible; flow_disabled means disabled at admission;
     * flow_unavailable means missing or archived at admission; device_unavailable
     * means the requested phone is unavailable for the routine (see deviceHealth on
     * the routine). Blocked flows keep their existing error response. Manual runs
     * ignore trigger conditions.
     */
    export interface Skipped {
      reason: 'device_required' | 'flow_disabled' | 'flow_unavailable' | 'device_unavailable';
    }
  }
}

export interface RoutineTemplateContextResponse {
  data: RoutineTemplateContextResponse.Data;
}

export namespace RoutineTemplateContextResponse {
  export interface Data {
    grammar: string;

    loop: Data.Loop;

    payloadAliases: Array<string>;

    roots: Array<Data.Root>;

    stepReference: Data.StepReference;

    templateResolutionVersion: number;
  }

  export namespace Data {
    export interface Loop {
      context: Array<string>;

      itemVariableDefault: string;

      name: string;
    }

    export interface Root {
      description: string;

      name: string;

      /**
       * Known root members; meta lists all execution calendar variables
       */
      shape: Array<Root.Shape> | null;
    }

    export namespace Root {
      export interface Shape {
        description: string;

        example: string;

        name: string;
      }
    }

    export interface StepReference {
      note: string;

      pattern: string;

      keyRule?: string;

      slugRule?: string;
    }
  }
}

export interface RoutineUnblockResponse {
  data: RoutineUnblockResponse.Data;
}

export namespace RoutineUnblockResponse {
  export interface Data {
    id: string;

    agentId: string | null;

    archivedAt: string | null;

    blockedAt: string | null;

    /**
     * Why the routine is blocked: phones (every phone is unavailable; it unblocks when
     * one returns), failures (repeated script failures) or config (invalid
     * configuration). Null when not blocked, and for blocks that predate this field.
     */
    blockSource: 'phones' | 'failures' | 'config' | null;

    consecutiveFailures: number;

    cooldownScope: 'flow' | 'device';

    cooldownSeconds: number | null;

    createdAt: string | null;

    createdBy: string | null;

    delivery: Data.Delivery | null;

    description: string | null;

    /**
     * The phones of this routine that cannot run it right now, one entry each; empty
     * when every phone is fine. Runs skip these phones and the routine blocks only
     * when none of its phones is left. A phone returns by itself once it is fine
     * again. Empty while health monitoring is off.
     */
    deviceHealth: Array<Data.DeviceHealth>;

    deviceIds: Array<string>;

    /**
     * Compatibility projection of lifecycleStatus; true only when lifecycleStatus is
     * enabled.
     */
    enabled: boolean;

    healthMonitoringEnabled: boolean;

    lastFailureAt: string | null;

    /**
     * Curated flow failure class. device_unavailable blocks immediately for a
     * terminated device or a device confirmed gone; event deviceState="gone" is
     * triggers-defined for a deleted/not-found device.
     */
    lastFailureCode:
      | 'device_not_found'
      | 'device_unavailable'
      | 'permission_denied'
      | 'client_error'
      | 'transient'
      | 'logic'
      | 'invalid_config'
      | null;

    lastTriggeredAt: string | null;

    lifecycleStatus: 'enabled' | 'disabled' | 'archived';

    name: string;

    notifyOnFailure: boolean;

    notifyOnSuccess: boolean;

    notifyWebhookId: string | null;

    ownerId: string;

    /**
     * Defaults to final.
     */
    ownerWake: 'final' | 'off';

    /**
     * @deprecated Deprecated: use recordingPolicy.mode ("flow" =
     * recordingEnabled=true, "off" = recordingEnabled=false).
     */
    recordingEnabled: boolean;

    recordingPolicy: Data.RecordingPolicy;

    /**
     * Effective routine result delivery: the stored setting, else message for a chat
     * sink, else none.
     */
    resultDelivery: 'none' | 'message' | 'wake';

    saveSandboxLogs: boolean;

    selfHealingEnabled: boolean;

    selfHealingMaxAttempts: number;

    status: 'healthy' | 'failing' | 'blocked';

    /**
     * Always 3: steps are addressed as {{steps.KEY...}}; trigger.payload is not
     * available.
     */
    templateResolutionVersion: number;

    triggerId: string;

    updatedAt: string | null;

    /**
     * @deprecated Deprecated: use ownerId (tenancy) / createdBy (actor).
     */
    userId: string;
  }

  export namespace Data {
    export interface Delivery {
      destination: 'mobilerun' | 'one_drive' | 'google_drive';

      /**
       * Absolute destination folder. For destination mobilerun, a folder turns on saving
       * a copy of the run's recording, screenshots and files.upload outputs in Mobilerun
       * storage under that folder (counts against storage). May contain {{meta.<name>}}
       * (for example {{meta.shortDate}} = YYMMDD, {{meta.fileTime}} = HH-mm, in the
       * trigger timezone) and {{event.payload.<field>}} placeholders, resolved once per
       * run so every artifact of that run lands in the same folder. Each substituted
       * value must be a single safe folder name (no "/", "\", "..", control characters);
       * otherwise delivery fails with invalid_delivery_folder. For OneDrive and Google
       * Drive, screenshots are delivered directly into the resolved folder with a
       * placeholder folder, and into a per-run "<flow>-<timestamp>-<id>-screenshots"
       * subfolder with a static folder. Mobilerun copies always go directly into the
       * folder.
       */
      folder?: string;

      recording?: Delivery.Recording;

      screenshots?: unknown;
    }

    export namespace Delivery {
      export interface Recording {
        filename: string;
      }
    }

    export interface DeviceHealth {
      deviceId: string;

      /**
       * device_not_found: the phone no longer exists; permission_denied: it no longer
       * belongs to the owner; device_terminated: it was terminated.
       */
      reason: 'device_not_found' | 'permission_denied' | 'device_terminated';

      /**
       * Start of the current unavailable episode; repeated failures keep it.
       */
      since: string | null;

      status: 'unavailable';
    }

    export interface RecordingPolicy {
      mode: 'off' | 'flow' | 'selected_steps';
    }
  }
}

export interface RoutineValidateResponse {
  data: RoutineValidateResponse.Data;
}

export namespace RoutineValidateResponse {
  export interface Data {
    errors: Array<Data.Error>;

    valid: boolean;

    warnings: Array<Data.Warning>;
  }

  export namespace Data {
    export interface Error {
      code: string;

      field: string;

      message: string;

      actionId?: string;

      knownSteps?: Array<string>;

      reference?: string;

      repair?: Error.Repair;
    }

    export namespace Error {
      export interface Repair {
        action: 'fix_spec_and_restart' | 'ask_user' | 'retry_later';

        hint: string;
      }
    }

    export interface Warning {
      code: string;

      message: string;

      connectKey?: string;

      destination?: string;
    }
  }
}

export interface RoutineVerifyResponse {
  data: RoutineVerifyResponse.Data;
}

export namespace RoutineVerifyResponse {
  export interface Data {
    /**
     * True when this run already existed for the (flow, invocationId) key (HTTP 200);
     * false for a newly enqueued run (HTTP 202).
     */
    deduplicated: boolean;

    /**
     * Device the verification runs on; null for a device-free verification (a 0-device
     * flow whose actions are all device-free allowlisted).
     */
    deviceId: string | null;

    executionId: string;

    flowId: string;

    invocationId: string;

    kind: 'verification';

    status: 'pending' | 'running' | 'success' | 'failed' | 'cancelled' | 'skipped' | 'invalid';

    triggerId: string;
  }
}

export interface RoutineCreateParams {
  name: string;

  actions?: Array<RoutineCreateParams.Action>;

  cooldownScope?: 'flow' | 'device';

  cooldownSeconds?: number | null;

  delivery?: RoutineCreateParams.Delivery;

  description?: string;

  deviceIds?: Array<string>;

  /**
   * Defaults to true when steps exist. A routine without steps is created disabled;
   * explicit true is rejected.
   */
  enabled?: boolean;

  healthMonitoringEnabled?: boolean;

  notifyOnFailure?: boolean;

  notifyOnSuccess?: boolean;

  notifyWebhookId?: string | null;

  /**
   * Defaults to final.
   */
  ownerWake?: 'final' | 'off';

  recordingEnabled?: boolean;

  recordingPolicy?: RoutineCreateParams.RecordingPolicy;

  saveSandboxLogs?: boolean;

  selfHealingEnabled?: boolean;

  selfHealingMaxAttempts?: number;

  /**
   * Trigger created together with the flow in one transaction. Send either
   * `triggerId` or `trigger`.
   */
  trigger?: RoutineCreateParams.Trigger;

  /**
   * Existing trigger to bind. Public create takes either `triggerId` or `trigger`.
   */
  triggerId?: string;
}

export namespace RoutineCreateParams {
  export interface Action {
    actionId: string;

    position: number;

    children?: Array<Action.Child>;

    continueOnError?: boolean;

    /**
     * Stable identifier used by template resolution v2+ to address this step as
     * {{key.field}}. Omitted keys are derived from the step name whenever a flow is
     * created. For template resolution v3, replacing an existing flow's full action
     * tree requires every step to carry an explicit key — a missing key is rejected
     * there, not derived, so a name change can never silently move a step's key.
     */
    key?: string;

    nameOverride?: string;

    overrides?: Action.Overrides | null;

    recordingEnabled?: boolean;
  }

  export namespace Action {
    export interface Child {
      actionId: string;

      position: number;

      continueOnError?: boolean;

      /**
       * Stable identifier used by template resolution v2+ to address this step as
       * {{key.field}}. Omitted keys are derived from the step name whenever a flow is
       * created. For template resolution v3, replacing an existing flow's full action
       * tree requires every step to carry an explicit key — a missing key is rejected
       * there, not derived, so a name change can never silently move a step's key.
       */
      key?: string;

      nameOverride?: string;

      overrides?: Child.Overrides | null;

      recordingEnabled?: boolean;
    }

    export namespace Child {
      export interface Overrides {
        params?: { [key: string]: unknown };
      }
    }

    export interface Overrides {
      params?: { [key: string]: unknown };
    }
  }

  export interface Delivery {
    destination: 'mobilerun' | 'one_drive' | 'google_drive';

    /**
     * Absolute destination folder. For destination mobilerun, a folder turns on saving
     * a copy of the run's recording, screenshots and files.upload outputs in Mobilerun
     * storage under that folder (counts against storage). May contain {{meta.<name>}}
     * (for example {{meta.shortDate}} = YYMMDD, {{meta.fileTime}} = HH-mm, in the
     * trigger timezone) and {{event.payload.<field>}} placeholders, resolved once per
     * run so every artifact of that run lands in the same folder. Each substituted
     * value must be a single safe folder name (no "/", "\", "..", control characters);
     * otherwise delivery fails with invalid_delivery_folder. For OneDrive and Google
     * Drive, screenshots are delivered directly into the resolved folder with a
     * placeholder folder, and into a per-run "<flow>-<timestamp>-<id>-screenshots"
     * subfolder with a static folder. Mobilerun copies always go directly into the
     * folder.
     */
    folder?: string;

    recording?: Delivery.Recording;

    screenshots?: unknown;
  }

  export namespace Delivery {
    export interface Recording {
      filename: string;
    }
  }

  export interface RecordingPolicy {
    mode: 'off' | 'flow' | 'selected_steps';
  }

  /**
   * Trigger created together with the flow in one transaction. Send either
   * `triggerId` or `trigger`.
   */
  export interface Trigger {
    activation: 'event' | 'schedule' | 'custom';

    name: string;

    conditions?: Trigger.Conditions;

    /**
     * Optional JSON Schema for validating payloads for custom or schedule triggers
     */
    customPayloadSchema?: { [key: string]: unknown };

    description?: string;

    eventType?: string;

    /**
     * Stored input values for schedule triggers (maximum 1 MiB of JSON). Requires
     * customPayloadSchema; available as event.payload on every run.
     */
    payload?: { [key: string]: unknown };

    scheduleRule?: Trigger.ScheduleRule;

    timezone?: string;
  }

  export namespace Trigger {
    export interface Conditions {
      all?: Array<unknown>;

      any?: Array<unknown>;
    }

    export interface ScheduleRule {
      type: 'once' | 'cron' | 'recurring';

      /**
       * ISO 8601 datetime (for type=once)
       */
      dateTime?: string;

      /**
       * Cron expression (for type=cron)
       */
      expression?: string;

      /**
       * Optional per-occurrence random window around the nominal schedule time
       */
      jitter?: ScheduleRule.Jitter;

      /**
       * RRULE string (for type=recurring)
       */
      rrule?: string;
    }

    export namespace ScheduleRule {
      /**
       * Optional per-occurrence random window around the nominal schedule time
       */
      export interface Jitter {
        afterMinutes?: number;

        beforeMinutes?: number;
      }
    }
  }
}

export interface RoutineUpdateParams {
  /**
   * Replaces the whole step list in the same transaction (same rules as PUT
   * /flows/{flowId}/actions). Omit to leave the steps untouched.
   */
  actions?: Array<RoutineUpdateParams.Action>;

  cooldownScope?: 'flow' | 'device';

  cooldownSeconds?: number | null;

  delivery?: RoutineUpdateParams.Delivery | null;

  description?: string;

  deviceIds?: Array<string>;

  enabled?: boolean;

  healthMonitoringEnabled?: boolean;

  /**
   * Set the visible agent lifecycle. Archive remains available only through DELETE.
   */
  lifecycleStatus?: 'enabled' | 'disabled';

  name?: string;

  notifyOnFailure?: boolean;

  notifyOnSuccess?: boolean;

  notifyWebhookId?: string | null;

  /**
   * Defaults to final.
   */
  ownerWake?: 'final' | 'off';

  /**
   * @deprecated Deprecated compatibility field. true maps to
   * recordingPolicy.mode="flow"; false maps to "off".
   */
  recordingEnabled?: boolean;

  recordingPolicy?: RoutineUpdateParams.RecordingPolicy;

  saveSandboxLogs?: boolean;

  selfHealingEnabled?: boolean;

  selfHealingMaxAttempts?: number;

  /**
   * Trigger edits applied in the same transaction as the flow fields and `actions`.
   * Same rules as PATCH /triggers/{triggerId}. A trigger shared with another routine
   * is copied for this routine first. Mutually exclusive with `triggerId`.
   */
  trigger?: RoutineUpdateParams.Trigger;

  triggerId?: string;
}

export namespace RoutineUpdateParams {
  export interface Action {
    actionId: string;

    position: number;

    children?: Array<Action.Child>;

    continueOnError?: boolean;

    /**
     * Stable identifier used by template resolution v2+ to address this step as
     * {{key.field}}. Omitted keys are derived from the step name whenever a flow is
     * created. For template resolution v3, replacing an existing flow's full action
     * tree requires every step to carry an explicit key — a missing key is rejected
     * there, not derived, so a name change can never silently move a step's key.
     */
    key?: string;

    nameOverride?: string;

    overrides?: Action.Overrides | null;

    recordingEnabled?: boolean;
  }

  export namespace Action {
    export interface Child {
      actionId: string;

      position: number;

      continueOnError?: boolean;

      /**
       * Stable identifier used by template resolution v2+ to address this step as
       * {{key.field}}. Omitted keys are derived from the step name whenever a flow is
       * created. For template resolution v3, replacing an existing flow's full action
       * tree requires every step to carry an explicit key — a missing key is rejected
       * there, not derived, so a name change can never silently move a step's key.
       */
      key?: string;

      nameOverride?: string;

      overrides?: Child.Overrides | null;

      recordingEnabled?: boolean;
    }

    export namespace Child {
      export interface Overrides {
        params?: { [key: string]: unknown };
      }
    }

    export interface Overrides {
      params?: { [key: string]: unknown };
    }
  }

  export interface Delivery {
    destination: 'mobilerun' | 'one_drive' | 'google_drive';

    /**
     * Absolute destination folder. For destination mobilerun, a folder turns on saving
     * a copy of the run's recording, screenshots and files.upload outputs in Mobilerun
     * storage under that folder (counts against storage). May contain {{meta.<name>}}
     * (for example {{meta.shortDate}} = YYMMDD, {{meta.fileTime}} = HH-mm, in the
     * trigger timezone) and {{event.payload.<field>}} placeholders, resolved once per
     * run so every artifact of that run lands in the same folder. Each substituted
     * value must be a single safe folder name (no "/", "\", "..", control characters);
     * otherwise delivery fails with invalid_delivery_folder. For OneDrive and Google
     * Drive, screenshots are delivered directly into the resolved folder with a
     * placeholder folder, and into a per-run "<flow>-<timestamp>-<id>-screenshots"
     * subfolder with a static folder. Mobilerun copies always go directly into the
     * folder.
     */
    folder?: string;

    recording?: Delivery.Recording;

    screenshots?: unknown;
  }

  export namespace Delivery {
    export interface Recording {
      filename: string;
    }
  }

  export interface RecordingPolicy {
    mode: 'off' | 'flow' | 'selected_steps';
  }

  /**
   * Trigger edits applied in the same transaction as the flow fields and `actions`.
   * Same rules as PATCH /triggers/{triggerId}. A trigger shared with another routine
   * is copied for this routine first. Mutually exclusive with `triggerId`.
   */
  export interface Trigger {
    activation?: 'event' | 'schedule' | 'custom';

    conditions?: Trigger.Conditions | null;

    /**
     * Optional JSON Schema for validating payloads for custom or schedule triggers
     */
    customPayloadSchema?: { [key: string]: unknown } | null;

    description?: string;

    eventType?: string;

    name?: string;

    /**
     * Stored schedule input values (maximum 1 MiB of JSON); null clears them. Requires
     * customPayloadSchema.
     */
    payload?: { [key: string]: unknown } | null;

    scheduleRule?: Trigger.ScheduleRule | null;

    timezone?: string | null;
  }

  export namespace Trigger {
    export interface Conditions {
      all?: Array<unknown>;

      any?: Array<unknown>;
    }

    export interface ScheduleRule {
      type: 'once' | 'cron' | 'recurring';

      /**
       * ISO 8601 datetime (for type=once)
       */
      dateTime?: string;

      /**
       * Cron expression (for type=cron)
       */
      expression?: string;

      /**
       * Optional per-occurrence random window around the nominal schedule time
       */
      jitter?: ScheduleRule.Jitter;

      /**
       * RRULE string (for type=recurring)
       */
      rrule?: string;
    }

    export namespace ScheduleRule {
      /**
       * Optional per-occurrence random window around the nominal schedule time
       */
      export interface Jitter {
        afterMinutes?: number;

        beforeMinutes?: number;
      }
    }
  }
}

export interface RoutineListParams {
  /**
   * Only include flows in these agent buckets (agent UUIDs or unassigned).
   * Comma-separated, at most 100.
   */
  agentId?: Array<(string & {}) | 'unassigned'>;

  createdBy?: string;

  /**
   * Only include flows with this enabled state.
   */
  enabled?: 'true' | 'false';

  /**
   * Only include flows created by you.
   */
  mine?: 'true' | 'false';

  orderBy?: 'name' | 'createdAt' | 'updatedAt';

  orderByDirection?: 'asc' | 'desc';

  page?: number;

  pageSize?: number;

  search?: string;

  status?: Array<'healthy' | 'failing' | 'blocked'>;

  triggerId?: string;
}

export interface RoutineActivateParams {
  verificationExecutionId: string;
}

export interface RoutineCapacityParams {
  /**
   * Agent bucket UUID or unassigned. Omit on list to include every bucket; omit on
   * capacity for unassigned.
   */
  agentId?: (string & {}) | 'unassigned';
}

export interface RoutineCloneParams {
  deviceIds?: Array<string>;

  name?: string;
}

export interface RoutineDryRunParams {
  payload?: { [key: string]: unknown };
}

export interface RoutineRunParams {
  /**
   * Record and keep this run's scripts.run screenshots
   * (device.screenshot(save=True)) even without flow delivery. Used for a one-off
   * proof run.
   */
  captureScreenshots?: boolean;

  /**
   * For schedule flows, payload fields override stored inputs for this run only.
   * Other stored fields are kept.
   */
  payload?: { [key: string]: unknown };
}

export interface RoutineTemplateContextParams {
  templateResolutionVersion?: number;
}

export type RoutineValidateParams = RoutineValidateParams.Variant0 | RoutineValidateParams.Variant1;

export declare namespace RoutineValidateParams {
  export interface Variant0 {
    actions: Array<Variant0.FlowActionInput | Variant0.FlowDraftActionInput>;

    name: string;

    cooldownScope?: 'flow' | 'device';

    cooldownSeconds?: number | null;

    delivery?: Variant0.Delivery;

    description?: string;

    deviceIds?: Array<string>;

    enabled?: boolean;

    healthMonitoringEnabled?: boolean;

    notifyOnFailure?: boolean;

    notifyOnSuccess?: boolean;

    notifyWebhookId?: string | null;

    /**
     * Defaults to final.
     */
    ownerWake?: 'final' | 'off';

    recordingEnabled?: boolean;

    recordingPolicy?: Variant0.RecordingPolicy;

    saveSandboxLogs?: boolean;

    selfHealingEnabled?: boolean;

    selfHealingMaxAttempts?: number;

    triggerId?: string;
  }

  export namespace Variant0 {
    export interface FlowActionInput {
      actionId: string;

      position: number;

      children?: Array<FlowActionInput.Child>;

      continueOnError?: boolean;

      /**
       * Stable identifier used by template resolution v2+ to address this step as
       * {{key.field}}. Omitted keys are derived from the step name whenever a flow is
       * created. For template resolution v3, replacing an existing flow's full action
       * tree requires every step to carry an explicit key — a missing key is rejected
       * there, not derived, so a name change can never silently move a step's key.
       */
      key?: string;

      nameOverride?: string;

      overrides?: FlowActionInput.Overrides | null;

      recordingEnabled?: boolean;
    }

    export namespace FlowActionInput {
      export interface Child {
        actionId: string;

        position: number;

        continueOnError?: boolean;

        /**
         * Stable identifier used by template resolution v2+ to address this step as
         * {{key.field}}. Omitted keys are derived from the step name whenever a flow is
         * created. For template resolution v3, replacing an existing flow's full action
         * tree requires every step to carry an explicit key — a missing key is rejected
         * there, not derived, so a name change can never silently move a step's key.
         */
        key?: string;

        nameOverride?: string;

        overrides?: Child.Overrides | null;

        recordingEnabled?: boolean;
      }

      export namespace Child {
        export interface Overrides {
          params?: { [key: string]: unknown };
        }
      }

      export interface Overrides {
        params?: { [key: string]: unknown };
      }
    }

    export interface FlowDraftActionInput {
      draft: FlowDraftActionInput.Draft;

      position: number;

      continueOnError?: boolean;

      /**
       * Stable identifier used by template resolution v2+ to address this step as
       * {{key.field}}. Omitted keys are derived from the step name whenever a flow is
       * created. For template resolution v3, replacing an existing flow's full action
       * tree requires every step to carry an explicit key — a missing key is rejected
       * there, not derived, so a name change can never silently move a step's key.
       */
      key?: string;

      nameOverride?: string;

      overrides?: FlowDraftActionInput.Overrides | null;

      recordingEnabled?: boolean;
    }

    export namespace FlowDraftActionInput {
      export interface Draft {
        method: string;

        name: string;

        service: string;

        params?: { [key: string]: unknown };
      }

      export interface Overrides {
        params?: { [key: string]: unknown };
      }
    }

    export interface Delivery {
      destination: 'mobilerun' | 'one_drive' | 'google_drive';

      /**
       * Absolute destination folder. For destination mobilerun, a folder turns on saving
       * a copy of the run's recording, screenshots and files.upload outputs in Mobilerun
       * storage under that folder (counts against storage). May contain {{meta.<name>}}
       * (for example {{meta.shortDate}} = YYMMDD, {{meta.fileTime}} = HH-mm, in the
       * trigger timezone) and {{event.payload.<field>}} placeholders, resolved once per
       * run so every artifact of that run lands in the same folder. Each substituted
       * value must be a single safe folder name (no "/", "\", "..", control characters);
       * otherwise delivery fails with invalid_delivery_folder. For OneDrive and Google
       * Drive, screenshots are delivered directly into the resolved folder with a
       * placeholder folder, and into a per-run "<flow>-<timestamp>-<id>-screenshots"
       * subfolder with a static folder. Mobilerun copies always go directly into the
       * folder.
       */
      folder?: string;

      recording?: Delivery.Recording;

      screenshots?: unknown;
    }

    export namespace Delivery {
      export interface Recording {
        filename: string;
      }
    }

    export interface RecordingPolicy {
      mode: 'off' | 'flow' | 'selected_steps';
    }
  }

  export interface Variant1 {
    draft: Variant1.Draft;

    agentId?: string;

    contract?: Variant1.Contract;

    verify?: Variant1.Verify;
  }

  export namespace Variant1 {
    export interface Draft {
      actions: Array<Draft.Action>;

      flow: Draft.Flow;

      trigger: { [key: string]: unknown };
    }

    export namespace Draft {
      export interface Action {
        catalogEntryId: string;

        name: string;

        position: number;

        role: string;

        description?: string;

        params?: { [key: string]: unknown };
      }

      export interface Flow {
        cooldownScope?: 'flow' | 'device';

        cooldownSeconds?: number | null;

        delivery?: Flow.Delivery;

        description?: string;

        deviceIds?: Array<string>;

        executionMode?: 'device' | 'cloud';

        healthMonitoringEnabled?: boolean;

        name?: string;

        recordingPolicy?: Flow.RecordingPolicy;

        selfHealingEnabled?: boolean;

        selfHealingMaxAttempts?: number;
      }

      export namespace Flow {
        export interface Delivery {
          destination: 'mobilerun' | 'one_drive' | 'google_drive';

          /**
           * Absolute destination folder. For destination mobilerun, a folder turns on saving
           * a copy of the run's recording, screenshots and files.upload outputs in Mobilerun
           * storage under that folder (counts against storage). May contain {{meta.<name>}}
           * (for example {{meta.shortDate}} = YYMMDD, {{meta.fileTime}} = HH-mm, in the
           * trigger timezone) and {{event.payload.<field>}} placeholders, resolved once per
           * run so every artifact of that run lands in the same folder. Each substituted
           * value must be a single safe folder name (no "/", "\", "..", control characters);
           * otherwise delivery fails with invalid_delivery_folder. For OneDrive and Google
           * Drive, screenshots are delivered directly into the resolved folder with a
           * placeholder folder, and into a per-run "<flow>-<timestamp>-<id>-screenshots"
           * subfolder with a static folder. Mobilerun copies always go directly into the
           * folder.
           */
          folder?: string;

          recording?: Delivery.Recording;

          screenshots?: unknown;
        }

        export namespace Delivery {
          export interface Recording {
            filename: string;
          }
        }

        export interface RecordingPolicy {
          mode: 'off' | 'flow' | 'selected_steps';
        }
      }
    }

    export interface Contract {
      /**
       * Required without profile. Ignored with agent_routine; derived from
       * meta.sink.type.
       */
      deliverable?: 'none' | 'file' | 'chat' | 'integration';

      executionTarget?: Contract.ExecutionTarget;

      /**
       * Ignored with agent_routine; derived from the action graph.
       */
      integrationRole?: string;

      meta?: Contract.Meta;

      /**
       * Ignored with agent_routine; derived from the action graph.
       */
      producerRoles?: Array<string>;

      /**
       * For agent_routine, contract.meta owns trigger activation, eventType,
       * scheduleRule and timezone. Draft timing copies are deprecated and ignored;
       * deploy still checks the types of supplied copies, while public full-draft
       * trigger objects retain their existing loose structure. For agent_routine,
       * contract.meta.flow owns healthMonitoringEnabled, selfHealingEnabled,
       * selfHealingMaxAttempts and explicit recordingMode. Draft setting copies are
       * deprecated and ignored after type checking. When metadata omits recordingMode,
       * the draft recordingPolicy still applies (implicitly off when absent).
       */
      profile?: 'agent_routine';

      slug?: string;

      /**
       * Ignored with agent_routine; derived from the action graph.
       */
      uploadRole?: string;
    }

    export namespace Contract {
      export interface ExecutionTarget {
        apiKey: ExecutionTarget.Full | ExecutionTarget.Permissions;

        functionId: string;

        kind: 'function';

        manifestSha256: string;

        sha256: string;

        version: number;
      }

      export namespace ExecutionTarget {
        export interface Full {
          full: true;
        }

        export interface Permissions {
          permissions: { [key: string]: Array<string> };
        }
      }

      export interface Meta {
        flow: Meta.Flow;

        sink: Meta.Sink;

        timezone: string | null;

        trigger: Meta.Trigger;

        verification: 'rules' | 'agent_review' | 'rules_then_review' | 'none';

        cloudActions?: Array<Meta.CloudAction>;

        outputFilename?: string | null;

        /**
         * Absent means version 1 (internal service.method names); version 2 signs public
         * step names. Signed records are never rewritten.
         */
        version?: 1 | 2;
      }

      export namespace Meta {
        export interface Flow {
          healthMonitoringEnabled: boolean;

          selfHealingEnabled: boolean;

          selfHealingMaxAttempts: number;

          recordingMode?: 'off' | 'flow' | 'selected_steps';

          resultDelivery?: 'none' | 'message' | 'wake';
        }

        export interface Sink {
          type: 'chat' | 'file' | 'webhook';

          endpointId?: string | null;
        }

        export interface Trigger {
          cadence: string | null;

          eventType: string | null;

          scheduleRule: Trigger.ScheduleRule;

          timezone: string | null;

          type: 'schedule' | 'app_event' | 'device_event' | 'platform_event' | 'custom';

          /**
           * Optional; derived from trigger.type with agent_routine.
           */
          activation?: 'event' | 'schedule' | 'custom';
        }

        export namespace Trigger {
          export interface ScheduleRule {
            type: 'once' | 'cron' | 'recurring';

            /**
             * ISO 8601 datetime (for type=once)
             */
            dateTime?: string;

            /**
             * Cron expression (for type=cron)
             */
            expression?: string;

            /**
             * Optional per-occurrence random window around the nominal schedule time
             */
            jitter?: ScheduleRule.Jitter;

            /**
             * RRULE string (for type=recurring)
             */
            rrule?: string;

            [k: string]: unknown;
          }

          export namespace ScheduleRule {
            /**
             * Optional per-occurrence random window around the nominal schedule time
             */
            export interface Jitter {
              afterMinutes?: number;

              beforeMinutes?: number;
            }
          }
        }

        export interface CloudAction {
          method: string;

          role: string;
        }
      }
    }

    export interface Verify {
      deviceId?: string;

      payload?: { [key: string]: unknown };
    }
  }
}

export interface RoutineVerifyParams {
  /**
   * Client-supplied idempotency key. A repeat request for the same (flow,
   * invocationId) returns the existing verification run (`deduplicated: true`,
   * HTTP 200) instead of enqueuing another.
   */
  invocationId: string;

  /**
   * Device to run the verification on. Must be one the flow is bound to. Optional
   * only when the flow is bound to exactly one device (that device is used);
   * otherwise required.
   */
  deviceId?: string;

  payload?: { [key: string]: unknown };
}

Routines.Runs = Runs;
Routines.Batches = Batches;
Routines.BatchSchedules = BatchSchedules;
Routines.ScheduledRuns = ScheduledRuns;
Routines.State = State;
Routines.Actions = Actions;
Routines.Delivery = DeliveryAPIDelivery;
Routines.Repairs = Repairs;
Routines.Document = Document;

export declare namespace Routines {
  export {
    type RoutineCreateResponse as RoutineCreateResponse,
    type RoutineRetrieveResponse as RoutineRetrieveResponse,
    type RoutineUpdateResponse as RoutineUpdateResponse,
    type RoutineListResponse as RoutineListResponse,
    type RoutineDeleteResponse as RoutineDeleteResponse,
    type RoutineActivateResponse as RoutineActivateResponse,
    type RoutineCapacityResponse as RoutineCapacityResponse,
    type RoutineCloneResponse as RoutineCloneResponse,
    type RoutineDryRunResponse as RoutineDryRunResponse,
    type RoutineRunResponse as RoutineRunResponse,
    type RoutineTemplateContextResponse as RoutineTemplateContextResponse,
    type RoutineUnblockResponse as RoutineUnblockResponse,
    type RoutineValidateResponse as RoutineValidateResponse,
    type RoutineVerifyResponse as RoutineVerifyResponse,
    type RoutineCreateParams as RoutineCreateParams,
    type RoutineUpdateParams as RoutineUpdateParams,
    type RoutineListParams as RoutineListParams,
    type RoutineActivateParams as RoutineActivateParams,
    type RoutineCapacityParams as RoutineCapacityParams,
    type RoutineCloneParams as RoutineCloneParams,
    type RoutineDryRunParams as RoutineDryRunParams,
    type RoutineRunParams as RoutineRunParams,
    type RoutineTemplateContextParams as RoutineTemplateContextParams,
    type RoutineValidateParams as RoutineValidateParams,
    type RoutineVerifyParams as RoutineVerifyParams,
  };

  export {
    Runs as Runs,
    type RunRetrieveResponse as RunRetrieveResponse,
    type RunListResponse as RunListResponse,
    type RunAbortResponse as RunAbortResponse,
    type RunMetricsResponse as RunMetricsResponse,
    type RunRetrieveParams as RunRetrieveParams,
    type RunListParams as RunListParams,
    type RunMetricsParams as RunMetricsParams,
  };

  export {
    Batches as Batches,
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

  export {
    BatchSchedules as BatchSchedules,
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
    ScheduledRuns as ScheduledRuns,
    type ScheduledRunCreateResponse as ScheduledRunCreateResponse,
    type ScheduledRunListResponse as ScheduledRunListResponse,
    type ScheduledRunCancelResponse as ScheduledRunCancelResponse,
    type ScheduledRunCreateParams as ScheduledRunCreateParams,
    type ScheduledRunListParams as ScheduledRunListParams,
    type ScheduledRunCancelParams as ScheduledRunCancelParams,
  };

  export {
    State as State,
    type StateListResponse as StateListResponse,
    type StateDeleteResponse as StateDeleteResponse,
    type StateListVersionsResponse as StateListVersionsResponse,
    type StateDeleteParams as StateDeleteParams,
    type StateListVersionsParams as StateListVersionsParams,
  };

  export {
    Actions as Actions,
    type ActionCreateResponse as ActionCreateResponse,
    type ActionListResponse as ActionListResponse,
    type ActionDeleteResponse as ActionDeleteResponse,
    type ActionReplaceResponse as ActionReplaceResponse,
    type ActionCreateParams as ActionCreateParams,
    type ActionDeleteParams as ActionDeleteParams,
    type ActionReplaceParams as ActionReplaceParams,
  };

  export {
    DeliveryAPIDelivery as Delivery,
    type DeliveryRetrieveResponse as DeliveryRetrieveResponse,
    type DeliveryUpdateResponse as DeliveryUpdateResponse,
    type DeliveryOptionsResponse as DeliveryOptionsResponse,
    type DeliveryUpdateParams as DeliveryUpdateParams,
  };

  export {
    Repairs as Repairs,
    type RepairRetrieveResponse as RepairRetrieveResponse,
    type RepairListResponse as RepairListResponse,
    type RepairRetrieveParams as RepairRetrieveParams,
  };

  export {
    Document as Document,
    type DocumentCreateResponse as DocumentCreateResponse,
    type DocumentRetrieveResponse as DocumentRetrieveResponse,
    type DocumentReplaceResponse as DocumentReplaceResponse,
    type DocumentSchemaResponse as DocumentSchemaResponse,
    type DocumentValidateResponse as DocumentValidateResponse,
    type DocumentCreateParams as DocumentCreateParams,
    type DocumentReplaceParams as DocumentReplaceParams,
    type DocumentSchemaParams as DocumentSchemaParams,
    type DocumentValidateParams as DocumentValidateParams,
  };
}
