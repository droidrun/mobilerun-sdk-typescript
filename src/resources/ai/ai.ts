// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ModelsAPI from './models';
import { ModelListResponse, Models } from './models';
import * as ChatAPI from './chat/chat';
import { Chat } from './chat/chat';

export class AI extends APIResource {
  models: ModelsAPI.Models = new ModelsAPI.Models(this._client);
  chat: ChatAPI.Chat = new ChatAPI.Chat(this._client);
}

AI.Models = Models;
AI.Chat = Chat;

export declare namespace AI {
  export { Models as Models, type ModelListResponse as ModelListResponse };

  export { Chat as Chat };
}
