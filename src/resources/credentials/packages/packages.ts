// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as LinksAPI from './links';
import { LinkCreateParams, LinkCreateResponse, Links } from './links';
import * as CredentialsAPI from './credentials/credentials';
import {
  CredentialCreateParams,
  CredentialCreateResponse,
  CredentialDeleteParams,
  CredentialDeleteResponse,
  CredentialUpdateParams,
  CredentialUpdateResponse,
  Credentials,
} from './credentials/credentials';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Packages extends APIResource {
  credentials: CredentialsAPI.Credentials = new CredentialsAPI.Credentials(this._client);
  links: LinksAPI.Links = new LinksAPI.Links(this._client);

  /**
   * Creates a new package (identified by `packageName`) under which credentials can
   * be grouped. Returns a conflict if a package with the same name already exists
   * for the user.
   */
  create(body: PackageCreateParams, options?: RequestOptions): APIPromise<PackageCreateResponse> {
    return this._client.post('/credentials/packages', { body, ...options });
  }

  /**
   * By default, returns all credentials in this package with native values. Filter
   * by credentialName and optionally fieldType. Unknown names return an empty list.
   * Linked credentials always have empty fields. Use values=false to list native
   * fields without values.
   */
  list(
    packageName: string,
    query: PackageListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PackageListResponse> {
    return this._client.get(path`/credentials/packages/${packageName}`, { query, ...options });
  }

  /**
   * Returns the names of all packages (apps) the authenticated owner has credentials
   * grouped under. Use this to discover which `packageName` values are valid for the
   * per-package credential routes.
   */
  listAll(options?: RequestOptions): APIPromise<PackageListAllResponse> {
    return this._client.get('/credentials/packages', options);
  }
}

export interface PackageCreateResponse {
  data: PackageCreateResponse.Data;
}

export namespace PackageCreateResponse {
  export interface Data {
    packageName: string;
  }
}

export interface PackageListResponse {
  data: Array<PackageListResponse.Data>;
}

export namespace PackageListResponse {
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

export interface PackageListAllResponse {
  data: Array<PackageListAllResponse.Data>;
}

export namespace PackageListAllResponse {
  export interface Data {
    packageName: string;
  }
}

export interface PackageCreateParams {
  packageName: string;
}

export interface PackageListParams {
  credentialName?: string;

  /**
   * Requires credentialName. Missing fields return [].
   */
  fieldType?:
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

  /**
   * Set false to omit field values.
   */
  values?: 'true' | 'false';
}

Packages.Credentials = Credentials;
Packages.Links = Links;

export declare namespace Packages {
  export {
    type PackageCreateResponse as PackageCreateResponse,
    type PackageListResponse as PackageListResponse,
    type PackageListAllResponse as PackageListAllResponse,
    type PackageCreateParams as PackageCreateParams,
    type PackageListParams as PackageListParams,
  };

  export {
    Credentials as Credentials,
    type CredentialCreateResponse as CredentialCreateResponse,
    type CredentialUpdateResponse as CredentialUpdateResponse,
    type CredentialDeleteResponse as CredentialDeleteResponse,
    type CredentialCreateParams as CredentialCreateParams,
    type CredentialUpdateParams as CredentialUpdateParams,
    type CredentialDeleteParams as CredentialDeleteParams,
  };

  export {
    Links as Links,
    type LinkCreateResponse as LinkCreateResponse,
    type LinkCreateParams as LinkCreateParams,
  };
}
