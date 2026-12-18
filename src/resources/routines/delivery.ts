// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Delivery extends APIResource {
  /**
   * Return the routine's global run rule: where a run delivers its artifacts, which
   * kinds (output, screenshot, recording, log), their formats, storage and
   * retention. `data` is null when the routine delivers nothing. The allowed values
   * are listed by GET /flows/{flowId}/delivery-options. Returns 404 if the flow does
   * not exist.
   */
  retrieve(flowID: string, options?: RequestOptions): APIPromise<DeliveryRetrieveResponse> {
    return this._client.get(path`/routines/${flowID}/delivery`, options);
  }

  /**
   * Partially update the routine's global run rule; omitted fields keep their value
   * and arrays are replaced as a whole. `destination` is required while delivery is
   * off, and `destination: null` switches delivery off, including the run log.
   * Values the destination does not accept (see GET
   * /flows/{flowId}/delivery-options) are refused with `delivery_invalid`, like the
   * `delivery` field of PATCH /flows/{flowId}, which maps onto the same rule.
   * Returns 404 if the flow does not exist.
   */
  update(
    flowID: string,
    body: DeliveryUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<DeliveryUpdateResponse> {
    return this._client.patch(path`/routines/${flowID}/delivery`, { body, ...options });
  }

  /**
   * Return the recording/delivery readiness for a flow (recording mode, whether
   * delivery can include the recording, whether a files.upload action exists, the
   * first direct OneDrive/Google Drive upload step if any) plus, per destination,
   * whether the flow owner has an active connection. Returns 404 if the flow does
   * not exist.
   */
  options(flowID: string, options?: RequestOptions): APIPromise<DeliveryOptionsResponse> {
    return this._client.get(path`/routines/${flowID}/delivery-options`, options);
  }
}

export interface DeliveryRetrieveResponse {
  data: DeliveryRetrieveResponse.Data | null;
}

export namespace DeliveryRetrieveResponse {
  export interface Data {
    /**
     * The folder a run delivers to while `folder` is null, null when the destination
     * needs none. Each run saves into `{folder}/runs/<runId>/`, a batch run into
     * `{folder}/batches/<batchId>/runs/<runId>/`.
     */
    defaultFolder: string | null;

    destination: 'mobilerun' | 'one_drive' | 'google_drive';

    /**
     * Absolute destination folder, null when none is set. May use the {{meta.<name>}}
     * and {{event.payload.<field>}} placeholders of the flow delivery folder.
     */
    folder: string | null;

    formats: Array<'files' | 'zip'>;

    /**
     * Run artifacts to deliver: files.upload outputs, screenshots, recording and run
     * log.
     */
    include: Array<'output' | 'screenshot' | 'recording' | 'log'>;

    recordingFilename: string | null;

    /**
     * "forever", or {"days": N} for a copy kept in Mobilerun files.
     */
    retention: 'forever' | Data.Days;

    storage: 'copy' | 'link';
  }

  export namespace Data {
    export interface Days {
      days: number;
    }
  }
}

export interface DeliveryUpdateResponse {
  data: DeliveryUpdateResponse.Data | null;
}

export namespace DeliveryUpdateResponse {
  export interface Data {
    /**
     * The folder a run delivers to while `folder` is null, null when the destination
     * needs none. Each run saves into `{folder}/runs/<runId>/`, a batch run into
     * `{folder}/batches/<batchId>/runs/<runId>/`.
     */
    defaultFolder: string | null;

    destination: 'mobilerun' | 'one_drive' | 'google_drive';

    /**
     * Absolute destination folder, null when none is set. May use the {{meta.<name>}}
     * and {{event.payload.<field>}} placeholders of the flow delivery folder.
     */
    folder: string | null;

    formats: Array<'files' | 'zip'>;

    /**
     * Run artifacts to deliver: files.upload outputs, screenshots, recording and run
     * log.
     */
    include: Array<'output' | 'screenshot' | 'recording' | 'log'>;

    recordingFilename: string | null;

    /**
     * "forever", or {"days": N} for a copy kept in Mobilerun files.
     */
    retention: 'forever' | Data.Days;

    storage: 'copy' | 'link';
  }

  export namespace Data {
    export interface Days {
      days: number;
    }
  }
}

export interface DeliveryOptionsResponse {
  data: DeliveryOptionsResponse.Data;
}

export namespace DeliveryOptionsResponse {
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

export interface DeliveryUpdateParams {
  destination?: 'mobilerun' | 'one_drive' | 'google_drive' | null;

  folder?: string | null;

  formats?: Array<'files' | 'zip'>;

  include?: Array<'output' | 'screenshot' | 'recording' | 'log'>;

  recordingFilename?: string | null;

  retention?: 'forever' | DeliveryUpdateParams.Days;

  storage?: 'copy' | 'link';
}

export namespace DeliveryUpdateParams {
  export interface Days {
    days: number;
  }
}

export declare namespace Delivery {
  export {
    type DeliveryRetrieveResponse as DeliveryRetrieveResponse,
    type DeliveryUpdateResponse as DeliveryUpdateResponse,
    type DeliveryOptionsResponse as DeliveryOptionsResponse,
    type DeliveryUpdateParams as DeliveryUpdateParams,
  };
}
