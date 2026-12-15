// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Document extends APIResource {
  /**
   * Atomically creates the trigger, actions and disabled flow. Body: {document}.
   * Optional Idempotency-Key fingerprints the canonical document; identical retries
   * reload the resource, changed documents return idempotency_key_reused. The owner
   * can enable a routine with at least one step directly through PATCH
   * /flows/{flowId} using enabled: true or lifecycleStatus: "enabled", without
   * verification. For the verified path used by agent deploys, call POST
   * /flows/{flowId}/verify then POST /flows/{flowId}/activate; activation requires a
   * successful verification of the current graph.
   */
  create(
    body: DocumentCreateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<DocumentCreateResponse> {
    return this._client.post('/routines/document', { body, ...options });
  }

  /**
   * Returns the canonical routine document, including delivery, recording, health,
   * cooldown, owner wake and scheduled inputs. Unsupported stored behavior returns
   * document_unsupported with JSON Pointer paths.
   */
  retrieve(flowID: string, options?: RequestOptions): APIPromise<DocumentRetrieveResponse> {
    return this._client.get(path`/routines/${flowID}/document`, options);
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
   */
  replace(
    flowID: string,
    body: DocumentReplaceParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<DocumentReplaceResponse> {
    return this._client.put(path`/routines/${flowID}/document`, { body, ...options });
  }

  /**
   * The optional agent_routine profile lists only agent-eligible steps. This is
   * authoring guidance; backend validation remains authoritative.
   */
  schema(
    query: DocumentSchemaParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<DocumentSchemaResponse> {
    return this._client.get('/routines/document-schema', { query, ...options });
  }

  /**
   * Validates graph, settings and scheduled inputs without writing. Disconnected
   * delivery destinations produce warnings; create and replace enforce the existing
   * delivery connection checks.
   */
  validate(
    body: DocumentValidateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<DocumentValidateResponse> {
    return this._client.post('/routines/document/validate', { body, ...options });
  }
}

export interface DocumentCreateResponse {
  data: DocumentCreateResponse.Data;
}

export namespace DocumentCreateResponse {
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

export interface DocumentRetrieveResponse {
  data: { [key: string]: unknown };
}

export interface DocumentReplaceResponse {
  data: DocumentReplaceResponse.Data;
}

export namespace DocumentReplaceResponse {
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

export type DocumentSchemaResponse = { [key: string]: unknown };

export interface DocumentValidateResponse {
  data: DocumentValidateResponse.Data;
}

export namespace DocumentValidateResponse {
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

export interface DocumentCreateParams {
  /**
   * Routine document; format at GET /flows/document-schema
   */
  document?: unknown;
}

export interface DocumentReplaceParams {
  /**
   * Routine document; format at GET /flows/document-schema
   */
  document?: unknown;
}

export interface DocumentSchemaParams {
  profile?: 'agent_routine';
}

export interface DocumentValidateParams {
  /**
   * Routine document; format at GET /flows/document-schema
   */
  document?: unknown;
}

export declare namespace Document {
  export {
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
