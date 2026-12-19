// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as OnepasswordAPI from './onepassword/onepassword';
import {
  Onepassword,
  OnepasswordConnectParams,
  OnepasswordConnectResponse,
  OnepasswordDisconnectResponse,
  OnepasswordRetrieveResponse,
} from './onepassword/onepassword';
import * as PackagesAPI from './packages/packages';
import {
  PackageCreateParams,
  PackageCreateResponse,
  PackageListAllResponse,
  PackageListResponse,
  Packages,
} from './packages/packages';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Credentials extends APIResource {
  packages: PackagesAPI.Packages = new PackagesAPI.Packages(this._client);
  onepassword: OnepasswordAPI.Onepassword = new OnepasswordAPI.Onepassword(this._client);

  /**
   * Returns one credential by its id: package, name, label and the field types,
   * never values. Unknown ids and ids of another owner answer 404.
   */
  retrieve(credentialID: string, options?: RequestOptions): APIPromise<CredentialRetrieveResponse> {
    return this._client.get(path`/credentials/${credentialID}`, options);
  }

  /**
   * Returns a paginated list of all credentials belonging to the authenticated user
   * across every package. Accepts standard pagination query parameters and responds
   * with the credential items plus pagination metadata.
   */
  list(
    query: CredentialListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CredentialListResponse> {
    return this._client.get('/credentials', { query, ...options });
  }

  /**
   * Returns the credential by id reduced to the one field of the given `fieldType`,
   * with its value. Only credentials with values stored in Mobilerun are served: 404
   * when the id is unknown, belongs to another owner, the credential is linked
   * (1Password or wallet), or has no such field. `app` (required) is the app package
   * in the foreground: the owner compares it, in the stored folder form, with the
   * credential's package and answers 409 credential_app_mismatch without a value
   * unless it matches or the credential is in all_apps; payment cards are always
   * refused with 409. Every call writes an identifiers-only audit log line, and a
   * refusal a second one.
   */
  retrieveField(
    fieldType:
      | 'email'
      | 'username'
      | 'password'
      | 'api_token'
      | 'phone_number'
      | 'two_factor_secret'
      | 'backup_codes'
      | 'cc_number'
      | 'cc_exp'
      | 'cc_csc'
      | 'cc_name',
    params: CredentialRetrieveFieldParams,
    options?: RequestOptions,
  ): APIPromise<CredentialRetrieveFieldResponse> {
    const { credentialId, ...query } = params;
    return this._client.get(path`/credentials/${credentialId}/fields/${fieldType}`, { query, ...options });
  }
}

export interface CredentialRetrieveResponse {
  data: CredentialRetrieveResponse.Data;
}

export namespace CredentialRetrieveResponse {
  export interface Data {
    id: string;

    createdBy: string | null;

    credentialName: string;

    fields: Array<Data.Field>;

    ownerId: string;

    packageName: string;

    /**
     * @deprecated Opaque legacy pair reference; not a physical storage address.
     */
    secretPath: string;

    /**
     * @deprecated Deprecated: use createdBy (same value — the creating actor). Null
     * for credentials created before rollout.
     */
    userId: string | null;

    label?: string;

    link?: Data.UnionMember0 | Data.UnionMember1;

    source?: 'mobilerun' | 'onepassword' | 'wallet';
  }

  export namespace Data {
    export interface Field {
      fieldType:
        | 'email'
        | 'username'
        | 'password'
        | 'api_token'
        | 'phone_number'
        | 'two_factor_secret'
        | 'backup_codes'
        | 'cc_number'
        | 'cc_exp'
        | 'cc_csc'
        | 'cc_name';

      value?: string;
    }

    export interface UnionMember0 {
      fieldMap: Array<UnionMember0.FieldMap>;

      itemId: string;

      itemTitle: string;

      provider: 'onepassword';

      vaultId: string;

      vaultName: string;
    }

    export namespace UnionMember0 {
      export interface FieldMap {
        fieldId: string;

        fieldType:
          | 'email'
          | 'username'
          | 'password'
          | 'api_token'
          | 'phone_number'
          | 'two_factor_secret'
          | 'backup_codes'
          | 'cc_number'
          | 'cc_exp'
          | 'cc_csc'
          | 'cc_name';
      }
    }

    export interface UnionMember1 {
      cardId: string;

      fieldMap: Array<UnionMember1.FieldMap>;

      label: string;

      provider: 'wallet';
    }

    export namespace UnionMember1 {
      export interface FieldMap {
        fieldId: string;

        fieldType:
          | 'email'
          | 'username'
          | 'password'
          | 'api_token'
          | 'phone_number'
          | 'two_factor_secret'
          | 'backup_codes'
          | 'cc_number'
          | 'cc_exp'
          | 'cc_csc'
          | 'cc_name';
      }
    }
  }
}

export interface CredentialListResponse {
  items: Array<CredentialListResponse.Item>;

  pagination: Shared.Pagination;
}

export namespace CredentialListResponse {
  export interface Item {
    id: string;

    createdBy: string | null;

    credentialName: string;

    fields: Array<Item.Field>;

    ownerId: string;

    packageName: string;

    /**
     * @deprecated Opaque legacy pair reference; not a physical storage address.
     */
    secretPath: string;

    /**
     * @deprecated Deprecated: use createdBy (same value — the creating actor). Null
     * for credentials created before rollout.
     */
    userId: string | null;

    label?: string;

    link?: Item.UnionMember0 | Item.UnionMember1;

    source?: 'mobilerun' | 'onepassword' | 'wallet';
  }

  export namespace Item {
    export interface Field {
      fieldType:
        | 'email'
        | 'username'
        | 'password'
        | 'api_token'
        | 'phone_number'
        | 'two_factor_secret'
        | 'backup_codes'
        | 'cc_number'
        | 'cc_exp'
        | 'cc_csc'
        | 'cc_name';

      value: string;
    }

    export interface UnionMember0 {
      fieldMap: Array<UnionMember0.FieldMap>;

      itemId: string;

      itemTitle: string;

      provider: 'onepassword';

      vaultId: string;

      vaultName: string;
    }

    export namespace UnionMember0 {
      export interface FieldMap {
        fieldId: string;

        fieldType:
          | 'email'
          | 'username'
          | 'password'
          | 'api_token'
          | 'phone_number'
          | 'two_factor_secret'
          | 'backup_codes'
          | 'cc_number'
          | 'cc_exp'
          | 'cc_csc'
          | 'cc_name';
      }
    }

    export interface UnionMember1 {
      cardId: string;

      fieldMap: Array<UnionMember1.FieldMap>;

      label: string;

      provider: 'wallet';
    }

    export namespace UnionMember1 {
      export interface FieldMap {
        fieldId: string;

        fieldType:
          | 'email'
          | 'username'
          | 'password'
          | 'api_token'
          | 'phone_number'
          | 'two_factor_secret'
          | 'backup_codes'
          | 'cc_number'
          | 'cc_exp'
          | 'cc_csc'
          | 'cc_name';
      }
    }
  }
}

export interface CredentialRetrieveFieldResponse {
  data: CredentialRetrieveFieldResponse.Data;
}

export namespace CredentialRetrieveFieldResponse {
  export interface Data {
    id: string;

    createdBy: string | null;

    credentialName: string;

    fields: Array<Data.Field>;

    ownerId: string;

    packageName: string;

    /**
     * @deprecated Opaque legacy pair reference; not a physical storage address.
     */
    secretPath: string;

    /**
     * @deprecated Deprecated: use createdBy (same value — the creating actor). Null
     * for credentials created before rollout.
     */
    userId: string | null;

    label?: string;

    link?: Data.UnionMember0 | Data.UnionMember1;

    source?: 'mobilerun' | 'onepassword' | 'wallet';
  }

  export namespace Data {
    export interface Field {
      fieldType:
        | 'email'
        | 'username'
        | 'password'
        | 'api_token'
        | 'phone_number'
        | 'two_factor_secret'
        | 'backup_codes'
        | 'cc_number'
        | 'cc_exp'
        | 'cc_csc'
        | 'cc_name';

      value: string;
    }

    export interface UnionMember0 {
      fieldMap: Array<UnionMember0.FieldMap>;

      itemId: string;

      itemTitle: string;

      provider: 'onepassword';

      vaultId: string;

      vaultName: string;
    }

    export namespace UnionMember0 {
      export interface FieldMap {
        fieldId: string;

        fieldType:
          | 'email'
          | 'username'
          | 'password'
          | 'api_token'
          | 'phone_number'
          | 'two_factor_secret'
          | 'backup_codes'
          | 'cc_number'
          | 'cc_exp'
          | 'cc_csc'
          | 'cc_name';
      }
    }

    export interface UnionMember1 {
      cardId: string;

      fieldMap: Array<UnionMember1.FieldMap>;

      label: string;

      provider: 'wallet';
    }

    export namespace UnionMember1 {
      export interface FieldMap {
        fieldId: string;

        fieldType:
          | 'email'
          | 'username'
          | 'password'
          | 'api_token'
          | 'phone_number'
          | 'two_factor_secret'
          | 'backup_codes'
          | 'cc_number'
          | 'cc_exp'
          | 'cc_csc'
          | 'cc_name';
      }
    }
  }
}

export interface CredentialListParams {
  page?: number;

  pageSize?: number;
}

export interface CredentialRetrieveFieldParams {
  /**
   * Path param
   */
  credentialId: string;

  /**
   * Query param: The app package in the foreground (e.g. com.example.app). The value
   * is only returned for a credential stored under this app or in all_apps.
   */
  app: string;
}

Credentials.Packages = Packages;
Credentials.Onepassword = Onepassword;

export declare namespace Credentials {
  export {
    type CredentialRetrieveResponse as CredentialRetrieveResponse,
    type CredentialListResponse as CredentialListResponse,
    type CredentialRetrieveFieldResponse as CredentialRetrieveFieldResponse,
    type CredentialListParams as CredentialListParams,
    type CredentialRetrieveFieldParams as CredentialRetrieveFieldParams,
  };

  export {
    Packages as Packages,
    type PackageCreateResponse as PackageCreateResponse,
    type PackageListResponse as PackageListResponse,
    type PackageListAllResponse as PackageListAllResponse,
    type PackageCreateParams as PackageCreateParams,
  };

  export {
    Onepassword as Onepassword,
    type OnepasswordRetrieveResponse as OnepasswordRetrieveResponse,
    type OnepasswordConnectResponse as OnepasswordConnectResponse,
    type OnepasswordDisconnectResponse as OnepasswordDisconnectResponse,
    type OnepasswordConnectParams as OnepasswordConnectParams,
  };
}
