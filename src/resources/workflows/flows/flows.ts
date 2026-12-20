// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as Shared from '../../shared';
import * as ActionsAPI from './actions';
import {
  ActionAddParams,
  ActionAddResponse,
  ActionListResponse,
  ActionRemoveParams,
  ActionRemoveResponse,
  ActionReplaceParams,
  ActionReplaceResponse,
  Actions,
} from './actions';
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
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Flows extends APIResource {
  scheduledRuns: ScheduledRunsAPI.ScheduledRuns = new ScheduledRunsAPI.ScheduledRuns(this._client);
  actions: ActionsAPI.Actions = new ActionsAPI.Actions(this._client);
  state: StateAPI.State = new StateAPI.State(this._client);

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
   *
   * @deprecated
   */
  create(body: FlowCreateParams, options?: RequestOptions): APIPromise<FlowCreateResponse> {
    return this._client.post('/flows', { body, ...options });
  }

  /**
   * Fetch a single flow by its ID, including its trigger binding, configuration, and
   * current status. Returns 404 if no flow matches.
   *
   * @deprecated
   */
  retrieve(flowID: string, options?: RequestOptions): APIPromise<FlowRetrieveResponse> {
    return this._client.get(path`/flows/${flowID}`, options);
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
   *
   * @deprecated
   */
  update(
    flowID: string,
    body: FlowUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FlowUpdateResponse> {
    return this._client.patch(path`/flows/${flowID}`, { body, ...options });
  }

  /**
   * Return a paginated list of flows. Supports filtering by `agentId` (UUID or
   * `unassigned`; omit for all buckets), `triggerId`, `enabled`, one or more health
   * `status` values (healthy, failing, blocked), `mine` (flows created by the
   * calling actor), `createdBy` (flows created by a given actor id — mutually
   * exclusive with `mine`), plus free-text `search` and ordering.
   *
   * @deprecated
   */
  list(
    query: FlowListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FlowListResponse> {
    return this._client.get('/flows', { query, ...options });
  }

  /**
   * Terminally archive a flow by its ID. Archived flows cannot be restored and are
   * hidden from customer reads. Repeating the request is idempotent for the owner.
   * Files saved by its runs are deleted with it.
   *
   * @deprecated
   */
  delete(flowID: string, options?: RequestOptions): APIPromise<FlowDeleteResponse> {
    return this._client.delete(path`/flows/${flowID}`, options);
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
   *
   * @deprecated
   */
  activate(
    flowID: string,
    body: FlowActivateParams,
    options?: RequestOptions,
  ): APIPromise<FlowActivateResponse> {
    return this._client.post(path`/flows/${flowID}/activate`, { body, ...options });
  }

  /**
   * Returns the environment routine limit and remaining capacity for this owner and
   * agent bucket, counting enabled and disabled non-deleted flows. Omit agentId (or
   * use unassigned) for the unassigned bucket. This is advisory; create and clone
   * enforce admission under a bucket lock.
   *
   * @deprecated
   */
  capacity(
    query: FlowCapacityParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FlowCapacityResponse> {
    return this._client.get('/flows/capacity', { query, ...options });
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
   *
   * @deprecated
   */
  clone(
    flowID: string,
    body: FlowCloneParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FlowCloneResponse> {
    return this._client.post(path`/flows/${flowID}/clone`, { body, ...options });
  }

  /**
   * Atomically creates the trigger, actions and disabled flow. Body: {document}.
   * Optional Idempotency-Key fingerprints the canonical document; identical retries
   * reload the resource, changed documents return idempotency_key_reused. The owner
   * can enable a routine with at least one step directly through PATCH
   * /flows/{flowId} using enabled: true or lifecycleStatus: "enabled", without
   * verification. For the verified path used by agent deploys, call POST
   * /flows/{flowId}/verify then POST /flows/{flowId}/activate; activation requires a
   * successful verification of the current graph.
   *
   * @deprecated
   */
  createFromDocument(
    body: FlowCreateFromDocumentParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FlowCreateFromDocumentResponse> {
    return this._client.post('/flows/document', { body, ...options });
  }

  /**
   * Return the recording/delivery readiness for a flow (recording mode, whether
   * delivery can include the recording, whether a files.upload action exists, the
   * first direct OneDrive/Google Drive upload step if any) plus, per destination,
   * whether the flow owner has an active connection. Returns 404 if the flow does
   * not exist.
   *
   * @deprecated
   */
  deliveryOptions(flowID: string, options?: RequestOptions): APIPromise<FlowDeliveryOptionsResponse> {
    return this._client.get(path`/flows/${flowID}/delivery-options`, options);
  }

  /**
   * The optional agent_routine profile lists only agent-eligible steps. This is
   * authoring guidance; backend validation remains authoritative.
   *
   * @deprecated
   */
  documentSchema(
    query: FlowDocumentSchemaParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FlowDocumentSchemaResponse> {
    return this._client.get('/flows/document-schema', { query, ...options });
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
   *
   * @deprecated
   */
  dryRun(
    flowID: string,
    body: FlowDryRunParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FlowDryRunResponse> {
    return this._client.post(path`/flows/${flowID}/dry-run`, { body, ...options });
  }

  /**
   * List self-healing repair episodes
   *
   * @deprecated
   */
  listRepairs(flowID: string, options?: RequestOptions): APIPromise<FlowListRepairsResponse> {
    return this._client.get(path`/flows/${flowID}/repairs`, options);
  }

  /**
   * Body: {document}. Preserves enabled state. Omitted settings preserves all stored
   * settings; present settings replaces them, with absent fields defaulted. Agent
   * routines require a new version deployed through the agent. Omitted description,
   * devices and trigger options clear their values. Shared triggers return
   * trigger_shared and agent-managed routines return routine_agent_managed (409);
   * shared action definitions are never modified. To enable a disabled routine with
   * at least one step, the owner can PATCH /flows/{flowId} with enabled: true or
   * lifecycleStatus: "enabled", without verification. For the verified path used by
   * agent deploys, call POST /flows/{flowId}/verify then POST
   * /flows/{flowId}/activate; activation requires a successful verification of the
   * current graph.
   *
   * @deprecated
   */
  replaceDocument(
    flowID: string,
    body: FlowReplaceDocumentParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FlowReplaceDocumentResponse> {
    return this._client.put(path`/flows/${flowID}/document`, { body, ...options });
  }

  /**
   * Returns the canonical routine document, including delivery, recording, health,
   * cooldown, owner wake and scheduled inputs. Unsupported stored behavior returns
   * document_unsupported with JSON Pointer paths.
   *
   * @deprecated
   */
  retrieveDocument(flowID: string, options?: RequestOptions): APIPromise<FlowRetrieveDocumentResponse> {
    return this._client.get(path`/flows/${flowID}/document`, options);
  }

  /**
   * Get a self-healing repair episode
   *
   * @deprecated
   */
  retrieveRepair(
    episodeID: string,
    params: FlowRetrieveRepairParams,
    options?: RequestOptions,
  ): APIPromise<FlowRetrieveRepairResponse> {
    const { flowId } = params;
    return this._client.get(path`/flows/${flowId}/repairs/${episodeID}`, options);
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
   *
   * @deprecated
   */
  run(
    flowID: string,
    body: FlowRunParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FlowRunResponse> {
    return this._client.post(path`/flows/${flowID}/run`, { body, ...options });
  }

  /**
   * Get flow template context
   *
   * @deprecated
   */
  templateContext(
    query: FlowTemplateContextParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FlowTemplateContextResponse> {
    return this._client.get('/flows/template-context', { query, ...options });
  }

  /**
   * Clear a flow's blocked status after fixing the underlying issue. Idempotent: a
   * non-blocked flow is returned unchanged, preserving failure evidence and
   * timestamps without function or device preflight.
   *
   * @deprecated
   */
  unblock(flowID: string, options?: RequestOptions): APIPromise<FlowUnblockResponse> {
    return this._client.post(path`/flows/${flowID}/unblock`, options);
  }

  /**
   * Validate a flow
   *
   * @deprecated
   */
  validate(body: FlowValidateParams, options?: RequestOptions): APIPromise<FlowValidateResponse> {
    return this._client.post('/flows/validate', { body, ...options });
  }

  /**
   * Validates graph, settings and scheduled inputs without writing. Disconnected
   * delivery destinations produce warnings; create and replace enforce the existing
   * delivery connection checks.
   *
   * @deprecated
   */
  validateDocument(
    body: FlowValidateDocumentParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FlowValidateDocumentResponse> {
    return this._client.post('/flows/document/validate', { body, ...options });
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
   *
   * @deprecated
   */
  verify(flowID: string, body: FlowVerifyParams, options?: RequestOptions): APIPromise<FlowVerifyResponse> {
    return this._client.post(path`/flows/${flowID}/verify`, { body, ...options });
  }
}

export interface FlowCreateResponse {
  data: FlowCreateResponse.Data;
}

export namespace FlowCreateResponse {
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

export interface FlowRetrieveResponse {
  data: FlowRetrieveResponse.Data;
}

export namespace FlowRetrieveResponse {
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

export interface FlowUpdateResponse {
  data: FlowUpdateResponse.Data;
}

export namespace FlowUpdateResponse {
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

export interface FlowListResponse {
  items: Array<FlowListResponse.Item>;

  pagination: Shared.Pagination;
}

export namespace FlowListResponse {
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

export interface FlowDeleteResponse {
  message: string;
}

export interface FlowActivateResponse {
  data: FlowActivateResponse.Data;
}

export namespace FlowActivateResponse {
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

export interface FlowCapacityResponse {
  data: FlowCapacityResponse.Data;
}

export namespace FlowCapacityResponse {
  export interface Data {
    included: number | null;

    remaining: number | null;

    status: 'available' | 'exhausted';

    used: number;
  }
}

export interface FlowCloneResponse {
  data: FlowCloneResponse.Data;
}

export namespace FlowCloneResponse {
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

export interface FlowCreateFromDocumentResponse {
  data: FlowCreateFromDocumentResponse.Data;
}

export namespace FlowCreateFromDocumentResponse {
  export interface Data {
    document: { [key: string]: unknown };

    flow: Data.Flow;
  }

  export namespace Data {
    export interface Flow {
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

      delivery: Flow.Delivery | null;

      description: string | null;

      /**
       * The phones of this routine that cannot run it right now, one entry each; empty
       * when every phone is fine. Runs skip these phones and the routine blocks only
       * when none of its phones is left. A phone returns by itself once it is fine
       * again. Empty while health monitoring is off.
       */
      deviceHealth: Array<Flow.DeviceHealth>;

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

      recordingPolicy: Flow.RecordingPolicy;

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
}

export interface FlowDeliveryOptionsResponse {
  data: FlowDeliveryOptionsResponse.Data;
}

export namespace FlowDeliveryOptionsResponse {
  export interface Data {
    canDeliverRecording: boolean;

    /**
     * Delivery destinations in their canonical order.
     */
    destinations: Array<Data.Destination>;

    directUploadStep: Data.DirectUploadStep | null;

    hasFilesUpload: boolean;

    recordingMode: 'off' | 'flow' | 'selected_steps';
  }

  export namespace Data {
    export interface Destination {
      connection: 'connected' | 'not_connected' | 'expired' | 'unknown';

      connectKey: string;

      /**
       * The folder a rule without one delivers to here, null when the destination needs
       * none. Render it; do not compute it. Each run saves into
       * `{folder}/runs/<runId>/`, a batch run into
       * `{folder}/batches/<batchId>/runs/<runId>/`.
       */
      defaultFolder: string | null;

      /**
       * Formats the destination accepts.
       */
      formats: Array<'files' | 'zip'>;

      iconUrl: string | null;

      /**
       * Run artifacts the routine can deliver here. Render these; do not hard-code them.
       */
      include: Array<'output' | 'screenshot' | 'recording' | 'log'>;

      key: 'mobilerun' | 'one_drive' | 'google_drive';

      /**
       * Per include kind, the packaging it can be delivered in here. A rule is refused
       * when its packaging is outside the values of any kind it includes.
       */
      kinds: Array<Destination.Kind>;

      label: string;

      /**
       * Retention modes the destination accepts: keep forever, or for a number of days.
       */
      retention: Array<'forever' | 'days'>;

      /**
       * Storage modes accepted here.
       */
      storage: Array<'copy' | 'link'>;
    }

    export namespace Destination {
      export interface Kind {
        formats: Array<'files' | 'zip'>;

        kind: 'output' | 'screenshot' | 'recording' | 'log';

        retention: Array<'forever' | 'days'>;

        storage: Array<'copy' | 'link'>;
      }
    }

    export interface DirectUploadStep {
      flowActionId: string;

      name: string;
    }
  }
}

export type FlowDocumentSchemaResponse = { [key: string]: unknown };

export interface FlowDryRunResponse {
  data: FlowDryRunResponse.Data;
}

export namespace FlowDryRunResponse {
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

export interface FlowListRepairsResponse {
  data: Array<FlowListRepairsResponse.Data>;
}

export namespace FlowListRepairsResponse {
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

export interface FlowReplaceDocumentResponse {
  data: FlowReplaceDocumentResponse.Data;
}

export namespace FlowReplaceDocumentResponse {
  export interface Data {
    document: { [key: string]: unknown };

    flow: Data.Flow;
  }

  export namespace Data {
    export interface Flow {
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

      delivery: Flow.Delivery | null;

      description: string | null;

      /**
       * The phones of this routine that cannot run it right now, one entry each; empty
       * when every phone is fine. Runs skip these phones and the routine blocks only
       * when none of its phones is left. A phone returns by itself once it is fine
       * again. Empty while health monitoring is off.
       */
      deviceHealth: Array<Flow.DeviceHealth>;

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

      recordingPolicy: Flow.RecordingPolicy;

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
}

export interface FlowRetrieveDocumentResponse {
  data: { [key: string]: unknown };
}

export interface FlowRetrieveRepairResponse {
  data: FlowRetrieveRepairResponse.Data;
}

export namespace FlowRetrieveRepairResponse {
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

export interface FlowRunResponse {
  data: FlowRunResponse.Data;
}

export namespace FlowRunResponse {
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

export interface FlowTemplateContextResponse {
  data: FlowTemplateContextResponse.Data;
}

export namespace FlowTemplateContextResponse {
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

export interface FlowUnblockResponse {
  data: FlowUnblockResponse.Data;
}

export namespace FlowUnblockResponse {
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

export interface FlowValidateResponse {
  data: FlowValidateResponse.Data;
}

export namespace FlowValidateResponse {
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

export interface FlowValidateDocumentResponse {
  data: FlowValidateDocumentResponse.Data;
}

export namespace FlowValidateDocumentResponse {
  export interface Data {
    errors: Array<Data.Error>;

    valid: boolean;

    warnings: Array<Data.Warning>;
  }

  export namespace Data {
    export interface Error {
      code: string;

      /**
       * RFC 6901 JSON Pointer; empty string is the document root
       */
      field: string;

      message: string;

      repair: Error.Repair;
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
    }
  }
}

export interface FlowVerifyResponse {
  data: FlowVerifyResponse.Data;
}

export namespace FlowVerifyResponse {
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

export interface FlowCreateParams {
  name: string;

  actions?: Array<FlowCreateParams.Action>;

  cooldownScope?: 'flow' | 'device';

  cooldownSeconds?: number | null;

  delivery?: FlowCreateParams.Delivery;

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

  recordingPolicy?: FlowCreateParams.RecordingPolicy;

  saveSandboxLogs?: boolean;

  selfHealingEnabled?: boolean;

  selfHealingMaxAttempts?: number;

  /**
   * Trigger created together with the flow in one transaction. Send either
   * `triggerId` or `trigger`.
   */
  trigger?: FlowCreateParams.Trigger;

  /**
   * Existing trigger to bind. Public create takes either `triggerId` or `trigger`.
   */
  triggerId?: string;
}

export namespace FlowCreateParams {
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

export interface FlowUpdateParams {
  /**
   * Replaces the whole step list in the same transaction (same rules as PUT
   * /flows/{flowId}/actions). Omit to leave the steps untouched.
   */
  actions?: Array<FlowUpdateParams.Action>;

  cooldownScope?: 'flow' | 'device';

  cooldownSeconds?: number | null;

  delivery?: FlowUpdateParams.Delivery | null;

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

  recordingPolicy?: FlowUpdateParams.RecordingPolicy;

  saveSandboxLogs?: boolean;

  selfHealingEnabled?: boolean;

  selfHealingMaxAttempts?: number;

  /**
   * Trigger edits applied in the same transaction as the flow fields and `actions`.
   * Same rules as PATCH /triggers/{triggerId}. A trigger shared with another routine
   * is copied for this routine first. Mutually exclusive with `triggerId`.
   */
  trigger?: FlowUpdateParams.Trigger;

  triggerId?: string;
}

export namespace FlowUpdateParams {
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

export interface FlowListParams {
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

export interface FlowActivateParams {
  verificationExecutionId: string;
}

export interface FlowCapacityParams {
  /**
   * Agent bucket UUID or unassigned. Omit on list to include every bucket; omit on
   * capacity for unassigned.
   */
  agentId?: (string & {}) | 'unassigned';
}

export interface FlowCloneParams {
  deviceIds?: Array<string>;

  name?: string;
}

export interface FlowCreateFromDocumentParams {
  /**
   * Routine document; format at GET /flows/document-schema
   */
  document?: unknown;
}

export interface FlowDocumentSchemaParams {
  profile?: 'agent_routine';
}

export interface FlowDryRunParams {
  payload?: { [key: string]: unknown };
}

export interface FlowReplaceDocumentParams {
  /**
   * Routine document; format at GET /flows/document-schema
   */
  document?: unknown;
}

export interface FlowRetrieveRepairParams {
  flowId: string;
}

export interface FlowRunParams {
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

export interface FlowTemplateContextParams {
  templateResolutionVersion?: number;
}

export type FlowValidateParams = FlowValidateParams.Variant0 | FlowValidateParams.Variant1;

export declare namespace FlowValidateParams {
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

export interface FlowValidateDocumentParams {
  /**
   * Routine document; format at GET /flows/document-schema
   */
  document?: unknown;
}

export interface FlowVerifyParams {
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

Flows.ScheduledRuns = ScheduledRuns;
Flows.Actions = Actions;
Flows.State = State;

export declare namespace Flows {
  export {
    type FlowCreateResponse as FlowCreateResponse,
    type FlowRetrieveResponse as FlowRetrieveResponse,
    type FlowUpdateResponse as FlowUpdateResponse,
    type FlowListResponse as FlowListResponse,
    type FlowDeleteResponse as FlowDeleteResponse,
    type FlowActivateResponse as FlowActivateResponse,
    type FlowCapacityResponse as FlowCapacityResponse,
    type FlowCloneResponse as FlowCloneResponse,
    type FlowCreateFromDocumentResponse as FlowCreateFromDocumentResponse,
    type FlowDeliveryOptionsResponse as FlowDeliveryOptionsResponse,
    type FlowDocumentSchemaResponse as FlowDocumentSchemaResponse,
    type FlowDryRunResponse as FlowDryRunResponse,
    type FlowListRepairsResponse as FlowListRepairsResponse,
    type FlowReplaceDocumentResponse as FlowReplaceDocumentResponse,
    type FlowRetrieveDocumentResponse as FlowRetrieveDocumentResponse,
    type FlowRetrieveRepairResponse as FlowRetrieveRepairResponse,
    type FlowRunResponse as FlowRunResponse,
    type FlowTemplateContextResponse as FlowTemplateContextResponse,
    type FlowUnblockResponse as FlowUnblockResponse,
    type FlowValidateResponse as FlowValidateResponse,
    type FlowValidateDocumentResponse as FlowValidateDocumentResponse,
    type FlowVerifyResponse as FlowVerifyResponse,
    type FlowCreateParams as FlowCreateParams,
    type FlowUpdateParams as FlowUpdateParams,
    type FlowListParams as FlowListParams,
    type FlowActivateParams as FlowActivateParams,
    type FlowCapacityParams as FlowCapacityParams,
    type FlowCloneParams as FlowCloneParams,
    type FlowCreateFromDocumentParams as FlowCreateFromDocumentParams,
    type FlowDocumentSchemaParams as FlowDocumentSchemaParams,
    type FlowDryRunParams as FlowDryRunParams,
    type FlowReplaceDocumentParams as FlowReplaceDocumentParams,
    type FlowRetrieveRepairParams as FlowRetrieveRepairParams,
    type FlowRunParams as FlowRunParams,
    type FlowTemplateContextParams as FlowTemplateContextParams,
    type FlowValidateParams as FlowValidateParams,
    type FlowValidateDocumentParams as FlowValidateDocumentParams,
    type FlowVerifyParams as FlowVerifyParams,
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
    Actions as Actions,
    type ActionListResponse as ActionListResponse,
    type ActionAddResponse as ActionAddResponse,
    type ActionRemoveResponse as ActionRemoveResponse,
    type ActionReplaceResponse as ActionReplaceResponse,
    type ActionAddParams as ActionAddParams,
    type ActionRemoveParams as ActionRemoveParams,
    type ActionReplaceParams as ActionReplaceParams,
  };

  export {
    State as State,
    type StateListResponse as StateListResponse,
    type StateDeleteResponse as StateDeleteResponse,
    type StateListVersionsResponse as StateListVersionsResponse,
    type StateDeleteParams as StateDeleteParams,
    type StateListVersionsParams as StateListVersionsParams,
  };
}
