// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as FunctionsAPI from './functions';
import {
  FunctionListParams,
  FunctionListResponse,
  FunctionListVersionsResponse,
  FunctionRetrieveResponse,
  Functions,
} from './functions';
import * as InstallationsAPI from './installations';
import { InstallationListResponse, Installations } from './installations';

export class Marketplace extends APIResource {
  functions: FunctionsAPI.Functions = new FunctionsAPI.Functions(this._client);
  installations: InstallationsAPI.Installations = new InstallationsAPI.Installations(this._client);
}

Marketplace.Functions = Functions;
Marketplace.Installations = Installations;

export declare namespace Marketplace {
  export {
    Functions as Functions,
    type FunctionRetrieveResponse as FunctionRetrieveResponse,
    type FunctionListResponse as FunctionListResponse,
    type FunctionListVersionsResponse as FunctionListVersionsResponse,
    type FunctionListParams as FunctionListParams,
  };

  export { Installations as Installations, type InstallationListResponse as InstallationListResponse };
}
