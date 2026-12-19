// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as MessagesAPI from './messages';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Messages extends APIResource {
  /**
   * Returns SMS messages on the number, inbound and outbound, scoped to the
   * authenticated user. Newest first. Messages stay with the number across device
   * switches.
   *
   * @example
   * ```ts
   * const messages = await client.numbers.messages.list(
   *   '550e8400-e29b-41d4-a716-446655440000',
   * );
   * ```
   */
  list(
    id: string,
    query: MessageListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MessageListResponse> {
    return this._client.get(path`/numbers/phones/${id}/messages`, { query, ...options });
  }

  /**
   * Deletes one of the caller's messages. Inbound messages received on a BYO phone
   * are also removed from that phone; this takes one to three minutes, so the call
   * returns 202 and `deletion.state` shows the progress. A deleted message is no
   * longer returned by any read. The sender's own phone is never affected.
   *
   * @example
   * ```ts
   * const message = await client.numbers.messages.delete(
   *   '550e8400-e29b-41d4-a716-446655440000',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<MessageDeleteResponse> {
    return this._client.delete(path`/numbers/messages/${id}`, options);
  }

  /**
   * Queues an SMS from one of the caller's numbers that can send. Replaying an
   * Idempotency-Key with the same payload returns the original message, reusing it
   * with a different payload returns 422. 409 capability_unavailable: this number
   * cannot send right now. 422 invalid_recipient / unsupported_destination /
   * body_too_long: the recipient or text does not fit the number. 429
   * daily_limit_reached: the rolling 24 h limit for the account is used up; 429
   * rate_limited: too many sends by the owner in a short window; 429
   * number_rate_limited: too many outbound sends from this number in the configured
   * window (all sends from this number count, including those made on your behalf).
   * 403 send_disabled: self-service SMS send is switched off;
   * outbound_sms_not_granted: outbound SMS requires an admin grant.
   *
   * @example
   * ```ts
   * const response = await client.numbers.messages.send(
   *   '550e8400-e29b-41d4-a716-446655440000',
   *   { body: 'x', to: '+15551230001' },
   * );
   * ```
   */
  send(id: string, body: MessageSendParams, options?: RequestOptions): APIPromise<MessageSendResponse> {
    return this._client.post(path`/numbers/phones/${id}/messages`, { body, ...options });
  }
}

/**
 * Progress of a requested delete; `null` when no delete was requested.
 */
export interface MessageDeletion {
  /**
   * `pending` while the message is being removed from the phone, `deleted` once it
   * is gone (a deleted message is no longer returned), `refused` when it could not
   * be removed (the message stays; call delete again to retry).
   */
  state: 'pending' | 'deleted' | 'refused';

  /**
   * Why the delete was refused. Set only when `state` is `refused`.
   */
  reason?:
    | 'ambiguous'
    | 'not_on_screen'
    | 'ui_changed'
    | 'unsupported_message'
    | 'not_deleted'
    | 'device_unsupported'
    | 'device_not_found'
    | 'device_unavailable';
}

export interface MessageListResponse {
  items: Array<MessageListResponse.Item>;

  pagination: Shared.Pagination;
}

export namespace MessageListResponse {
  export interface Item {
    id: string;

    /**
     * The message a reaction targets; null when it is not a reaction or that message
     * is not stored.
     */
    associatedMessageId: string | null;

    body: string | null;

    /**
     * Channel the message came over, as reported by the phone or line; null when
     * unknown.
     */
    channel: 'sms' | 'rcs' | 'imessage' | null;

    classification: Item.Classification | null;

    createdAt: string;

    /**
     * Progress of a requested delete; `null` when no delete was requested.
     */
    deletion: MessagesAPI.MessageDeletion | null;

    deliveryStatus: string | null;

    detectedSender: string | null;

    direction: 'inbound' | 'outbound';

    /**
     * When the message was last edited on the phone; null when never edited.
     */
    editedAt: string | null;

    esimId: string | null;

    /**
     * Whether the phone reports attachments on the message; null when unknown.
     */
    hasAttachments: boolean | null;

    /**
     * message, or reaction (tapback, emoji) to the message in associatedMessageId.
     */
    kind: 'message' | 'reaction';

    occurredAt: string;

    peerKey: string | null;

    peerNumber: string | null;

    /**
     * The message this one replies to; null when it is not a reply or that message is
     * not stored.
     */
    replyToMessageId: string | null;

    /**
     * When the message was retracted on the phone; null when not retracted. The body
     * stays.
     */
    retractedAt: string | null;

    /**
     * Message status. Outbound messages move queued → sending → sent, or end at
     * failed. `sent` means the mobile network accepted the message and is the final
     * success status. `delivered` and `sent_unconfirmed` are kept for compatibility;
     * current lines return no carrier delivery report, so neither is emitted.
     */
    status:
      'received' | 'queued' | 'claimed' | 'sending' | 'sent' | 'sent_unconfirmed' | 'delivered' | 'failed';

    /**
     * The phone's own conversation id; only meaningful for messages of the same phone
     * line.
     */
    threadRef: string | null;
  }

  export namespace Item {
    export interface Classification {
      spam: boolean;
    }
  }
}

export interface MessageDeleteResponse {
  data: MessageDeleteResponse.Data;
}

export namespace MessageDeleteResponse {
  export interface Data {
    id: string;

    /**
     * The message a reaction targets; null when it is not a reaction or that message
     * is not stored.
     */
    associatedMessageId: string | null;

    body: string | null;

    /**
     * Channel the message came over, as reported by the phone or line; null when
     * unknown.
     */
    channel: 'sms' | 'rcs' | 'imessage' | null;

    classification: Data.Classification | null;

    createdAt: string;

    /**
     * Progress of a requested delete; `null` when no delete was requested.
     */
    deletion: MessagesAPI.MessageDeletion | null;

    deliveryStatus: string | null;

    detectedSender: string | null;

    direction: 'inbound' | 'outbound';

    /**
     * When the message was last edited on the phone; null when never edited.
     */
    editedAt: string | null;

    esimId: string | null;

    /**
     * Whether the phone reports attachments on the message; null when unknown.
     */
    hasAttachments: boolean | null;

    /**
     * message, or reaction (tapback, emoji) to the message in associatedMessageId.
     */
    kind: 'message' | 'reaction';

    occurredAt: string;

    peerKey: string | null;

    peerNumber: string | null;

    providerCode: string | null;

    /**
     * The message this one replies to; null when it is not a reply or that message is
     * not stored.
     */
    replyToMessageId: string | null;

    /**
     * When the message was retracted on the phone; null when not retracted. The body
     * stays.
     */
    retractedAt: string | null;

    /**
     * Message status. Outbound messages move queued → sending → sent, or end at
     * failed. `sent` means the mobile network accepted the message and is the final
     * success status. `delivered` and `sent_unconfirmed` are kept for compatibility;
     * current lines return no carrier delivery report, so neither is emitted.
     */
    status:
      'received' | 'queued' | 'claimed' | 'sending' | 'sent' | 'sent_unconfirmed' | 'delivered' | 'failed';

    /**
     * The phone's own conversation id; only meaningful for messages of the same phone
     * line.
     */
    threadRef: string | null;
  }

  export namespace Data {
    export interface Classification {
      spam: boolean;
    }
  }
}

export interface MessageSendResponse {
  data: MessageSendResponse.Data;
}

export namespace MessageSendResponse {
  export interface Data {
    id: string;

    /**
     * The message a reaction targets; null when it is not a reaction or that message
     * is not stored.
     */
    associatedMessageId: string | null;

    body: string | null;

    /**
     * Channel the message came over, as reported by the phone or line; null when
     * unknown.
     */
    channel: 'sms' | 'rcs' | 'imessage' | null;

    classification: Data.Classification | null;

    createdAt: string;

    /**
     * Progress of a requested delete; `null` when no delete was requested.
     */
    deletion: MessagesAPI.MessageDeletion | null;

    deliveryStatus: string | null;

    detectedSender: string | null;

    direction: 'inbound' | 'outbound';

    /**
     * When the message was last edited on the phone; null when never edited.
     */
    editedAt: string | null;

    esimId: string | null;

    /**
     * Whether the phone reports attachments on the message; null when unknown.
     */
    hasAttachments: boolean | null;

    /**
     * message, or reaction (tapback, emoji) to the message in associatedMessageId.
     */
    kind: 'message' | 'reaction';

    occurredAt: string;

    peerKey: string | null;

    peerNumber: string | null;

    /**
     * The message this one replies to; null when it is not a reply or that message is
     * not stored.
     */
    replyToMessageId: string | null;

    /**
     * When the message was retracted on the phone; null when not retracted. The body
     * stays.
     */
    retractedAt: string | null;

    /**
     * Message status. Outbound messages move queued → sending → sent, or end at
     * failed. `sent` means the mobile network accepted the message and is the final
     * success status. `delivered` and `sent_unconfirmed` are kept for compatibility;
     * current lines return no carrier delivery report, so neither is emitted.
     */
    status:
      'received' | 'queued' | 'claimed' | 'sending' | 'sent' | 'sent_unconfirmed' | 'delivered' | 'failed';

    /**
     * The phone's own conversation id; only meaningful for messages of the same phone
     * line.
     */
    threadRef: string | null;
  }

  export namespace Data {
    export interface Classification {
      spam: boolean;
    }
  }
}

export interface MessageListParams {
  direction?: 'all' | 'inbound' | 'outbound';

  page?: number;

  pageSize?: number;

  since?: string;
}

export interface MessageSendParams {
  /**
   * SMS body text, up to 1600 characters (longer bodies are rejected with 400). A
   * number's own limit may be lower and is answered 422 body_too_long.
   */
  body: string;

  /**
   * Recipient phone number, as E.164 or a US 10/11-digit number. Destinations the
   * number cannot send to are rejected with 422 unsupported_destination, non-numbers
   * with 422 invalid_recipient.
   */
  to: string;

  /**
   * @deprecated Deprecated: best effort and ignored on most lines. Hosted SIM
   * numbers return no carrier delivery report, so their messages end at `sent` and
   * no `sms.send.delivered` event follows. Defaults to false.
   */
  deliveryReport?: boolean;
}

export declare namespace Messages {
  export {
    type MessageDeletion as MessageDeletion,
    type MessageListResponse as MessageListResponse,
    type MessageDeleteResponse as MessageDeleteResponse,
    type MessageSendResponse as MessageSendResponse,
    type MessageListParams as MessageListParams,
    type MessageSendParams as MessageSendParams,
  };
}
