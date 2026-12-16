// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as ConversationsAPI from './conversations';
import {
  ConversationListParams,
  ConversationListResponse,
  ConversationMarkReadParams,
  ConversationMarkReadResponse,
  Conversations,
} from './conversations';
import * as NumbersMessagesAPI from '../numbers/messages';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Messages extends APIResource {
  conversations: ConversationsAPI.Conversations = new ConversationsAPI.Conversations(this._client);

  /**
   * Returns one message. For an outbound message that is not yet final, the status
   * may be refreshed once (at most every 30 s) before it is returned; a failed
   * refresh returns the stored message.
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<MessageRetrieveResponse> {
    return this._client.get(path`/numbers/messages/${id}`, options);
  }

  /**
   * Lists SMS messages newest first, with filters for direction, eSIM, phone number,
   * status, and conversation.
   */
  list(
    query: MessageListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MessageListResponse> {
    return this._client.get('/numbers/messages', { query, ...options });
  }
}

export interface MessageRetrieveResponse {
  data: MessageRetrieveResponse.Data;
}

export namespace MessageRetrieveResponse {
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
    deletion: NumbersMessagesAPI.MessageDeletion | null;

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
    deletion: NumbersMessagesAPI.MessageDeletion | null;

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

  export namespace Item {
    export interface Classification {
      spam: boolean;
    }
  }
}

export interface MessageListParams {
  direction?: 'all' | 'inbound' | 'outbound';

  esimId?: string;

  numberId?: string;

  page?: number;

  pageSize?: number;

  peerKey?: string;

  peerNumber?: string;

  /**
   * Filter by message status. `delivered` and `sent_unconfirmed` are kept for
   * compatibility and are not emitted on current lines.
   */
  status?:
    | 'all'
    | 'received'
    | 'queued'
    | 'claimed'
    | 'sending'
    | 'sent'
    | 'sent_unconfirmed'
    | 'delivered'
    | 'failed';
}

Messages.Conversations = Conversations;

export declare namespace Messages {
  export {
    type MessageRetrieveResponse as MessageRetrieveResponse,
    type MessageListResponse as MessageListResponse,
    type MessageListParams as MessageListParams,
  };

  export {
    Conversations as Conversations,
    type ConversationListResponse as ConversationListResponse,
    type ConversationMarkReadResponse as ConversationMarkReadResponse,
    type ConversationListParams as ConversationListParams,
    type ConversationMarkReadParams as ConversationMarkReadParams,
  };
}
