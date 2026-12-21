// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as CompletionsAPI from './completions';
import { CompletionCreateParams, Completions, LlmProxyRequest, LlmProxyResponse } from './completions';

export class Chat extends APIResource {
  completions: CompletionsAPI.Completions = new CompletionsAPI.Completions(this._client);
}

Chat.Completions = Completions;

export declare namespace Chat {
  export {
    Completions as Completions,
    type LlmProxyRequest as LlmProxyRequest,
    type LlmProxyResponse as LlmProxyResponse,
    type CompletionCreateParams as CompletionCreateParams,
  };
}
