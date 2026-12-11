// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';

export class Completions extends APIResource {
  /**
   * OpenAI-compatible chat completions. Use an OpenAI client with
   * `base_url=https://api.mobilerun.ai/v1/ai` and your Mobilerun API key; usage is
   * billed to your organization. `model` must be one of `GET /v1/ai/models`. Message
   * content may contain text, inline images (`data:` URLs) and inline audio. Scoped
   * API keys need the `ai.create` permission.
   */
  create(body: CompletionCreateParams, options?: RequestOptions): APIPromise<LlmProxyResponse> {
    return this._client.post('/ai/chat/completions', { body, ...options });
  }
}

export interface LlmProxyRequest {
  model: string;

  stream?: boolean;

  [k: string]: unknown;
}

export type LlmProxyResponse = { [key: string]: unknown };

export interface CompletionCreateParams {
  model: string;

  stream?: boolean;

  [k: string]: unknown;
}

export declare namespace Completions {
  export {
    type LlmProxyRequest as LlmProxyRequest,
    type LlmProxyResponse as LlmProxyResponse,
    type CompletionCreateParams as CompletionCreateParams,
  };
}
