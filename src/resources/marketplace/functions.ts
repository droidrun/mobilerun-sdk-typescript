// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Functions extends APIResource {
  /**
   * Get an approved listing with its highest approved version
   */
  retrieve(slug: string, options?: RequestOptions): APIPromise<FunctionRetrieveResponse> {
    return this._client.get(path`/marketplace/functions/${slug}`, options);
  }

  /**
   * List approved marketplace functions
   */
  list(
    query: FunctionListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<FunctionListResponse> {
    return this._client.get('/marketplace/functions', { query, ...options });
  }

  /**
   * List approved versions, newest first
   */
  listVersions(slug: string, options?: RequestOptions): APIPromise<FunctionListVersionsResponse> {
    return this._client.get(path`/marketplace/functions/${slug}/versions`, options);
  }
}

export interface FunctionRetrieveResponse {
  data: FunctionRetrieveResponse.Data;
}

export namespace FunctionRetrieveResponse {
  export interface Data {
    access: 'public' | 'granted';

    category: string;

    description: string;

    icon: string;

    /**
     * The caller's organisation has an installation for this listing.
     */
    installed: boolean;

    publisher: Data.Publisher;

    slug: string;

    /**
     * Extra function minutes charged once per succeeded run; null = no fee.
     */
    successFeeMinutes: number | null;

    summary: string;

    title: string;

    version: Data.Version;
  }

  export namespace Data {
    export interface Publisher {
      badge: 'official' | 'verified' | null;

      description: string | null;

      name: string;

      supportContact: string | null;

      websiteUrl: string | null;
    }

    export interface Version {
      apiKeyPermissions: { [key: string]: Array<string> };

      approvedAt: string;

      /**
       * Whether the caller's organisation has consented to what this version asks for.
       */
      consent: Version.Consent;

      datasetKey: string | null;

      functionId: string;

      hosts: Array<string>;

      inputSchema: { [key: string]: unknown } | null;

      outputKind: string | null;

      outputSchema: { [key: string]: unknown } | null;

      requires: Version.Requires;

      requiresDevice: boolean;

      version: number;
    }

    export namespace Version {
      /**
       * Whether the caller's organisation has consented to what this version asks for.
       */
      export interface Consent {
        covered: boolean;

        missing: Consent.Missing;
      }

      export namespace Consent {
        export interface Missing {
          consumerDataReads: Array<Missing.ConsumerDataRead>;

          datasetKey: boolean;

          hosts: Array<string>;

          outputKind: boolean;

          permissions: Array<Missing.Permission>;

          publisherOrgId: boolean;

          requires: Array<'device' | 'mailbox' | 'proxy' | 'tasks' | 'ai'>;
        }

        export namespace Missing {
          export interface ConsumerDataRead {
            action: 'read';

            resource: 'mailbox' | 'phone_number' | 'proxy' | 'device_profile';
          }

          export interface Permission {
            action: string;

            resource: string;
          }
        }
      }

      export interface Requires {
        /**
         * Platform AI usage of a run is billed to the organisation that starts it.
         */
        ai: boolean;

        device: boolean;

        mailbox: boolean;

        proxy: boolean;

        tasks: boolean;
      }
    }
  }
}

export interface FunctionListResponse {
  data: FunctionListResponse.Data;
}

export namespace FunctionListResponse {
  export interface Data {
    items: Array<Data.Item>;

    pagination: Shared.Pagination;
  }

  export namespace Data {
    export interface Item {
      access: 'public' | 'granted';

      category: string;

      description: string;

      icon: string;

      /**
       * The caller's organisation has an installation for this listing.
       */
      installed: boolean;

      publisher: Item.Publisher;

      slug: string;

      /**
       * Extra function minutes charged once per succeeded run; null = no fee.
       */
      successFeeMinutes: number | null;

      summary: string;

      title: string;

      version: Item.Version;
    }

    export namespace Item {
      export interface Publisher {
        badge: 'official' | 'verified' | null;

        description: string | null;

        name: string;

        supportContact: string | null;

        websiteUrl: string | null;
      }

      export interface Version {
        apiKeyPermissions: { [key: string]: Array<string> };

        approvedAt: string;

        datasetKey: string | null;

        functionId: string;

        hosts: Array<string>;

        inputSchema: { [key: string]: unknown } | null;

        outputKind: string | null;

        outputSchema: { [key: string]: unknown } | null;

        requires: Version.Requires;

        requiresDevice: boolean;

        version: number;
      }

      export namespace Version {
        export interface Requires {
          /**
           * Platform AI usage of a run is billed to the organisation that starts it.
           */
          ai: boolean;

          device: boolean;

          mailbox: boolean;

          proxy: boolean;

          tasks: boolean;
        }
      }
    }
  }
}

export interface FunctionListVersionsResponse {
  data: FunctionListVersionsResponse.Data;
}

export namespace FunctionListVersionsResponse {
  export interface Data {
    items: Array<Data.Item>;
  }

  export namespace Data {
    export interface Item {
      apiKeyPermissions: { [key: string]: Array<string> };

      approvedAt: string;

      /**
       * Whether the caller's organisation has consented to what this version asks for.
       */
      consent: Item.Consent;

      datasetKey: string | null;

      functionId: string;

      hosts: Array<string>;

      inputSchema: { [key: string]: unknown } | null;

      outputKind: string | null;

      outputSchema: { [key: string]: unknown } | null;

      requires: Item.Requires;

      requiresDevice: boolean;

      version: number;
    }

    export namespace Item {
      /**
       * Whether the caller's organisation has consented to what this version asks for.
       */
      export interface Consent {
        covered: boolean;

        missing: Consent.Missing;
      }

      export namespace Consent {
        export interface Missing {
          consumerDataReads: Array<Missing.ConsumerDataRead>;

          datasetKey: boolean;

          hosts: Array<string>;

          outputKind: boolean;

          permissions: Array<Missing.Permission>;

          publisherOrgId: boolean;

          requires: Array<'device' | 'mailbox' | 'proxy' | 'tasks' | 'ai'>;
        }

        export namespace Missing {
          export interface ConsumerDataRead {
            action: 'read';

            resource: 'mailbox' | 'phone_number' | 'proxy' | 'device_profile';
          }

          export interface Permission {
            action: string;

            resource: string;
          }
        }
      }

      export interface Requires {
        /**
         * Platform AI usage of a run is billed to the organisation that starts it.
         */
        ai: boolean;

        device: boolean;

        mailbox: boolean;

        proxy: boolean;

        tasks: boolean;
      }
    }
  }
}

export interface FunctionListParams {
  category?: string;

  /**
   * Return only the listing of this function.
   */
  functionId?: string;

  /**
   * Only listings the caller's organisation has installed (true).
   */
  installed?: 'true' | 'false';

  page?: number;

  pageSize?: number;

  /**
   * Case-insensitive substring of title or summary.
   */
  search?: string;
}

export declare namespace Functions {
  export {
    type FunctionRetrieveResponse as FunctionRetrieveResponse,
    type FunctionListResponse as FunctionListResponse,
    type FunctionListVersionsResponse as FunctionListVersionsResponse,
    type FunctionListParams as FunctionListParams,
  };
}
