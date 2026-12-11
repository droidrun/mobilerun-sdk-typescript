// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class Models extends APIResource {
  /**
   * Lists the models you can use with `POST /v1/ai/chat/completions`. Same output as
   * `GET /v1/models`. For OpenAI clients, set
   * `base_url=https://api.mobilerun.ai/v1/ai`. Scoped API keys need the `ai.read`
   * permission.
   */
  list(options?: RequestOptions): APIPromise<ModelListResponse> {
    return this._client.get('/ai/models', options);
  }
}

export interface ModelListResponse {
  data: Array<ModelListResponse.Data>;

  object: 'list';
}

export namespace ModelListResponse {
  export interface Data {
    id: string;

    created: number;

    object: 'model';

    owned_by: string;

    group?: 'recommended' | 'fast' | 'more';

    label?: string;

    order?: number;

    /**
     * Model pickers in which this model is available. When omitted, the model is
     * available in every picker.
     */
    surfaces?: Array<'assistant' | 'tasks'>;
  }
}

export declare namespace Models {
  export { type ModelListResponse as ModelListResponse };
}
