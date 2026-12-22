// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Elements extends APIResource {
  /**
   * Find elements in the main accessibility tree using literal AND criteria. Returns
   * pre-order matches and freshness metadata; optionally waits for at least one
   * match. Does not search the keyboard tree or prove occlusion.
   */
  find(deviceID: string, params: ElementFindParams, options?: RequestOptions): APIPromise<ElementFindResult> {
    const { 'X-Device-Display-ID': xDeviceDisplayID, ...body } = params;
    return this._client.post(path`/devices/${deviceID}/elements/find`, {
      body,
      ...options,
      headers: buildHeaders([
        {
          ...(xDeviceDisplayID?.toString() != null ?
            { 'X-Device-Display-ID': xDeviceDisplayID?.toString() }
          : undefined),
        },
        options?.headers,
      ]),
    });
  }
}

export interface ElementFindResult {
  matches: Array<ElementMatch> | null;

  waitedMs: number;

  /**
   * A URL to the JSON Schema for this object.
   */
  $schema?: string;

  degraded?: boolean;

  degradedReason?: string;

  snapshotAgeMs?: number;
}

export interface ElementMatch {
  id: string;

  bounds: ElementMatch.Bounds;

  center: ElementMatch.Center | null;

  className: string;

  description: string;

  enabled: boolean;

  hidden: boolean;

  offscreen: boolean;

  text: string;
}

export namespace ElementMatch {
  export interface Bounds {
    bottom: number;

    left: number;

    right: number;

    top: number;
  }

  export interface Center {
    x: number;

    y: number;
  }
}

export interface ElementFindParams {
  /**
   * Body param: Literal criterion; all supplied criteria are ANDed. Contains
   * criteria are case-insensitive substrings.
   */
  id?: string;

  /**
   * Body param: Literal criterion; all supplied criteria are ANDed. Contains
   * criteria are case-insensitive substrings.
   */
  anyContains?: string;

  /**
   * Body param: Literal criterion; all supplied criteria are ANDed. Contains
   * criteria are case-insensitive substrings.
   */
  description?: string;

  /**
   * Body param: Literal criterion; all supplied criteria are ANDed. Contains
   * criteria are case-insensitive substrings.
   */
  descriptionContains?: string;

  /**
   * Body param: Zero-based pre-order index among matches, after onScreen filtering
   * where applicable.
   */
  index?: number;

  /**
   * Body param
   */
  limit?: number;

  /**
   * Body param: Filter to valid bounds intersecting the screen and enclosing scroll
   * containers. Does not prove visibility or enabled state.
   */
  onScreen?: boolean;

  /**
   * Body param: Literal criterion; all supplied criteria are ANDed. Contains
   * criteria are case-insensitive substrings.
   */
  text?: string;

  /**
   * Body param: Literal criterion; all supplied criteria are ANDed. Contains
   * criteria are case-insensitive substrings.
   */
  textContains?: string;

  /**
   * Body param: Lookup budget including state reads. 0 means one read (at most 10
   * seconds); positive values wait 250 ms between reads. The input acknowledgement
   * is separate.
   */
  waitMs?: number;

  /**
   * Header param
   */
  'X-Device-Display-ID'?: number;
}

export declare namespace Elements {
  export {
    type ElementFindResult as ElementFindResult,
    type ElementMatch as ElementMatch,
    type ElementFindParams as ElementFindParams,
  };
}
