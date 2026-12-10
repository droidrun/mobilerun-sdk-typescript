// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import { APIPromise } from '../../../../core/api-promise';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

export class Fields extends APIResource {
  /**
   * Adds a single field to an existing credential. The body specifies a `fieldType`
   * (one of the supported field types) and its value. Returns a conflict if a field
   * of that type already exists on the credential.
   */
  create(
    credentialName: string,
    params: FieldCreateParams,
    options?: RequestOptions,
  ): APIPromise<FieldCreateResponse> {
    const { packageName, ...body } = params;
    return this._client.post(
      path`/credentials/packages/${packageName}/credentials/${credentialName}/fields`,
      { body, ...options },
    );
  }

  /**
   * Updates the value of an existing field on a credential, identified by
   * `packageName`, `credentialName`, and `fieldType` in the path. The body carries
   * the new value and returns the updated credential.
   */
  update(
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
    params: FieldUpdateParams,
    options?: RequestOptions,
  ): APIPromise<FieldUpdateResponse> {
    const { packageName, credentialName, ...body } = params;
    return this._client.patch(
      path`/credentials/packages/${packageName}/credentials/${credentialName}/fields/${fieldType}`,
      { body, ...options },
    );
  }

  /**
   * Removes a single field of the given `fieldType` from the specified credential
   * while leaving the credential itself intact. Returns the updated credential.
   */
  delete(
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
    params: FieldDeleteParams,
    options?: RequestOptions,
  ): APIPromise<FieldDeleteResponse> {
    const { packageName, credentialName } = params;
    return this._client.delete(
      path`/credentials/packages/${packageName}/credentials/${credentialName}/fields/${fieldType}`,
      options,
    );
  }
}

export interface FieldCreateResponse {
  data: FieldCreateResponse.Data;

  message: string;

  success: true;
}

export namespace FieldCreateResponse {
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

export interface FieldUpdateResponse {
  data: FieldUpdateResponse.Data;

  message: string;

  success: true;
}

export namespace FieldUpdateResponse {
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

export interface FieldDeleteResponse {
  message: string;

  success: true;

  data?: FieldDeleteResponse.Data;
}

export namespace FieldDeleteResponse {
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

export interface FieldCreateParams {
  /**
   * Path param
   */
  packageName: string;

  /**
   * Body param
   */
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

  /**
   * Body param
   */
  value: string;
}

export interface FieldUpdateParams {
  /**
   * Path param
   */
  packageName: string;

  /**
   * Path param
   */
  credentialName: string;

  /**
   * Body param
   */
  value: string;
}

export interface FieldDeleteParams {
  packageName: string;

  credentialName: string;
}

export declare namespace Fields {
  export {
    type FieldCreateResponse as FieldCreateResponse,
    type FieldUpdateResponse as FieldUpdateResponse,
    type FieldDeleteResponse as FieldDeleteResponse,
    type FieldCreateParams as FieldCreateParams,
    type FieldUpdateParams as FieldUpdateParams,
    type FieldDeleteParams as FieldDeleteParams,
  };
}
