// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class Events extends APIResource {
  /**
   * Simulate an event against all configured flows. Returns which flows would match
   * and what actions would run, without storing the event or enqueuing jobs.
   */
  dryRun(body: EventDryRunParams, options?: RequestOptions): APIPromise<EventDryRunResponse> {
    return this._client.post('/events/dry-run', { body, ...options });
  }

  /**
   * Ingest an event for trigger evaluation. Returns immediately with 202 Accepted.
   */
  ingest(body: EventIngestParams, options?: RequestOptions): APIPromise<EventIngestResponse> {
    return this._client.post('/events/ingest', { body, ...options });
  }
}

export interface EventDryRunResponse {
  data: EventDryRunResponse.Data;
}

export namespace EventDryRunResponse {
  export interface Data {
    matchedFlows: Array<Data.MatchedFlow>;

    validation: Data.Validation;
  }

  export namespace Data {
    export interface MatchedFlow {
      actions: Array<MatchedFlow.Action>;

      flow: MatchedFlow.Flow;

      gates: MatchedFlow.Gates;

      trigger: MatchedFlow.Trigger;

      wouldFire: boolean;
    }

    export namespace MatchedFlow {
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

      export interface Gates {
        blocked: boolean;

        cooldownActive: boolean | null;

        deviceAttached: boolean;

        deviceIds: Array<string>;

        enabled: boolean;
      }

      export interface Trigger {
        id: string;

        activation: 'event' | 'schedule' | 'custom';

        createdAt: string | null;

        createdBy: string | null;

        customPayloadSchema: { [key: string]: unknown } | null;

        description: string | null;

        eventType: string | null;

        name: string;

        ownerId: string;

        payload: { [key: string]: unknown } | null;

        scheduleRule: Trigger.ScheduleRule;

        timezone: string | null;

        updatedAt: string | null;

        /**
         * @deprecated Deprecated: use ownerId (tenancy) / createdBy (actor).
         */
        userId: string;

        conditions?: unknown;

        nextFireTime?: string | null;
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

export interface EventIngestResponse {
  eventId: string;
}

export interface EventDryRunParams {
  eventType: string;

  deviceId?: string;

  payload?: { [key: string]: unknown };
}

export interface EventIngestParams {
  eventType: string;

  deviceId?: string;

  payload?: { [key: string]: unknown };
}

export declare namespace Events {
  export {
    type EventDryRunResponse as EventDryRunResponse,
    type EventIngestResponse as EventIngestResponse,
    type EventDryRunParams as EventDryRunParams,
    type EventIngestParams as EventIngestParams,
  };
}
