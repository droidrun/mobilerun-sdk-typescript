// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class Installations extends APIResource {
  /**
   * List your organisation’s marketplace installations
   */
  list(options?: RequestOptions): APIPromise<InstallationListResponse> {
    return this._client.get('/marketplace/installations', options);
  }
}

export interface InstallationListResponse {
  data: InstallationListResponse.Data;
}

export namespace InstallationListResponse {
  export interface Data {
    items: Array<Data.Item>;
  }

  export namespace Data {
    export interface Item {
      id: string;

      consentedAt: string;

      consentedBy: string;

      listingId: string;

      orgId: string;

      slug: string;

      updatedAt: string;

      versions: Array<Item.Version>;
    }

    export namespace Item {
      export interface Version {
        consentedAt: string;

        consentedBy: string;

        contract: Version.Contract;

        scriptId: string;

        updatedAt: string;
      }

      export namespace Version {
        export interface Contract {
          acknowledged: Array<Contract.Acknowledged>;

          acknowledgedFor: string | null;

          datasetKey: string | null;

          hosts: Array<string>;

          outputKind: string | null;

          permissions: Array<Contract.Permission>;

          publisherOrgId: string;

          requires: Array<'device' | 'mailbox' | 'proxy' | 'tasks' | 'ai'>;
        }

        export namespace Contract {
          export interface Acknowledged {
            action: 'read';

            resource: 'mailbox' | 'phone_number' | 'proxy' | 'device_profile';
          }

          export interface Permission {
            action: string;

            resource: string;
          }
        }
      }
    }
  }
}

export declare namespace Installations {
  export { type InstallationListResponse as InstallationListResponse };
}
