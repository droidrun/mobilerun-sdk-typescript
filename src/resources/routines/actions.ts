// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Actions extends APIResource {
  /**
   * Append a single action to a flow at the given `position`, optionally nesting it
   * under a `parentFlowActionId` or supplying its own `children`. Supports a
   * `nameOverride`, param `overrides`, and `continueOnError`. Returns 404 if the
   * flow does not exist.
   *
   * Supports an optional `Idempotency-Key` header (1-255 printable ASCII
   * characters). Replays with the same key and an identical body return the original
   * 201; a changed body under the same key returns 422 `idempotency_key_reused`.
   */
  create(
    flowID: string,
    body: ActionCreateParams,
    options?: RequestOptions,
  ): APIPromise<ActionCreateResponse> {
    return this._client.post(path`/routines/${flowID}/actions`, { body, ...options });
  }

  /**
   * Return the ordered list of actions attached to a flow, including any nested
   * child actions. Returns 404 if the flow does not exist.
   */
  list(flowID: string, options?: RequestOptions): APIPromise<ActionListResponse> {
    return this._client.get(path`/routines/${flowID}/actions`, options);
  }

  /**
   * Remove a single action from a flow by its `flowActionId`. Returns 404 if the
   * flow or flow action does not exist.
   */
  delete(
    flowActionID: string,
    params: ActionDeleteParams,
    options?: RequestOptions,
  ): APIPromise<ActionDeleteResponse> {
    const { flowId } = params;
    return this._client.delete(path`/routines/${flowId}/actions/${flowActionID}`, options);
  }

  /**
   * Replace a flow's entire action list with the supplied set (at least one
   * required). Each action references an `actionId` and a unique `position`, and may
   * include nested `children`, a `nameOverride`, param `overrides`, and a
   * `continueOnError` flag. Returns 404 if the flow does not exist.
   */
  replace(
    flowID: string,
    body: ActionReplaceParams,
    options?: RequestOptions,
  ): APIPromise<ActionReplaceResponse> {
    return this._client.put(path`/routines/${flowID}/actions`, { body, ...options });
  }
}

export interface ActionCreateResponse {
  data: ActionCreateResponse.Data;
}

export namespace ActionCreateResponse {
  export interface Data {
    id: string;

    actionId: string;

    continueOnError: boolean;

    createdAt: string | null;

    flowId: string;

    key: string;

    nameOverride: string | null;

    overrides: Data.Overrides | null;

    parentFlowActionId: string | null;

    position: number;

    /**
     * Selected for per-step recording under the flow's "selected_steps" recording
     * policy.
     */
    recordingEnabled: boolean;
  }

  export namespace Data {
    export interface Overrides {
      params?: { [key: string]: unknown };
    }
  }
}

export interface ActionListResponse {
  data: Array<ActionListResponse.Data>;
}

export namespace ActionListResponse {
  export interface Data {
    id: string;

    actionId: string;

    continueOnError: boolean;

    createdAt: string | null;

    flowId: string;

    key: string;

    nameOverride: string | null;

    overrides: Data.Overrides | null;

    parentFlowActionId: string | null;

    position: number;

    /**
     * Selected for per-step recording under the flow's "selected_steps" recording
     * policy.
     */
    recordingEnabled: boolean;
  }

  export namespace Data {
    export interface Overrides {
      params?: { [key: string]: unknown };
    }
  }
}

export interface ActionDeleteResponse {
  message: string;
}

export interface ActionReplaceResponse {
  data: Array<ActionReplaceResponse.Data>;
}

export namespace ActionReplaceResponse {
  export interface Data {
    id: string;

    actionId: string;

    continueOnError: boolean;

    createdAt: string | null;

    flowId: string;

    key: string;

    nameOverride: string | null;

    overrides: Data.Overrides | null;

    parentFlowActionId: string | null;

    position: number;

    /**
     * Selected for per-step recording under the flow's "selected_steps" recording
     * policy.
     */
    recordingEnabled: boolean;
  }

  export namespace Data {
    export interface Overrides {
      params?: { [key: string]: unknown };
    }
  }
}

export interface ActionCreateParams {
  actionId: string;

  position: number;

  children?: Array<ActionCreateParams.Child>;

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

  overrides?: ActionCreateParams.Overrides | null;

  parentFlowActionId?: string | null;

  recordingEnabled?: boolean;
}

export namespace ActionCreateParams {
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

export interface ActionDeleteParams {
  flowId: string;
}

export interface ActionReplaceParams {
  actions: Array<ActionReplaceParams.Action>;
}

export namespace ActionReplaceParams {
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
}

export declare namespace Actions {
  export {
    type ActionCreateResponse as ActionCreateResponse,
    type ActionListResponse as ActionListResponse,
    type ActionDeleteResponse as ActionDeleteResponse,
    type ActionReplaceResponse as ActionReplaceResponse,
    type ActionCreateParams as ActionCreateParams,
    type ActionDeleteParams as ActionDeleteParams,
    type ActionReplaceParams as ActionReplaceParams,
  };
}
