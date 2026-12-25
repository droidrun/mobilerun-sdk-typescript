// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class Commerce extends APIResource {
  /**
   * Get the balance, entitlements and usage of the organization
   */
  balance(options?: RequestOptions): APIPromise<CommerceBalanceResponse> {
    return this._client.get('/commerce/balance', options);
  }

  /**
   * List the plans and add-ons that can be purchased
   */
  catalog(
    query: CommerceCatalogParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CommerceCatalogResponse> {
    return this._client.get('/commerce/catalog', { query, ...options });
  }

  /**
   * List the cloud devices that can be purchased
   */
  devices(options?: RequestOptions): APIPromise<CommerceDevicesResponse> {
    return this._client.get('/commerce/devices', options);
  }
}

export interface CommerceBalanceResponse {
  entitlements: Array<CommerceBalanceResponse.Entitlement>;

  usage?: CommerceBalanceResponse.Usage;
}

export namespace CommerceBalanceResponse {
  export interface Entitlement {
    entitled: boolean;

    granted: number;

    key: string;

    label: string;

    nextResetAt: number | null;

    remaining: number;

    unlimited: boolean;

    used: number;
  }

  export interface Usage {
    categories: Array<Usage.Category>;

    currentPlan: Usage.CurrentPlan | null;

    period: Usage.Period | null;

    recommendedPlan: Usage.RecommendedPlan | null;

    spending: Usage.Spending | null;
  }

  export namespace Usage {
    export interface Category {
      included: number | null;

      includedUsed: number | null;

      key: 'minutes' | 'credits' | 'traffic';

      label: string;

      overageAllowed: boolean;

      overageCap: number | null;

      overageUsed: number | null;

      remaining: number | null;

      status:
        'included' | 'near_included_limit' | 'payg' | 'covered_by_credits' | 'limit_reached' | 'unavailable';

      unit: string;

      unitPrice: number | null;
    }

    export interface CurrentPlan {
      name: string;
    }

    export interface Period {
      end: number;

      start: number;
    }

    export interface RecommendedPlan {
      name: string;
    }

    export interface Spending {
      capsUsd: Spending.CapsUsd | null;
    }

    export namespace Spending {
      export interface CapsUsd {
        credits?: number;

        minutes?: number;

        traffic?: number;
      }
    }
  }
}

export interface CommerceCatalogResponse {
  currency: string;

  offers: Array<CommerceCatalogResponse.Offer>;
}

export namespace CommerceCatalogResponse {
  export interface Offer {
    availability: Offer.Availability | null;

    category: string;

    includes: Array<Offer.Include>;

    kind: 'plan' | 'add_on';

    name: string;

    price: Offer.Price | null;

    variantOf: string | null;
  }

  export namespace Offer {
    export interface Availability {
      countries: Array<string> | null;

      inStock: boolean;
    }

    export interface Include {
      included: number | null;

      key: string;

      label: string | null;

      overage: Include.Overage | null;

      reset: Include.Reset | null;

      unlimited: boolean;
    }

    export namespace Include {
      export interface Overage {
        amount: number;

        billingUnits: number;
      }

      export interface Reset {
        interval: 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'semi_annual' | 'year';

        intervalCount: number;
      }
    }

    export interface Price {
      amount: number;

      interval: 'one_off' | 'week' | 'month' | 'quarter' | 'semi_annual' | 'year';

      intervalCount: number;
    }
  }
}

export interface CommerceDevicesResponse {
  devices: Array<CommerceDevicesResponse.Device>;
}

export namespace CommerceDevicesResponse {
  export interface Device {
    deviceType: string;

    displayName: string;

    inStock: boolean;

    prices: Device.Prices;

    purchasable: boolean;

    regions: Array<string>;

    sku: string;
  }

  export namespace Device {
    export interface Prices {
      monthly: Prices.Monthly;

      yearly?: Prices.Yearly;
    }

    export namespace Prices {
      export interface Monthly {
        amount: number;

        currency: string;
      }

      export interface Yearly {
        amount: number;

        currency: string;

        monthlyEquivalent: number;
      }
    }
  }
}

export interface CommerceCatalogParams {
  category?: 'plan' | 'device' | 'proxy' | 'number' | 'mailbox' | 'top_up';
}

export declare namespace Commerce {
  export {
    type CommerceBalanceResponse as CommerceBalanceResponse,
    type CommerceCatalogResponse as CommerceCatalogResponse,
    type CommerceDevicesResponse as CommerceDevicesResponse,
    type CommerceCatalogParams as CommerceCatalogParams,
  };
}
