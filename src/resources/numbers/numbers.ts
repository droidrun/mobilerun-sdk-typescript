// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as MessagesAPI from './messages';
import {
  MessageDeleteResponse,
  MessageDeletion,
  MessageListParams,
  MessageListResponse,
  MessageSendParams,
  MessageSendResponse,
  Messages,
} from './messages';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Numbers extends APIResource {
  messages: MessagesAPI.Messages = new MessagesAPI.Messages(this._client);

  /**
   * Starts a phone-number purchase. Poll the returned phone number for status
   * updates.
   *
   * @example
   * ```ts
   * const number = await client.numbers.create();
   * ```
   */
  create(
    body: NumberCreateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<NumberCreateResponse> {
    return this._client.post('/numbers/phones', { body, ...options });
  }

  /**
   * Retrieves a single phone number.
   *
   * @example
   * ```ts
   * const number = await client.numbers.retrieve(
   *   '550e8400-e29b-41d4-a716-446655440000',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<NumberRetrieveResponse> {
    return this._client.get(path`/numbers/phones/${id}`, options);
  }

  /**
   * Updates the display label. Omitting `label` leaves it unchanged; null or an
   * empty string clears it.
   *
   * @example
   * ```ts
   * const number = await client.numbers.update(
   *   '550e8400-e29b-41d4-a716-446655440000',
   * );
   * ```
   */
  update(
    id: string,
    body: NumberUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<NumberUpdateResponse> {
    return this._client.patch(path`/numbers/phones/${id}`, { body, ...options });
  }

  /**
   * Lists the caller's phone numbers.
   *
   * @example
   * ```ts
   * const numbers = await client.numbers.list();
   * ```
   */
  list(
    query: NumberListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<NumberListResponse> {
    return this._client.get('/numbers/phones', { query, ...options });
  }

  /**
   * Cancels a pending purchase or schedules cancellation of an active paid phone
   * number. Repeating a scheduled cancellation is safe. Returns 409 when
   * cancellation is not available.
   *
   * @example
   * ```ts
   * const number = await client.numbers.delete(
   *   '550e8400-e29b-41d4-a716-446655440000',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<NumberDeleteResponse> {
    return this._client.delete(path`/numbers/phones/${id}`, options);
  }

  /**
   * Returns included phone capacity for a country. Creating a phone is
   * authoritative.
   *
   * @example
   * ```ts
   * const response = await client.numbers.capacity({
   *   country: 'de',
   * });
   * ```
   */
  capacity(query: NumberCapacityParams, options?: RequestOptions): APIPromise<NumberCapacityResponse> {
    return this._client.get('/numbers/phones/capacity', { query, ...options });
  }

  /**
   * Lists available countries and current phone-number availability.
   *
   * @example
   * ```ts
   * const response = await client.numbers.countries();
   * ```
   */
  countries(options?: RequestOptions): APIPromise<NumberCountriesResponse> {
    return this._client.get('/numbers/phones/countries', options);
  }
}

export interface NumberCreateResponse {
  data: NumberCreateResponse.Data;
}

export namespace NumberCreateResponse {
  export interface Data {
    checkoutUrl: string | null;

    numberId: string;

    state: 'awaiting_payment' | 'provisioning';
  }
}

export interface NumberRetrieveResponse {
  data: NumberRetrieveResponse.Data;
}

export namespace NumberRetrieveResponse {
  export interface Data {
    id: string;

    /**
     * Actions currently available for this phone number.
     */
    actions: Data.Actions;

    cancelAtPeriodEnd: boolean;

    /**
     * @deprecated Deprecated: use `actions.cancel`
     */
    cancellable: boolean;

    /**
     * @deprecated Deprecated: use `actions.send`
     */
    canSend: boolean;

    /**
     * @deprecated Deprecated: use `lineCapabilities`
     */
    capabilities: Array<'sms' | 'voice'> | null;

    checkoutUrl: string | null;

    countryCode: string | null;

    createdAt: string | null;

    currentPeriodEnd: string | null;

    /**
     * The device this number is bound to, or null.
     */
    deviceBinding: Data.DeviceBinding | null;

    /**
     * Why setup failed. Null unless state is failed, and null when the failure has no
     * classified reason. out_of_stock: no number is currently available for the
     * requested country.
     */
    failureReason: 'out_of_stock' | 'unknown' | null;

    /**
     * ICCID of the SIM behind this line when a trustworthy value is known, else null.
     */
    iccid: string | null;

    label: string | null;

    /**
     * What this line supports in principle, per channel. Use `actions` for what you
     * can do right now.
     */
    lineCapabilities: Data.LineCapabilities;

    phoneNumber: string | null;

    purpose: string | null;

    /**
     * SIM of a phone connected through the Mobilerun Portal app; null for other phones
     * or before the first sync.
     */
    sim: Data.Sim | null;

    state: 'awaiting_payment' | 'provisioning' | 'active' | 'cancel_scheduled' | 'expired' | 'failed';

    updatedAt: string | null;
  }

  export namespace Data {
    /**
     * Actions currently available for this phone number.
     */
    export interface Actions {
      /**
       * True when this number can be bound to a cloud device (active, has a phone
       * number, receives SMS, not a BYO device line). When false,
       * `bindDeviceBlockedReason` says why.
       */
      bindDevice: boolean;

      /**
       * Why `bindDevice` is false; null exactly when it is true.
       */
      bindDeviceBlockedReason:
        'number_not_active' | 'no_phone_number' | 'sms_inbound_unsupported' | 'byo_device_line' | null;

      /**
       * True when DELETE /numbers/phones/{id} would cancel or abort this number now.
       * False once a cancellation is already scheduled; the DELETE stays idempotent.
       */
      cancel: boolean;

      /**
       * True when this number passes the send gate of POST
       * /numbers/phones/{id}/messages: self-service sending is switched on and the
       * number is active and able to send SMS. Daily and burst limits and recipient/body
       * checks still apply; the send endpoint stays the final judge.
       */
      send: boolean;
    }

    /**
     * The device this number is bound to, or null.
     */
    export interface DeviceBinding {
      boundAt: string;

      deviceId: string;

      deviceType: string | null;
    }

    /**
     * What this line supports in principle, per channel. Use `actions` for what you
     * can do right now.
     */
    export interface LineCapabilities {
      sms: LineCapabilities.SMS;
    }

    export namespace LineCapabilities {
      export interface SMS {
        /**
         * This line can receive on this channel.
         */
        inbound: boolean;

        /**
         * This line can send on this channel.
         */
        outbound: boolean;
      }
    }

    /**
     * SIM of a phone connected through the Mobilerun Portal app; null for other phones
     * or before the first sync.
     */
    export interface Sim {
      carrierName: string | null;

      displayName: string | null;

      simSlot: number | null;
    }
  }
}

export interface NumberUpdateResponse {
  data: NumberUpdateResponse.Data;
}

export namespace NumberUpdateResponse {
  export interface Data {
    id: string;

    /**
     * Actions currently available for this phone number.
     */
    actions: Data.Actions;

    cancelAtPeriodEnd: boolean;

    /**
     * @deprecated Deprecated: use `actions.cancel`
     */
    cancellable: boolean;

    /**
     * @deprecated Deprecated: use `actions.send`
     */
    canSend: boolean;

    /**
     * @deprecated Deprecated: use `lineCapabilities`
     */
    capabilities: Array<'sms' | 'voice'> | null;

    checkoutUrl: string | null;

    countryCode: string | null;

    createdAt: string | null;

    currentPeriodEnd: string | null;

    /**
     * The device this number is bound to, or null.
     */
    deviceBinding: Data.DeviceBinding | null;

    /**
     * Why setup failed. Null unless state is failed, and null when the failure has no
     * classified reason. out_of_stock: no number is currently available for the
     * requested country.
     */
    failureReason: 'out_of_stock' | 'unknown' | null;

    /**
     * ICCID of the SIM behind this line when a trustworthy value is known, else null.
     */
    iccid: string | null;

    label: string | null;

    /**
     * What this line supports in principle, per channel. Use `actions` for what you
     * can do right now.
     */
    lineCapabilities: Data.LineCapabilities;

    phoneNumber: string | null;

    purpose: string | null;

    /**
     * SIM of a phone connected through the Mobilerun Portal app; null for other phones
     * or before the first sync.
     */
    sim: Data.Sim | null;

    state: 'awaiting_payment' | 'provisioning' | 'active' | 'cancel_scheduled' | 'expired' | 'failed';

    updatedAt: string | null;
  }

  export namespace Data {
    /**
     * Actions currently available for this phone number.
     */
    export interface Actions {
      /**
       * True when this number can be bound to a cloud device (active, has a phone
       * number, receives SMS, not a BYO device line). When false,
       * `bindDeviceBlockedReason` says why.
       */
      bindDevice: boolean;

      /**
       * Why `bindDevice` is false; null exactly when it is true.
       */
      bindDeviceBlockedReason:
        'number_not_active' | 'no_phone_number' | 'sms_inbound_unsupported' | 'byo_device_line' | null;

      /**
       * True when DELETE /numbers/phones/{id} would cancel or abort this number now.
       * False once a cancellation is already scheduled; the DELETE stays idempotent.
       */
      cancel: boolean;

      /**
       * True when this number passes the send gate of POST
       * /numbers/phones/{id}/messages: self-service sending is switched on and the
       * number is active and able to send SMS. Daily and burst limits and recipient/body
       * checks still apply; the send endpoint stays the final judge.
       */
      send: boolean;
    }

    /**
     * The device this number is bound to, or null.
     */
    export interface DeviceBinding {
      boundAt: string;

      deviceId: string;

      deviceType: string | null;
    }

    /**
     * What this line supports in principle, per channel. Use `actions` for what you
     * can do right now.
     */
    export interface LineCapabilities {
      sms: LineCapabilities.SMS;
    }

    export namespace LineCapabilities {
      export interface SMS {
        /**
         * This line can receive on this channel.
         */
        inbound: boolean;

        /**
         * This line can send on this channel.
         */
        outbound: boolean;
      }
    }

    /**
     * SIM of a phone connected through the Mobilerun Portal app; null for other phones
     * or before the first sync.
     */
    export interface Sim {
      carrierName: string | null;

      displayName: string | null;

      simSlot: number | null;
    }
  }
}

export interface NumberListResponse {
  items: Array<NumberListResponse.Item>;

  pagination: Shared.Pagination;
}

export namespace NumberListResponse {
  export interface Item {
    id: string;

    /**
     * Actions currently available for this phone number.
     */
    actions: Item.Actions;

    cancelAtPeriodEnd: boolean;

    /**
     * @deprecated Deprecated: use `actions.cancel`
     */
    cancellable: boolean;

    /**
     * @deprecated Deprecated: use `actions.send`
     */
    canSend: boolean;

    /**
     * @deprecated Deprecated: use `lineCapabilities`
     */
    capabilities: Array<'sms' | 'voice'> | null;

    checkoutUrl: string | null;

    countryCode: string | null;

    createdAt: string | null;

    currentPeriodEnd: string | null;

    /**
     * The device this number is bound to, or null.
     */
    deviceBinding: Item.DeviceBinding | null;

    /**
     * Why setup failed. Null unless state is failed, and null when the failure has no
     * classified reason. out_of_stock: no number is currently available for the
     * requested country.
     */
    failureReason: 'out_of_stock' | 'unknown' | null;

    /**
     * ICCID of the SIM behind this line when a trustworthy value is known, else null.
     */
    iccid: string | null;

    label: string | null;

    /**
     * What this line supports in principle, per channel. Use `actions` for what you
     * can do right now.
     */
    lineCapabilities: Item.LineCapabilities;

    phoneNumber: string | null;

    purpose: string | null;

    /**
     * SIM of a phone connected through the Mobilerun Portal app; null for other phones
     * or before the first sync.
     */
    sim: Item.Sim | null;

    state: 'awaiting_payment' | 'provisioning' | 'active' | 'cancel_scheduled' | 'expired' | 'failed';

    updatedAt: string | null;
  }

  export namespace Item {
    /**
     * Actions currently available for this phone number.
     */
    export interface Actions {
      /**
       * True when this number can be bound to a cloud device (active, has a phone
       * number, receives SMS, not a BYO device line). When false,
       * `bindDeviceBlockedReason` says why.
       */
      bindDevice: boolean;

      /**
       * Why `bindDevice` is false; null exactly when it is true.
       */
      bindDeviceBlockedReason:
        'number_not_active' | 'no_phone_number' | 'sms_inbound_unsupported' | 'byo_device_line' | null;

      /**
       * True when DELETE /numbers/phones/{id} would cancel or abort this number now.
       * False once a cancellation is already scheduled; the DELETE stays idempotent.
       */
      cancel: boolean;

      /**
       * True when this number passes the send gate of POST
       * /numbers/phones/{id}/messages: self-service sending is switched on and the
       * number is active and able to send SMS. Daily and burst limits and recipient/body
       * checks still apply; the send endpoint stays the final judge.
       */
      send: boolean;
    }

    /**
     * The device this number is bound to, or null.
     */
    export interface DeviceBinding {
      boundAt: string;

      deviceId: string;

      deviceType: string | null;
    }

    /**
     * What this line supports in principle, per channel. Use `actions` for what you
     * can do right now.
     */
    export interface LineCapabilities {
      sms: LineCapabilities.SMS;
    }

    export namespace LineCapabilities {
      export interface SMS {
        /**
         * This line can receive on this channel.
         */
        inbound: boolean;

        /**
         * This line can send on this channel.
         */
        outbound: boolean;
      }
    }

    /**
     * SIM of a phone connected through the Mobilerun Portal app; null for other phones
     * or before the first sync.
     */
    export interface Sim {
      carrierName: string | null;

      displayName: string | null;

      simSlot: number | null;
    }
  }
}

export interface NumberDeleteResponse {
  data: NumberDeleteResponse.Data;
}

export namespace NumberDeleteResponse {
  export interface Data {
    id: string;

    /**
     * Actions currently available for this phone number.
     */
    actions: Data.Actions;

    cancelAtPeriodEnd: boolean;

    /**
     * @deprecated Deprecated: use `actions.cancel`
     */
    cancellable: boolean;

    /**
     * @deprecated Deprecated: use `actions.send`
     */
    canSend: boolean;

    /**
     * @deprecated Deprecated: use `lineCapabilities`
     */
    capabilities: Array<'sms' | 'voice'> | null;

    checkoutUrl: string | null;

    countryCode: string | null;

    createdAt: string | null;

    currentPeriodEnd: string | null;

    /**
     * The device this number is bound to, or null.
     */
    deviceBinding: Data.DeviceBinding | null;

    /**
     * Why setup failed. Null unless state is failed, and null when the failure has no
     * classified reason. out_of_stock: no number is currently available for the
     * requested country.
     */
    failureReason: 'out_of_stock' | 'unknown' | null;

    /**
     * ICCID of the SIM behind this line when a trustworthy value is known, else null.
     */
    iccid: string | null;

    label: string | null;

    /**
     * What this line supports in principle, per channel. Use `actions` for what you
     * can do right now.
     */
    lineCapabilities: Data.LineCapabilities;

    phoneNumber: string | null;

    purpose: string | null;

    /**
     * SIM of a phone connected through the Mobilerun Portal app; null for other phones
     * or before the first sync.
     */
    sim: Data.Sim | null;

    state: 'awaiting_payment' | 'provisioning' | 'active' | 'cancel_scheduled' | 'expired' | 'failed';

    updatedAt: string | null;
  }

  export namespace Data {
    /**
     * Actions currently available for this phone number.
     */
    export interface Actions {
      /**
       * True when this number can be bound to a cloud device (active, has a phone
       * number, receives SMS, not a BYO device line). When false,
       * `bindDeviceBlockedReason` says why.
       */
      bindDevice: boolean;

      /**
       * Why `bindDevice` is false; null exactly when it is true.
       */
      bindDeviceBlockedReason:
        'number_not_active' | 'no_phone_number' | 'sms_inbound_unsupported' | 'byo_device_line' | null;

      /**
       * True when DELETE /numbers/phones/{id} would cancel or abort this number now.
       * False once a cancellation is already scheduled; the DELETE stays idempotent.
       */
      cancel: boolean;

      /**
       * True when this number passes the send gate of POST
       * /numbers/phones/{id}/messages: self-service sending is switched on and the
       * number is active and able to send SMS. Daily and burst limits and recipient/body
       * checks still apply; the send endpoint stays the final judge.
       */
      send: boolean;
    }

    /**
     * The device this number is bound to, or null.
     */
    export interface DeviceBinding {
      boundAt: string;

      deviceId: string;

      deviceType: string | null;
    }

    /**
     * What this line supports in principle, per channel. Use `actions` for what you
     * can do right now.
     */
    export interface LineCapabilities {
      sms: LineCapabilities.SMS;
    }

    export namespace LineCapabilities {
      export interface SMS {
        /**
         * This line can receive on this channel.
         */
        inbound: boolean;

        /**
         * This line can send on this channel.
         */
        outbound: boolean;
      }
    }

    /**
     * SIM of a phone connected through the Mobilerun Portal app; null for other phones
     * or before the first sync.
     */
    export interface Sim {
      carrierName: string | null;

      displayName: string | null;

      simSlot: number | null;
    }
  }
}

export interface NumberCapacityResponse {
  data: NumberCapacityResponse.Data;
}

export namespace NumberCapacityResponse {
  export interface Data {
    included: number;

    /**
     * @deprecated Deprecated — always equal to `remaining`. Migrate to `remaining`;
     * this field will be removed in a future revision.
     */
    includedRemaining: number;

    remaining: number;

    status: 'available' | 'exhausted' | 'not_included';
  }
}

export interface NumberCountriesResponse {
  data: NumberCountriesResponse.Data;
}

export namespace NumberCountriesResponse {
  export interface Data {
    items: Array<Data.Item>;
  }

  export namespace Data {
    export interface Item {
      country: string;

      inStock: boolean;

      name: string;

      planId: string;
    }
  }
}

export interface NumberCreateParams {
  /**
   * Use included capacity when available, require included capacity without paid
   * fallback (included_only), or start a paid checkout (rent).
   */
  billingPreference?: 'included' | 'included_only' | 'rent';

  /**
   * Optional ISO 3166-1 alpha-2 country code from GET /numbers/phones/countries.
   */
  country?: string;

  /**
   * User-defined display label — NFC-normalized, up to 100 GRAPHEMES (not UTF-16
   * code units; an emoji/flag may span several). Display-only, never used for
   * routing.
   */
  label?: string | null;
}

export interface NumberUpdateParams {
  /**
   * User-defined display label — NFC-normalized, up to 100 GRAPHEMES (not UTF-16
   * code units; an emoji/flag may span several). Display-only, never used for
   * routing.
   */
  label?: string | null;
}

export interface NumberListParams {
  page?: number;

  pageSize?: number;
}

export interface NumberCapacityParams {
  /**
   * ISO 3166-1 alpha-2 country code from GET /numbers/phones/countries.
   */
  country: string;
}

Numbers.Messages = Messages;

export declare namespace Numbers {
  export {
    type NumberCreateResponse as NumberCreateResponse,
    type NumberRetrieveResponse as NumberRetrieveResponse,
    type NumberUpdateResponse as NumberUpdateResponse,
    type NumberListResponse as NumberListResponse,
    type NumberDeleteResponse as NumberDeleteResponse,
    type NumberCapacityResponse as NumberCapacityResponse,
    type NumberCountriesResponse as NumberCountriesResponse,
    type NumberCreateParams as NumberCreateParams,
    type NumberUpdateParams as NumberUpdateParams,
    type NumberListParams as NumberListParams,
    type NumberCapacityParams as NumberCapacityParams,
  };

  export {
    Messages as Messages,
    type MessageDeletion as MessageDeletion,
    type MessageListResponse as MessageListResponse,
    type MessageDeleteResponse as MessageDeleteResponse,
    type MessageSendResponse as MessageSendResponse,
    type MessageListParams as MessageListParams,
    type MessageSendParams as MessageSendParams,
  };
}
