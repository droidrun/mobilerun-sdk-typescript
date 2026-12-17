// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as Shared from './shared';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Apps extends APIResource {
  /**
   * Retrieves an app by its ID
   *
   * @example
   * ```ts
   * const app = await client.apps.retrieve(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<AppRetrieveResponse> {
    return this._client.get(path`/apps/${id}`, options);
  }

  /**
   * Retrieves a paginated list of apps with filtering and search capabilities
   *
   * @example
   * ```ts
   * const apps = await client.apps.list();
   * ```
   */
  list(query: AppListParams | null | undefined = {}, options?: RequestOptions): APIPromise<AppListResponse> {
    return this._client.get('/apps', { query, ...options });
  }

  /**
   * Deletes your uploads for this app. Keeps available Store versions in your
   * library. If you have no uploads, nothing changes.
   *
   * @example
   * ```ts
   * const app = await client.apps.delete(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<AppDeleteResponse> {
    return this._client.delete(path`/apps/${id}`, options);
  }

  /**
   * Verifies uploads before making the version available. For Android APKs, upload a
   * standalone APK or a complete set. Missing splits return 400
   * upload_missing_splits. Malformed or mismatched APKs return 400
   * upload_invalid_apk. Replaying a successful confirmation skips verification.
   *
   * @example
   * ```ts
   * const response = await client.apps.confirmUpload(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  confirmUpload(id: string, options?: RequestOptions): APIPromise<AppConfirmUploadResponse> {
    return this._client.post(path`/apps/${id}/confirm-upload`, options);
  }

  /**
   * Creates or updates an app and returns pre-signed upload URLs for each file.
   * Honours an optional `Idempotency-Key` header: a retry with the same key and body
   * returns the same app and version with freshly signed URLs and
   * `Idempotent-Replayed: true`, and never creates a second version. An
   * Idempotency-Key is honoured for 7 days; after that it behaves like a fresh
   * request. A replay whose version was deleted is a 404; a replay whose version
   * already left the queued state is a 409 `idempotency_key_consumed`; a request for
   * a version code that is already available is a 409 and leaves that version
   * unchanged; a replay that cannot get the version lock within 5 s is a 409
   * `idempotency_request_in_progress`. Every response produced by a replay,
   * including those 404/409 errors, carries `Idempotent-Replayed: true`. A same-key
   * request still in flight after a 5 s wait is a 409
   * `idempotency_request_in_progress` (retry after `Retry-After`). With Files
   * enabled, SHA and sizeBytes on every member select strict canonical uploads.
   * Otherwise returns r2UploadUrls for plain Files PUTs. Confirmation measures size
   * without digest verification. Files identities persist across target failures so
   * the same key can resume the same members.
   *
   * @example
   * ```ts
   * const response = await client.apps.createSignedUploadURL({
   *   bundleId:
   *     'NX0.JB-_-.m-u--_-p.Z1-u_2I.D--_T-_.dzZ-.Wx.L_a8--_.w_D_',
   *   displayName: 'x',
   *   files: [
   *     {
   *       contentType:
   *         'application/vnd.android.package-archive',
   *       fileName: 'J!Q0Ok0bzJb7.apk/i',
   *     },
   *   ],
   *   versionCode: 0,
   *   versionName: 'x',
   * });
   * ```
   */
  createSignedUploadURL(
    body: AppCreateSignedUploadURLParams,
    options?: RequestOptions,
  ): APIPromise<AppCreateSignedUploadURLResponse> {
    return this._client.post('/apps/create-signed-upload-url', { body, ...options });
  }

  /**
   * Retrieves all versions of an app visible to the user (own uploads + system
   * versions)
   *
   * @example
   * ```ts
   * const response = await client.apps.listVersions(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  listVersions(id: string, options?: RequestOptions): APIPromise<AppListVersionsResponse> {
    return this._client.get(path`/apps/${id}/versions`, options);
  }

  /**
   * Sets a queued app version to failed. Already-failed versions return success; any
   * other status (for example available) is a 409 and stays unchanged.
   *
   * @example
   * ```ts
   * const response = await client.apps.markFailed(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  markFailed(id: string, options?: RequestOptions): APIPromise<AppMarkFailedResponse> {
    return this._client.post(path`/apps/${id}/mark-failed`, options);
  }

  /**
   * Returns the user’s storage allowance in bytes: bytes used, bytes included in the
   * plan, the hard maximum (included + max purchasable overage; null = unlimited)
   * and whether usage above the included amount is billed as overage. With storage
   * billing off there is no limit: only usedBytes is set.
   *
   * @example
   * ```ts
   * const response = await client.apps.storageUsage();
   * ```
   */
  storageUsage(options?: RequestOptions): APIPromise<AppStorageUsageResponse> {
    return this._client.get('/apps/storage-usage', options);
  }
}

export interface AppRetrieveResponse {
  data: AppRetrieveResponse.Data;
}

export namespace AppRetrieveResponse {
  export interface Data {
    id: string;

    appStoreId: number | null;

    bundleId: string;

    createdAt: string | null;

    description: string | null;

    developerName: string | null;

    displayName: string;

    iconURL: string;

    platform: 'android' | 'ios';

    updatedAt: string | null;
  }
}

export interface AppListResponse {
  count: AppListResponse.Count;

  items: Array<AppListResponse.Item>;

  pagination: Shared.Pagination;
}

export namespace AppListResponse {
  export interface Count {
    availableCount: number;

    failedCount: number;

    queuedCount: number;

    totalCount: number;
  }

  export interface Item {
    id: string;

    appStoreId: number | null;

    bundleId: string;

    /**
     * ISO 3166-1 alpha-2 codes of every country in which this app has an installable
     * build visible to you, sorted.
     */
    countries: Array<
      | 'AF'
      | 'AL'
      | 'DZ'
      | 'AS'
      | 'AD'
      | 'AO'
      | 'AI'
      | 'AQ'
      | 'AG'
      | 'AR'
      | 'AM'
      | 'AW'
      | 'AP'
      | 'AU'
      | 'AT'
      | 'AZ'
      | 'BS'
      | 'BH'
      | 'BD'
      | 'BB'
      | 'BY'
      | 'BE'
      | 'BZ'
      | 'BJ'
      | 'BM'
      | 'BT'
      | 'BO'
      | 'BQ'
      | 'BA'
      | 'BW'
      | 'BV'
      | 'BR'
      | 'IO'
      | 'BN'
      | 'BG'
      | 'BF'
      | 'BI'
      | 'KH'
      | 'CM'
      | 'CA'
      | 'CV'
      | 'KY'
      | 'CF'
      | 'TD'
      | 'CL'
      | 'CN'
      | 'CX'
      | 'CC'
      | 'CO'
      | 'KM'
      | 'CG'
      | 'CD'
      | 'CK'
      | 'CR'
      | 'HR'
      | 'CU'
      | 'CW'
      | 'CY'
      | 'CZ'
      | 'CI'
      | 'DK'
      | 'DJ'
      | 'DM'
      | 'DO'
      | 'EC'
      | 'EG'
      | 'SV'
      | 'GQ'
      | 'ER'
      | 'EE'
      | 'ET'
      | 'FK'
      | 'FO'
      | 'FJ'
      | 'FI'
      | 'FR'
      | 'GF'
      | 'PF'
      | 'TF'
      | 'GA'
      | 'GM'
      | 'GE'
      | 'DE'
      | 'GH'
      | 'GI'
      | 'GR'
      | 'GL'
      | 'GD'
      | 'GP'
      | 'GU'
      | 'GT'
      | 'GG'
      | 'GN'
      | 'GW'
      | 'GY'
      | 'HT'
      | 'HM'
      | 'VA'
      | 'HN'
      | 'HK'
      | 'HU'
      | 'IS'
      | 'IN'
      | 'ID'
      | 'IR'
      | 'IQ'
      | 'IE'
      | 'IM'
      | 'IL'
      | 'IT'
      | 'JM'
      | 'JP'
      | 'JE'
      | 'JO'
      | 'KZ'
      | 'KE'
      | 'KI'
      | 'KR'
      | 'KW'
      | 'KG'
      | 'LA'
      | 'LV'
      | 'LB'
      | 'LS'
      | 'LR'
      | 'LY'
      | 'LI'
      | 'LT'
      | 'LU'
      | 'MO'
      | 'MG'
      | 'MW'
      | 'MY'
      | 'MV'
      | 'ML'
      | 'MT'
      | 'MH'
      | 'MQ'
      | 'MR'
      | 'MU'
      | 'YT'
      | 'MX'
      | 'FM'
      | 'MD'
      | 'MC'
      | 'MN'
      | 'ME'
      | 'MS'
      | 'MA'
      | 'MZ'
      | 'MM'
      | 'NA'
      | 'NR'
      | 'NP'
      | 'NL'
      | 'AN'
      | 'NC'
      | 'NZ'
      | 'NI'
      | 'NE'
      | 'NG'
      | 'NU'
      | 'NF'
      | 'KP'
      | 'MK'
      | 'MP'
      | 'NO'
      | 'OM'
      | 'PK'
      | 'PW'
      | 'PS'
      | 'PA'
      | 'PG'
      | 'PY'
      | 'PE'
      | 'PH'
      | 'PN'
      | 'PL'
      | 'PT'
      | 'PR'
      | 'QA'
      | 'RE'
      | 'RO'
      | 'RU'
      | 'RW'
      | 'BL'
      | 'SH'
      | 'KN'
      | 'LC'
      | 'MF'
      | 'PM'
      | 'VC'
      | 'WS'
      | 'SM'
      | 'ST'
      | 'SA'
      | 'SN'
      | 'RS'
      | 'CS'
      | 'SC'
      | 'SL'
      | 'SG'
      | 'SX'
      | 'SK'
      | 'SI'
      | 'SB'
      | 'SO'
      | 'ZA'
      | 'GS'
      | 'SS'
      | 'ES'
      | 'LK'
      | 'SD'
      | 'SR'
      | 'SJ'
      | 'SZ'
      | 'SE'
      | 'CH'
      | 'SY'
      | 'TW'
      | 'TJ'
      | 'TZ'
      | 'TH'
      | 'TL'
      | 'TG'
      | 'TK'
      | 'TO'
      | 'TT'
      | 'TN'
      | 'TR'
      | 'TM'
      | 'TC'
      | 'TV'
      | 'UG'
      | 'UA'
      | 'AE'
      | 'GB'
      | 'US'
      | 'UM'
      | 'UY'
      | 'UZ'
      | 'VU'
      | 'VE'
      | 'VN'
      | 'VG'
      | 'VI'
      | 'WF'
      | 'EH'
      | 'YE'
      | 'ZM'
      | 'ZW'
      | 'AX'
    >;

    createdAt: string | null;

    description: string | null;

    developerName: string | null;

    displayName: string;

    iconURL: string;

    platform: 'android' | 'ios';

    updatedAt: string | null;

    version: Item.Version;
  }

  export namespace Item {
    export interface Version {
      id: string;

      appId: string;

      country:
        | 'AF'
        | 'AL'
        | 'DZ'
        | 'AS'
        | 'AD'
        | 'AO'
        | 'AI'
        | 'AQ'
        | 'AG'
        | 'AR'
        | 'AM'
        | 'AW'
        | 'AP'
        | 'AU'
        | 'AT'
        | 'AZ'
        | 'BS'
        | 'BH'
        | 'BD'
        | 'BB'
        | 'BY'
        | 'BE'
        | 'BZ'
        | 'BJ'
        | 'BM'
        | 'BT'
        | 'BO'
        | 'BQ'
        | 'BA'
        | 'BW'
        | 'BV'
        | 'BR'
        | 'IO'
        | 'BN'
        | 'BG'
        | 'BF'
        | 'BI'
        | 'KH'
        | 'CM'
        | 'CA'
        | 'CV'
        | 'KY'
        | 'CF'
        | 'TD'
        | 'CL'
        | 'CN'
        | 'CX'
        | 'CC'
        | 'CO'
        | 'KM'
        | 'CG'
        | 'CD'
        | 'CK'
        | 'CR'
        | 'HR'
        | 'CU'
        | 'CW'
        | 'CY'
        | 'CZ'
        | 'CI'
        | 'DK'
        | 'DJ'
        | 'DM'
        | 'DO'
        | 'EC'
        | 'EG'
        | 'SV'
        | 'GQ'
        | 'ER'
        | 'EE'
        | 'ET'
        | 'FK'
        | 'FO'
        | 'FJ'
        | 'FI'
        | 'FR'
        | 'GF'
        | 'PF'
        | 'TF'
        | 'GA'
        | 'GM'
        | 'GE'
        | 'DE'
        | 'GH'
        | 'GI'
        | 'GR'
        | 'GL'
        | 'GD'
        | 'GP'
        | 'GU'
        | 'GT'
        | 'GG'
        | 'GN'
        | 'GW'
        | 'GY'
        | 'HT'
        | 'HM'
        | 'VA'
        | 'HN'
        | 'HK'
        | 'HU'
        | 'IS'
        | 'IN'
        | 'ID'
        | 'IR'
        | 'IQ'
        | 'IE'
        | 'IM'
        | 'IL'
        | 'IT'
        | 'JM'
        | 'JP'
        | 'JE'
        | 'JO'
        | 'KZ'
        | 'KE'
        | 'KI'
        | 'KR'
        | 'KW'
        | 'KG'
        | 'LA'
        | 'LV'
        | 'LB'
        | 'LS'
        | 'LR'
        | 'LY'
        | 'LI'
        | 'LT'
        | 'LU'
        | 'MO'
        | 'MG'
        | 'MW'
        | 'MY'
        | 'MV'
        | 'ML'
        | 'MT'
        | 'MH'
        | 'MQ'
        | 'MR'
        | 'MU'
        | 'YT'
        | 'MX'
        | 'FM'
        | 'MD'
        | 'MC'
        | 'MN'
        | 'ME'
        | 'MS'
        | 'MA'
        | 'MZ'
        | 'MM'
        | 'NA'
        | 'NR'
        | 'NP'
        | 'NL'
        | 'AN'
        | 'NC'
        | 'NZ'
        | 'NI'
        | 'NE'
        | 'NG'
        | 'NU'
        | 'NF'
        | 'KP'
        | 'MK'
        | 'MP'
        | 'NO'
        | 'OM'
        | 'PK'
        | 'PW'
        | 'PS'
        | 'PA'
        | 'PG'
        | 'PY'
        | 'PE'
        | 'PH'
        | 'PN'
        | 'PL'
        | 'PT'
        | 'PR'
        | 'QA'
        | 'RE'
        | 'RO'
        | 'RU'
        | 'RW'
        | 'BL'
        | 'SH'
        | 'KN'
        | 'LC'
        | 'MF'
        | 'PM'
        | 'VC'
        | 'WS'
        | 'SM'
        | 'ST'
        | 'SA'
        | 'SN'
        | 'RS'
        | 'CS'
        | 'SC'
        | 'SL'
        | 'SG'
        | 'SX'
        | 'SK'
        | 'SI'
        | 'SB'
        | 'SO'
        | 'ZA'
        | 'GS'
        | 'SS'
        | 'ES'
        | 'LK'
        | 'SD'
        | 'SR'
        | 'SJ'
        | 'SZ'
        | 'SE'
        | 'CH'
        | 'SY'
        | 'TW'
        | 'TJ'
        | 'TZ'
        | 'TH'
        | 'TL'
        | 'TG'
        | 'TK'
        | 'TO'
        | 'TT'
        | 'TN'
        | 'TR'
        | 'TM'
        | 'TC'
        | 'TV'
        | 'UG'
        | 'UA'
        | 'AE'
        | 'GB'
        | 'US'
        | 'UM'
        | 'UY'
        | 'UZ'
        | 'VU'
        | 'VE'
        | 'VN'
        | 'VG'
        | 'VI'
        | 'WF'
        | 'EH'
        | 'YE'
        | 'ZM'
        | 'ZW'
        | 'AX';

      createdAt: string | null;

      createdBy: string | null;

      ownerId: string | null;

      queuedAt: string | null;

      sizeBytes: number | null;

      source: 'user' | 'system' | 'portal' | 'store';

      status: 'queued' | 'available' | 'failed' | 'pruned';

      targetSdk: number | null;

      updatedAt: string | null;

      /**
       * @deprecated Deprecated: use ownerId (tenancy) / createdBy (actor).
       */
      userId: string | null;

      versionCode: number;

      versionName: string;
    }
  }
}

export interface AppDeleteResponse {
  message: string;

  success: true;
}

export interface AppConfirmUploadResponse {
  message: string;

  success: true;
}

export interface AppCreateSignedUploadURLResponse {
  /**
   * App ID
   */
  appId: string;

  /**
   * App version ID
   */
  versionId: string;

  r2UploadUrls?: Array<AppCreateSignedUploadURLResponse.R2UploadURL>;

  uploads?: Array<AppCreateSignedUploadURLResponse.Upload>;
}

export namespace AppCreateSignedUploadURLResponse {
  export interface R2UploadURL {
    fileName: string;

    r2UploadUrl: string;
  }

  export interface Upload {
    file: Upload.File;

    upload: Upload.Upload | null;
  }

  export namespace Upload {
    export interface File {
      id: string;

      /**
       * What the File is when attached to a run as an artifact; null when it may not be
       * one. Derived from `purpose`.
       */
      artifactKind: 'output' | 'screenshot' | 'recording' | 'log' | null;

      attachedTo: File.AttachedTo | null;

      billed: boolean;

      createdAt: string;

      createdBy: string | null;

      /**
       * Whether the owner may delete this File through DELETE /files/{id}
       */
      deletable: boolean;

      deletedAt: string | null;

      deleteReason: 'expired' | 'user' | 'resource' | 'abandoned' | null;

      expiresAt: string | null;

      filename: string;

      md5: string | null;

      mimeType: string;

      /**
       * Purpose name, see the purposes list.
       */
      purpose: string;

      sha256: string | null;

      sizeBytes: number;

      source: 'user' | 'agent' | 'workflow' | 'system';

      status: 'pending' | 'ready' | 'deleting' | 'deleted';

      url: string;
    }

    export namespace File {
      export interface AttachedTo {
        id: string;

        type: string;
      }
    }

    export interface Upload {
      expiresAt: string;

      headers: { [key: string]: string };

      method: 'PUT';

      url: string;
    }
  }
}

export interface AppListVersionsResponse {
  data: Array<AppListVersionsResponse.Data>;
}

export namespace AppListVersionsResponse {
  export interface Data {
    id: string;

    appId: string;

    country:
      | 'AF'
      | 'AL'
      | 'DZ'
      | 'AS'
      | 'AD'
      | 'AO'
      | 'AI'
      | 'AQ'
      | 'AG'
      | 'AR'
      | 'AM'
      | 'AW'
      | 'AP'
      | 'AU'
      | 'AT'
      | 'AZ'
      | 'BS'
      | 'BH'
      | 'BD'
      | 'BB'
      | 'BY'
      | 'BE'
      | 'BZ'
      | 'BJ'
      | 'BM'
      | 'BT'
      | 'BO'
      | 'BQ'
      | 'BA'
      | 'BW'
      | 'BV'
      | 'BR'
      | 'IO'
      | 'BN'
      | 'BG'
      | 'BF'
      | 'BI'
      | 'KH'
      | 'CM'
      | 'CA'
      | 'CV'
      | 'KY'
      | 'CF'
      | 'TD'
      | 'CL'
      | 'CN'
      | 'CX'
      | 'CC'
      | 'CO'
      | 'KM'
      | 'CG'
      | 'CD'
      | 'CK'
      | 'CR'
      | 'HR'
      | 'CU'
      | 'CW'
      | 'CY'
      | 'CZ'
      | 'CI'
      | 'DK'
      | 'DJ'
      | 'DM'
      | 'DO'
      | 'EC'
      | 'EG'
      | 'SV'
      | 'GQ'
      | 'ER'
      | 'EE'
      | 'ET'
      | 'FK'
      | 'FO'
      | 'FJ'
      | 'FI'
      | 'FR'
      | 'GF'
      | 'PF'
      | 'TF'
      | 'GA'
      | 'GM'
      | 'GE'
      | 'DE'
      | 'GH'
      | 'GI'
      | 'GR'
      | 'GL'
      | 'GD'
      | 'GP'
      | 'GU'
      | 'GT'
      | 'GG'
      | 'GN'
      | 'GW'
      | 'GY'
      | 'HT'
      | 'HM'
      | 'VA'
      | 'HN'
      | 'HK'
      | 'HU'
      | 'IS'
      | 'IN'
      | 'ID'
      | 'IR'
      | 'IQ'
      | 'IE'
      | 'IM'
      | 'IL'
      | 'IT'
      | 'JM'
      | 'JP'
      | 'JE'
      | 'JO'
      | 'KZ'
      | 'KE'
      | 'KI'
      | 'KR'
      | 'KW'
      | 'KG'
      | 'LA'
      | 'LV'
      | 'LB'
      | 'LS'
      | 'LR'
      | 'LY'
      | 'LI'
      | 'LT'
      | 'LU'
      | 'MO'
      | 'MG'
      | 'MW'
      | 'MY'
      | 'MV'
      | 'ML'
      | 'MT'
      | 'MH'
      | 'MQ'
      | 'MR'
      | 'MU'
      | 'YT'
      | 'MX'
      | 'FM'
      | 'MD'
      | 'MC'
      | 'MN'
      | 'ME'
      | 'MS'
      | 'MA'
      | 'MZ'
      | 'MM'
      | 'NA'
      | 'NR'
      | 'NP'
      | 'NL'
      | 'AN'
      | 'NC'
      | 'NZ'
      | 'NI'
      | 'NE'
      | 'NG'
      | 'NU'
      | 'NF'
      | 'KP'
      | 'MK'
      | 'MP'
      | 'NO'
      | 'OM'
      | 'PK'
      | 'PW'
      | 'PS'
      | 'PA'
      | 'PG'
      | 'PY'
      | 'PE'
      | 'PH'
      | 'PN'
      | 'PL'
      | 'PT'
      | 'PR'
      | 'QA'
      | 'RE'
      | 'RO'
      | 'RU'
      | 'RW'
      | 'BL'
      | 'SH'
      | 'KN'
      | 'LC'
      | 'MF'
      | 'PM'
      | 'VC'
      | 'WS'
      | 'SM'
      | 'ST'
      | 'SA'
      | 'SN'
      | 'RS'
      | 'CS'
      | 'SC'
      | 'SL'
      | 'SG'
      | 'SX'
      | 'SK'
      | 'SI'
      | 'SB'
      | 'SO'
      | 'ZA'
      | 'GS'
      | 'SS'
      | 'ES'
      | 'LK'
      | 'SD'
      | 'SR'
      | 'SJ'
      | 'SZ'
      | 'SE'
      | 'CH'
      | 'SY'
      | 'TW'
      | 'TJ'
      | 'TZ'
      | 'TH'
      | 'TL'
      | 'TG'
      | 'TK'
      | 'TO'
      | 'TT'
      | 'TN'
      | 'TR'
      | 'TM'
      | 'TC'
      | 'TV'
      | 'UG'
      | 'UA'
      | 'AE'
      | 'GB'
      | 'US'
      | 'UM'
      | 'UY'
      | 'UZ'
      | 'VU'
      | 'VE'
      | 'VN'
      | 'VG'
      | 'VI'
      | 'WF'
      | 'EH'
      | 'YE'
      | 'ZM'
      | 'ZW'
      | 'AX';

    createdAt: string | null;

    createdBy: string | null;

    ownerId: string | null;

    queuedAt: string | null;

    sizeBytes: number | null;

    source: 'user' | 'system' | 'portal' | 'store';

    status: 'queued' | 'available' | 'failed' | 'pruned';

    targetSdk: number | null;

    updatedAt: string | null;

    /**
     * @deprecated Deprecated: use ownerId (tenancy) / createdBy (actor).
     */
    userId: string | null;

    versionCode: number;

    versionName: string;
  }
}

export interface AppMarkFailedResponse {
  message: string;

  success: true;
}

export interface AppStorageUsageResponse {
  data: AppStorageUsageResponse.Data;
}

export namespace AppStorageUsageResponse {
  export interface Data {
    /**
     * Bytes included in the plan. Null when unlimited, unknown, or storage billing is
     * off.
     */
    includedBytes: number | null;

    /**
     * Hard admission bound in bytes: included + max purchasable overage, or included
     * when overage is not allowed. Null = unlimited, unknown, or storage billing is
     * off.
     */
    maxBytes: number | null;

    /**
     * True when usage above includedBytes is billed as overage instead of blocked
     */
    overageAllowed: boolean;

    /**
     * Bytes currently used (the sum of the user’s app versions when storage billing is
     * off)
     */
    usedBytes: number;
  }
}

export interface AppListParams {
  order?: 'asc' | 'desc';

  page?: number;

  pageSize?: number;

  platform?: 'all' | 'android' | 'ios';

  query?: string;

  sortBy?: 'createdAt' | 'name';

  /**
   * Only list apps that have a version of this source (for example `user` for the
   * apps you uploaded).
   */
  source?: 'user' | 'system' | 'portal' | 'store';

  status?: 'all' | 'queued' | 'available' | 'failed' | 'pruned';
}

export interface AppCreateSignedUploadURLParams {
  bundleId: string;

  displayName: string;

  files: Array<AppCreateSignedUploadURLParams.File>;

  versionCode: number;

  versionName: string;

  /**
   * Country code for Search Results
   */
  country?: string;

  description?: string;

  developerName?: string;

  iconURL?: string;

  platform?: 'android' | 'ios';

  targetSdk?: number;
}

export namespace AppCreateSignedUploadURLParams {
  export interface File {
    contentType:
      | 'application/vnd.android.package-archive'
      | 'application/octet-stream'
      | 'application/zip'
      | 'application/x-itunes-ipa';

    fileName: string;

    sha256?: string;

    /**
     * Declared member bytes. All members need SHA and size to select strict uploads.
     */
    sizeBytes?: number;
  }
}

export declare namespace Apps {
  export {
    type AppRetrieveResponse as AppRetrieveResponse,
    type AppListResponse as AppListResponse,
    type AppDeleteResponse as AppDeleteResponse,
    type AppConfirmUploadResponse as AppConfirmUploadResponse,
    type AppCreateSignedUploadURLResponse as AppCreateSignedUploadURLResponse,
    type AppListVersionsResponse as AppListVersionsResponse,
    type AppMarkFailedResponse as AppMarkFailedResponse,
    type AppStorageUsageResponse as AppStorageUsageResponse,
    type AppListParams as AppListParams,
    type AppCreateSignedUploadURLParams as AppCreateSignedUploadURLParams,
  };
}
