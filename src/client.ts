// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import type { RequestInit, RequestInfo, BodyInit } from './internal/builtin-types';
import type { HTTPMethod, PromiseOrValue, MergedRequestInit, FinalizedRequestInit } from './internal/types';
import { uuid4 } from './internal/utils/uuid';
import { validatePositiveInteger, isAbsoluteURL, safeJSON } from './internal/utils/values';
import { sleep } from './internal/utils/sleep';
export type { Logger, LogLevel } from './internal/utils/log';
import { castToError, isAbortError } from './internal/errors';
import type { APIResponseProps } from './internal/parse';
import { getPlatformHeaders } from './internal/detect-platform';
import * as Shims from './internal/shims';
import * as Opts from './internal/request-options';
import { stringifyQuery } from './internal/utils/query';
import { VERSION } from './version';
import * as Errors from './core/error';
import * as Uploads from './core/uploads';
import * as API from './resources/index';
import { APIPromise } from './core/api-promise';
import {
  AppConfirmUploadResponse,
  AppCreateSignedUploadURLParams,
  AppCreateSignedUploadURLResponse,
  AppDeleteResponse,
  AppListParams,
  AppListResponse,
  AppListVersionsResponse,
  AppMarkFailedResponse,
  AppRetrieveResponse,
  AppStorageUsageResponse,
  Apps,
} from './resources/apps';
import {
  Commerce,
  CommerceBalanceResponse,
  CommerceCatalogParams,
  CommerceCatalogResponse,
  CommerceDevicesResponse,
} from './resources/commerce';
import {
  FileListParams,
  FileListResponse,
  FileRetrieveResponse,
  FileUsageResponse,
  Files,
} from './resources/files';
import { Identity, IdentityMeResponse } from './resources/identity';
import { ModelListResponse, Models } from './resources/models';
import {
  Proxies,
  ProxyCreateParams,
  ProxyCreateResponse,
  ProxyDeleteResponse,
  ProxyListParams,
  ProxyListResponse,
  ProxyRetrieveResponse,
  ProxyUpdateParams,
  ProxyUpdateResponse,
} from './resources/proxies';
import {
  RoutineFileDeleteManyParams,
  RoutineFileDeleteManyResponse,
  RoutineFileListFoldersParams,
  RoutineFileListFoldersResponse,
  RoutineFileListParams,
  RoutineFileListResponse,
  RoutineFiles,
} from './resources/routine-files';
import { StreamTokenCreateParams, StreamTokenCreateResponse, StreamTokens } from './resources/stream-tokens';
import {
  AgentCreateParams,
  AgentCreateResponse,
  AgentListResponse,
  AgentModelProfilesResponse,
  Agents,
} from './resources/agents/agents';
import { AI } from './resources/ai/ai';
import { Assistant } from './resources/assistant/assistant';
import { Compute } from './resources/compute/compute';
import { Connect } from './resources/connect/connect';
import {
  CredentialListParams,
  CredentialListResponse,
  CredentialRetrieveFieldParams,
  CredentialRetrieveFieldResponse,
  CredentialRetrieveResponse,
  Credentials,
} from './resources/credentials/credentials';
import {
  DeviceCountResponse,
  DeviceCreateParams,
  DeviceCreateResponse,
  DeviceFingerprintParams,
  DeviceFingerprintResponse,
  DeviceListParams,
  DeviceListResponse,
  DeviceResetParams,
  DeviceRetrieveCapabilitiesResponse,
  DeviceRetrieveResponse,
  DeviceSetNameParams,
  DeviceSetNameResponse,
  DeviceStateHistoryParams,
  DeviceStateHistoryResponse,
  DeviceSummaryParams,
  DeviceSummaryResponse,
  DeviceTerminateParams,
  DeviceUpdateIdleTimeoutParams,
  DeviceUpdateIdleTimeoutResponse,
  DeviceWaitReadyResponse,
  Devices,
} from './resources/devices/devices';
import {
  MailboxCapacityResponse,
  MailboxCreateParams,
  MailboxCreateResponse,
  MailboxDeleteResponse,
  MailboxDisconnectResponse,
  MailboxListParams,
  MailboxListResponse,
  MailboxOtpParams,
  MailboxOtpResponse,
  MailboxRestartParams,
  MailboxRestartResponse,
  MailboxRetrieveResponse,
  MailboxUncancelResponse,
  MailboxUpdateParams,
  MailboxUpdateResponse,
  Mailboxes,
} from './resources/mailboxes/mailboxes';
import { Marketplace } from './resources/marketplace/marketplace';
import {
  MessageListParams,
  MessageListResponse,
  MessageRetrieveResponse,
  Messages,
} from './resources/messages/messages';
import {
  NumberCapacityParams,
  NumberCapacityResponse,
  NumberCountriesResponse,
  NumberCreateParams,
  NumberCreateResponse,
  NumberDeleteResponse,
  NumberListParams,
  NumberListResponse,
  NumberRetrieveResponse,
  NumberUpdateParams,
  NumberUpdateResponse,
  Numbers,
} from './resources/numbers/numbers';
import {
  RoutineActivateParams,
  RoutineActivateResponse,
  RoutineCapacityParams,
  RoutineCapacityResponse,
  RoutineCloneParams,
  RoutineCloneResponse,
  RoutineCreateParams,
  RoutineCreateResponse,
  RoutineDeleteResponse,
  RoutineDryRunParams,
  RoutineDryRunResponse,
  RoutineListParams,
  RoutineListResponse,
  RoutineRetrieveResponse,
  RoutineRunParams,
  RoutineRunResponse,
  RoutineTemplateContextParams,
  RoutineTemplateContextResponse,
  RoutineUnblockResponse,
  RoutineUpdateParams,
  RoutineUpdateResponse,
  RoutineValidateParams,
  RoutineValidateResponse,
  RoutineVerifyParams,
  RoutineVerifyResponse,
  Routines,
} from './resources/routines/routines';
import { Store } from './resources/store/store';
import {
  TaskGetStatusResponse,
  TaskGetTrajectoryResponse,
  TaskListParams,
  TaskListResponse,
  TaskRetrieveResponse,
  TaskRunParams,
  TaskRunResponse,
  TaskRunStreamedParams,
  TaskRunStreamedResponse,
  TaskSendMessageParams,
  TaskSendMessageResponse,
  TaskStatsParams,
  TaskStatsResponse,
  TaskStopResponse,
  Tasks,
} from './resources/tasks/tasks';
import {
  WebhookCreateParams,
  WebhookCreateResponse,
  WebhookListParams,
  WebhookListResponse,
  WebhookRetrieveResponse,
  WebhookRotateSecretResponse,
  WebhookTestDeliveryResponse,
  WebhookUpdateParams,
  WebhookUpdateResponse,
  Webhooks,
} from './resources/webhooks/webhooks';
import { Workflows } from './resources/workflows/workflows';
import { type Fetch } from './internal/builtin-types';
import { HeadersLike, NullableHeaders, buildHeaders } from './internal/headers';
import { FinalRequestOptions, RequestOptions } from './internal/request-options';
import { readEnv } from './internal/utils/env';
import {
  type LogLevel,
  type Logger,
  formatRequestDetails,
  loggerFor,
  parseLogLevel,
} from './internal/utils/log';
import { isEmptyObj } from './internal/utils/values';

export interface ClientOptions {
  /**
   * A bearer API key to authenticate requests.
   */
  apiKey?: string | null | undefined;

  /**
   * Override the default base URL for the API, e.g., "https://api.example.com/v2/"
   *
   * Defaults to process.env['MOBILERUN_BASE_URL'].
   */
  baseURL?: string | null | undefined;

  /**
   * The maximum amount of time (in milliseconds) that the client should wait for a response
   * from the server before timing out a single request.
   *
   * Note that request timeouts are retried by default, so in a worst-case scenario you may wait
   * much longer than this timeout before the promise succeeds or fails.
   *
   * @unit milliseconds
   */
  timeout?: number | undefined;
  /**
   * Additional `RequestInit` options to be passed to `fetch` calls.
   * Properties will be overridden by per-request `fetchOptions`.
   */
  fetchOptions?: MergedRequestInit | undefined;

  /**
   * Specify a custom `fetch` function implementation.
   *
   * If not provided, we expect that `fetch` is defined globally.
   */
  fetch?: Fetch | undefined;

  /**
   * The maximum number of times that the client will retry a request in case of a
   * temporary failure, like a network error or a 5XX error from the server.
   *
   * @default 2
   */
  maxRetries?: number | undefined;

  /**
   * Default headers to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * header to `null` in request options.
   */
  defaultHeaders?: HeadersLike | undefined;

  /**
   * Default query parameters to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * param to `undefined` in request options.
   */
  defaultQuery?: Record<string, string | undefined> | undefined;

  /**
   * Set the log level.
   *
   * Defaults to process.env['MOBILERUN_LOG'] or 'warn' if it isn't set.
   */
  logLevel?: LogLevel | undefined;

  /**
   * Set the logger.
   *
   * Defaults to globalThis.console.
   */
  logger?: Logger | undefined;
}

/**
 * API Client for interfacing with the Mobilerun API.
 */
export class Mobilerun {
  apiKey: string | null;

  baseURL: string;
  maxRetries: number;
  timeout: number;
  logger: Logger;
  logLevel: LogLevel | undefined;
  fetchOptions: MergedRequestInit | undefined;

  private fetch: Fetch;
  #encoder: Opts.RequestEncoder;
  protected idempotencyHeader?: string;
  private _options: ClientOptions;

  /**
   * API Client for interfacing with the Mobilerun API.
   *
   * @param {string | null | undefined} [opts.apiKey=process.env['MOBILERUN_API_KEY'] ?? process.env['MOBILERUN_CLOUD_API_KEY'] ?? null]
   * @param {string} [opts.baseURL=process.env['MOBILERUN_BASE_URL'] ?? https://api.mobilerun.ai/v1] - Override the default base URL for the API.
   * @param {number} [opts.timeout=1 minute] - The maximum amount of time (in milliseconds) the client will wait for a response before timing out.
   * @param {MergedRequestInit} [opts.fetchOptions] - Additional `RequestInit` options to be passed to `fetch` calls.
   * @param {Fetch} [opts.fetch] - Specify a custom `fetch` function implementation.
   * @param {number} [opts.maxRetries=2] - The maximum number of times the client will retry a request.
   * @param {HeadersLike} opts.defaultHeaders - Default headers to include with every request to the API.
   * @param {Record<string, string | undefined>} opts.defaultQuery - Default query parameters to include with every request to the API.
   */
  constructor({
    baseURL = readEnv('MOBILERUN_BASE_URL'),
    apiKey = readEnv('MOBILERUN_API_KEY') ?? readEnv('MOBILERUN_CLOUD_API_KEY') ?? null,
    ...opts
  }: ClientOptions = {}) {
    const options: ClientOptions = {
      apiKey,
      ...opts,
      baseURL: baseURL || `https://api.mobilerun.ai/v1`,
    };

    this.baseURL = options.baseURL!;
    this.timeout = options.timeout ?? Mobilerun.DEFAULT_TIMEOUT; /* 1 minute */
    this.logger = options.logger ?? console;
    const defaultLogLevel = 'warn';
    // Set default logLevel early so that we can log a warning in parseLogLevel.
    this.logLevel = defaultLogLevel;
    this.logLevel =
      parseLogLevel(options.logLevel, 'ClientOptions.logLevel', this) ??
      parseLogLevel(readEnv('MOBILERUN_LOG'), "process.env['MOBILERUN_LOG']", this) ??
      defaultLogLevel;
    this.fetchOptions = options.fetchOptions;
    this.maxRetries = options.maxRetries ?? 2;
    this.fetch = options.fetch ?? Shims.getDefaultFetch();
    this.#encoder = Opts.FallbackEncoder;

    const customHeadersEnv = readEnv('MOBILERUN_CUSTOM_HEADERS');
    if (customHeadersEnv) {
      const parsed: Record<string, string> = {};
      for (const line of customHeadersEnv.split('\n')) {
        const colon = line.indexOf(':');
        if (colon >= 0) {
          parsed[line.substring(0, colon).trim()] = line.substring(colon + 1).trim();
        }
      }
      options.defaultHeaders = { ...parsed, ...options.defaultHeaders };
    }

    this._options = options;
    this.idempotencyHeader = 'Idempotency-Key';

    this.apiKey = apiKey;
  }

  /**
   * Create a new client instance re-using the same options given to the current client with optional overriding.
   */
  withOptions(options: Partial<ClientOptions>): this {
    const client = new (this.constructor as any as new (props: ClientOptions) => typeof this)({
      ...this._options,
      baseURL: this.baseURL,
      maxRetries: this.maxRetries,
      timeout: this.timeout,
      logger: this.logger,
      logLevel: this.logLevel,
      fetch: this.fetch,
      fetchOptions: this.fetchOptions,
      apiKey: this.apiKey,
      ...options,
    });
    return client;
  }

  /**
   * Check whether the base URL is set to its default.
   */
  #baseURLOverridden(): boolean {
    return this.baseURL !== 'https://api.mobilerun.ai/v1';
  }

  protected defaultQuery(): Record<string, string | undefined> | undefined {
    return this._options.defaultQuery;
  }

  protected validateHeaders({ values, nulls }: NullableHeaders) {
    if (this.apiKey && values.get('authorization')) {
      return;
    }
    if (nulls.has('authorization')) {
      return;
    }

    throw new Error(
      'Could not resolve authentication method. Expected the apiKey to be set (option `apiKey` or the MOBILERUN_API_KEY environment variable). Or for the "Authorization" headers to be explicitly omitted',
    );
  }

  protected async authHeaders(opts: FinalRequestOptions): Promise<NullableHeaders | undefined> {
    if (this.apiKey == null) {
      return undefined;
    }
    return buildHeaders([{ Authorization: `Bearer ${this.apiKey}` }]);
  }

  protected stringifyQuery(query: object | Record<string, unknown>): string {
    return stringifyQuery(query);
  }

  private getUserAgent(): string {
    return `${this.constructor.name}/JS ${VERSION}`;
  }

  protected defaultIdempotencyKey(): string {
    return `stainless-node-retry-${uuid4()}`;
  }

  protected makeStatusError(
    status: number,
    error: Object,
    message: string | undefined,
    headers: Headers,
  ): Errors.APIError {
    return Errors.APIError.generate(status, error, message, headers);
  }

  buildURL(
    path: string,
    query: Record<string, unknown> | null | undefined,
    defaultBaseURL?: string | undefined,
  ): string {
    const baseURL = (!this.#baseURLOverridden() && defaultBaseURL) || this.baseURL;
    const url =
      isAbsoluteURL(path) ?
        new URL(path)
      : new URL(baseURL + (baseURL.endsWith('/') && path.startsWith('/') ? path.slice(1) : path));

    const defaultQuery = this.defaultQuery();
    const pathQuery = Object.fromEntries(url.searchParams);
    if (!isEmptyObj(defaultQuery) || !isEmptyObj(pathQuery)) {
      query = { ...pathQuery, ...defaultQuery, ...query };
    }

    if (typeof query === 'object' && query && !Array.isArray(query)) {
      url.search = this.stringifyQuery(query);
    }

    return url.toString();
  }

  /**
   * Used as a callback for mutating the given `FinalRequestOptions` object.
   */
  protected async prepareOptions(options: FinalRequestOptions): Promise<void> {}

  /**
   * Used as a callback for mutating the given `RequestInit` object.
   *
   * This is useful for cases where you want to add certain headers based off of
   * the request properties, e.g. `method` or `url`.
   */
  protected async prepareRequest(
    request: RequestInit,
    { url, options }: { url: string; options: FinalRequestOptions },
  ): Promise<void> {}

  get<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('get', path, opts);
  }

  post<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('post', path, opts);
  }

  patch<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('patch', path, opts);
  }

  put<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('put', path, opts);
  }

  delete<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('delete', path, opts);
  }

  private methodRequest<Rsp>(
    method: HTTPMethod,
    path: string,
    opts?: PromiseOrValue<RequestOptions>,
  ): APIPromise<Rsp> {
    return this.request(
      Promise.resolve(opts).then((opts) => {
        return { method, path, ...opts };
      }),
    );
  }

  request<Rsp>(
    options: PromiseOrValue<FinalRequestOptions>,
    remainingRetries: number | null = null,
  ): APIPromise<Rsp> {
    return new APIPromise(this, this.makeRequest(options, remainingRetries, undefined));
  }

  private async makeRequest(
    optionsInput: PromiseOrValue<FinalRequestOptions>,
    retriesRemaining: number | null,
    retryOfRequestLogID: string | undefined,
  ): Promise<APIResponseProps> {
    const options = await optionsInput;
    const maxRetries = options.maxRetries ?? this.maxRetries;
    if (retriesRemaining == null) {
      retriesRemaining = maxRetries;
    }

    await this.prepareOptions(options);

    const { req, url, timeout } = await this.buildRequest(options, {
      retryCount: maxRetries - retriesRemaining,
    });

    await this.prepareRequest(req, { url, options });

    /** Not an API request ID, just for correlating local log entries. */
    const requestLogID = 'log_' + ((Math.random() * (1 << 24)) | 0).toString(16).padStart(6, '0');
    const retryLogStr = retryOfRequestLogID === undefined ? '' : `, retryOf: ${retryOfRequestLogID}`;
    const startTime = Date.now();

    loggerFor(this).debug(
      `[${requestLogID}] sending request`,
      formatRequestDetails({
        retryOfRequestLogID,
        method: options.method,
        url,
        options,
        headers: req.headers,
      }),
    );

    if (options.signal?.aborted) {
      throw new Errors.APIUserAbortError();
    }

    const controller = new AbortController();
    const response = await this.fetchWithTimeout(url, req, timeout, controller).catch(castToError);
    const headersTime = Date.now();

    if (response instanceof globalThis.Error) {
      const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;
      if (options.signal?.aborted) {
        throw new Errors.APIUserAbortError();
      }
      // detect native connection timeout errors
      // deno throws "TypeError: error sending request for url (https://example/): client error (Connect): tcp connect error: Operation timed out (os error 60): Operation timed out (os error 60)"
      // undici throws "TypeError: fetch failed" with cause "ConnectTimeoutError: Connect Timeout Error (attempted address: example:443, timeout: 1ms)"
      // others do not provide enough information to distinguish timeouts from other connection errors
      const isTimeout =
        isAbortError(response) ||
        /timed? ?out/i.test(String(response) + ('cause' in response ? String(response.cause) : ''));
      if (retriesRemaining) {
        loggerFor(this).info(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - ${retryMessage}`,
        );
        loggerFor(this).debug(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url,
            durationMs: headersTime - startTime,
            message: response.message,
          }),
        );
        return this.retryRequest(options, retriesRemaining, retryOfRequestLogID ?? requestLogID);
      }
      loggerFor(this).info(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - error; no more retries left`,
      );
      loggerFor(this).debug(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (error; no more retries left)`,
        formatRequestDetails({
          retryOfRequestLogID,
          url,
          durationMs: headersTime - startTime,
          message: response.message,
        }),
      );
      if (isTimeout) {
        throw new Errors.APIConnectionTimeoutError();
      }
      throw new Errors.APIConnectionError({ cause: response });
    }

    const responseInfo = `[${requestLogID}${retryLogStr}] ${req.method} ${url} ${response.ok ? 'succeeded' : 'failed'} with status ${response.status} in ${headersTime - startTime}ms`;

    if (!response.ok) {
      const shouldRetry = await this.shouldRetry(response);
      if (retriesRemaining && shouldRetry) {
        const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;

        // We don't need the body of this response.
        await Shims.CancelReadableStream(response.body);
        loggerFor(this).info(`${responseInfo} - ${retryMessage}`);
        loggerFor(this).debug(
          `[${requestLogID}] response error (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url: response.url,
            status: response.status,
            headers: response.headers,
            durationMs: headersTime - startTime,
          }),
        );
        return this.retryRequest(
          options,
          retriesRemaining,
          retryOfRequestLogID ?? requestLogID,
          response.headers,
        );
      }

      const retryMessage = shouldRetry ? `error; no more retries left` : `error; not retryable`;

      loggerFor(this).info(`${responseInfo} - ${retryMessage}`);

      const errText = await response.text().catch((err: any) => castToError(err).message);
      const errJSON = safeJSON(errText) as any;
      const errMessage = errJSON ? undefined : errText;

      loggerFor(this).debug(
        `[${requestLogID}] response error (${retryMessage})`,
        formatRequestDetails({
          retryOfRequestLogID,
          url: response.url,
          status: response.status,
          headers: response.headers,
          message: errMessage,
          durationMs: Date.now() - startTime,
        }),
      );

      const err = this.makeStatusError(response.status, errJSON, errMessage, response.headers);
      throw err;
    }

    loggerFor(this).info(responseInfo);
    loggerFor(this).debug(
      `[${requestLogID}] response start`,
      formatRequestDetails({
        retryOfRequestLogID,
        url: response.url,
        status: response.status,
        headers: response.headers,
        durationMs: headersTime - startTime,
      }),
    );

    return { response, options, controller, requestLogID, retryOfRequestLogID, startTime };
  }

  async fetchWithTimeout(
    url: RequestInfo,
    init: RequestInit | undefined,
    ms: number,
    controller: AbortController,
  ): Promise<Response> {
    const { signal, method, ...options } = init || {};
    const abort = this._makeAbort(controller);
    if (signal) signal.addEventListener('abort', abort, { once: true });

    const timeout = setTimeout(abort, ms);

    const isReadableBody =
      ((globalThis as any).ReadableStream && options.body instanceof (globalThis as any).ReadableStream) ||
      (typeof options.body === 'object' && options.body !== null && Symbol.asyncIterator in options.body);

    const fetchOptions: RequestInit = {
      signal: controller.signal as any,
      ...(isReadableBody ? { duplex: 'half' } : {}),
      method: 'GET',
      ...options,
    };
    if (method) {
      // Custom methods like 'patch' need to be uppercased
      // See https://github.com/nodejs/undici/issues/2294
      fetchOptions.method = method.toUpperCase();
    }

    try {
      // use undefined this binding; fetch errors if bound to something else in browser/cloudflare
      return await this.fetch.call(undefined, url, fetchOptions);
    } finally {
      clearTimeout(timeout);
    }
  }

  private async shouldRetry(response: Response): Promise<boolean> {
    // Note this is not a standard header.
    const shouldRetryHeader = response.headers.get('x-should-retry');

    // If the server explicitly says whether or not to retry, obey.
    if (shouldRetryHeader === 'true') return true;
    if (shouldRetryHeader === 'false') return false;

    // Retry on request timeouts.
    if (response.status === 408) return true;

    // Retry on lock timeouts.
    if (response.status === 409) return true;

    // Retry on rate limits.
    if (response.status === 429) return true;

    // Retry internal errors.
    if (response.status >= 500) return true;

    return false;
  }

  private async retryRequest(
    options: FinalRequestOptions,
    retriesRemaining: number,
    requestLogID: string,
    responseHeaders?: Headers | undefined,
  ): Promise<APIResponseProps> {
    let timeoutMillis: number | undefined;

    // Note the `retry-after-ms` header may not be standard, but is a good idea and we'd like proactive support for it.
    const retryAfterMillisHeader = responseHeaders?.get('retry-after-ms');
    if (retryAfterMillisHeader) {
      const timeoutMs = parseFloat(retryAfterMillisHeader);
      if (!Number.isNaN(timeoutMs)) {
        timeoutMillis = timeoutMs;
      }
    }

    // About the Retry-After header: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After
    const retryAfterHeader = responseHeaders?.get('retry-after');
    if (retryAfterHeader && !timeoutMillis) {
      const timeoutSeconds = parseFloat(retryAfterHeader);
      if (!Number.isNaN(timeoutSeconds)) {
        timeoutMillis = timeoutSeconds * 1000;
      } else {
        timeoutMillis = Date.parse(retryAfterHeader) - Date.now();
      }
    }

    // If the API asks us to wait a certain amount of time, just do what it
    // says, but otherwise calculate a default
    if (timeoutMillis === undefined) {
      const maxRetries = options.maxRetries ?? this.maxRetries;
      timeoutMillis = this.calculateDefaultRetryTimeoutMillis(retriesRemaining, maxRetries);
    }
    await sleep(timeoutMillis);

    return this.makeRequest(options, retriesRemaining - 1, requestLogID);
  }

  private calculateDefaultRetryTimeoutMillis(retriesRemaining: number, maxRetries: number): number {
    const initialRetryDelay = 0.5;
    const maxRetryDelay = 8.0;

    const numRetries = maxRetries - retriesRemaining;

    // Apply exponential backoff, but not more than the max.
    const sleepSeconds = Math.min(initialRetryDelay * Math.pow(2, numRetries), maxRetryDelay);

    // Apply some jitter, take up to at most 25 percent of the retry time.
    const jitter = 1 - Math.random() * 0.25;

    return sleepSeconds * jitter * 1000;
  }

  async buildRequest(
    inputOptions: FinalRequestOptions,
    { retryCount = 0 }: { retryCount?: number } = {},
  ): Promise<{ req: FinalizedRequestInit; url: string; timeout: number }> {
    const options = { ...inputOptions };
    const { method, path, query, defaultBaseURL } = options;

    const url = this.buildURL(path!, query as Record<string, unknown>, defaultBaseURL);
    if ('timeout' in options) validatePositiveInteger('timeout', options.timeout);
    options.timeout = options.timeout ?? this.timeout;
    const { bodyHeaders, body } = this.buildBody({ options });
    const reqHeaders = await this.buildHeaders({ options: inputOptions, method, bodyHeaders, retryCount });

    const req: FinalizedRequestInit = {
      method,
      headers: reqHeaders,
      ...(options.signal && { signal: options.signal }),
      ...((globalThis as any).ReadableStream &&
        body instanceof (globalThis as any).ReadableStream && { duplex: 'half' }),
      ...(body && { body }),
      ...((this.fetchOptions as any) ?? {}),
      ...((options.fetchOptions as any) ?? {}),
    };

    return { req, url, timeout: options.timeout };
  }

  private async buildHeaders({
    options,
    method,
    bodyHeaders,
    retryCount,
  }: {
    options: FinalRequestOptions;
    method: HTTPMethod;
    bodyHeaders: HeadersLike;
    retryCount: number;
  }): Promise<Headers> {
    let idempotencyHeaders: HeadersLike = {};
    if (this.idempotencyHeader && method !== 'get') {
      if (!options.idempotencyKey) options.idempotencyKey = this.defaultIdempotencyKey();
      idempotencyHeaders[this.idempotencyHeader] = options.idempotencyKey;
    }

    const headers = buildHeaders([
      idempotencyHeaders,
      {
        Accept: 'application/json',
        'User-Agent': this.getUserAgent(),
        'X-Stainless-Retry-Count': String(retryCount),
        ...(options.timeout ? { 'X-Stainless-Timeout': String(Math.trunc(options.timeout / 1000)) } : {}),
        ...getPlatformHeaders(),
      },
      await this.authHeaders(options),
      this._options.defaultHeaders,
      bodyHeaders,
      options.headers,
    ]);

    this.validateHeaders(headers);

    return headers.values;
  }

  private _makeAbort(controller: AbortController) {
    // note: we can't just inline this method inside `fetchWithTimeout()` because then the closure
    //       would capture all request options, and cause a memory leak.
    return () => controller.abort();
  }

  private buildBody({ options }: { options: FinalRequestOptions }): {
    bodyHeaders: HeadersLike;
    body: BodyInit | undefined;
  } {
    const { body, headers: rawHeaders } = options;
    if (!body) {
      // A resource method always passes a `body` key when its operation defines a
      // request body, even if the caller omitted an optional body param. Keep the
      // content-type for those, and only elide it for operations with no body at
      // all (e.g. GET/DELETE).
      if (body == null && 'body' in options) {
        return this.#encoder({ body, headers: buildHeaders([rawHeaders]) });
      }
      return { bodyHeaders: undefined, body: undefined };
    }
    const headers = buildHeaders([rawHeaders]);
    if (
      // Pass raw type verbatim
      ArrayBuffer.isView(body) ||
      body instanceof ArrayBuffer ||
      body instanceof DataView ||
      (typeof body === 'string' &&
        // Preserve legacy string encoding behavior for now
        headers.values.has('content-type')) ||
      // `Blob` is superset of `File`
      ((globalThis as any).Blob && body instanceof (globalThis as any).Blob) ||
      // `FormData` -> `multipart/form-data`
      body instanceof FormData ||
      // `URLSearchParams` -> `application/x-www-form-urlencoded`
      body instanceof URLSearchParams ||
      // Send chunked stream (each chunk has own `length`)
      ((globalThis as any).ReadableStream && body instanceof (globalThis as any).ReadableStream)
    ) {
      return { bodyHeaders: undefined, body: body as BodyInit };
    } else if (
      typeof body === 'object' &&
      (Symbol.asyncIterator in body ||
        (Symbol.iterator in body && 'next' in body && typeof body.next === 'function'))
    ) {
      return { bodyHeaders: undefined, body: Shims.ReadableStreamFrom(body as AsyncIterable<Uint8Array>) };
    } else if (
      typeof body === 'object' &&
      headers.values.get('content-type') === 'application/x-www-form-urlencoded'
    ) {
      return {
        bodyHeaders: { 'content-type': 'application/x-www-form-urlencoded' },
        body: this.stringifyQuery(body),
      };
    } else {
      return this.#encoder({ body, headers });
    }
  }

  static Mobilerun = this;
  static DEFAULT_TIMEOUT = 60000; // 1 minute

  static MobilerunError = Errors.MobilerunError;
  static APIError = Errors.APIError;
  static APIConnectionError = Errors.APIConnectionError;
  static APIConnectionTimeoutError = Errors.APIConnectionTimeoutError;
  static APIUserAbortError = Errors.APIUserAbortError;
  static NotFoundError = Errors.NotFoundError;
  static ConflictError = Errors.ConflictError;
  static RateLimitError = Errors.RateLimitError;
  static BadRequestError = Errors.BadRequestError;
  static AuthenticationError = Errors.AuthenticationError;
  static InternalServerError = Errors.InternalServerError;
  static PermissionDeniedError = Errors.PermissionDeniedError;
  static UnprocessableEntityError = Errors.UnprocessableEntityError;

  static toFile = Uploads.toFile;

  ai: API.AI = new API.AI(this);
  apps: API.Apps = new API.Apps(this);
  commerce: API.Commerce = new API.Commerce(this);
  credentials: API.Credentials = new API.Credentials(this);
  devices: API.Devices = new API.Devices(this);
  streamTokens: API.StreamTokens = new API.StreamTokens(this);
  identity: API.Identity = new API.Identity(this);
  models: API.Models = new API.Models(this);
  proxies: API.Proxies = new API.Proxies(this);
  compute: API.Compute = new API.Compute(this);
  connect: API.Connect = new API.Connect(this);
  /**
   * Tasks API
   */
  tasks: API.Tasks = new API.Tasks(this);
  workflows: API.Workflows = new API.Workflows(this);
  webhooks: API.Webhooks = new API.Webhooks(this);
  mailboxes: API.Mailboxes = new API.Mailboxes(this);
  routineFiles: API.RoutineFiles = new API.RoutineFiles(this);
  routines: API.Routines = new API.Routines(this);
  files: API.Files = new API.Files(this);
  marketplace: API.Marketplace = new API.Marketplace(this);
  agents: API.Agents = new API.Agents(this);
  assistant: API.Assistant = new API.Assistant(this);
  messages: API.Messages = new API.Messages(this);
  numbers: API.Numbers = new API.Numbers(this);
  store: API.Store = new API.Store(this);
}

Mobilerun.AI = AI;
Mobilerun.Apps = Apps;
Mobilerun.Commerce = Commerce;
Mobilerun.Credentials = Credentials;
Mobilerun.Devices = Devices;
Mobilerun.StreamTokens = StreamTokens;
Mobilerun.Identity = Identity;
Mobilerun.Models = Models;
Mobilerun.Proxies = Proxies;
Mobilerun.Compute = Compute;
Mobilerun.Connect = Connect;
Mobilerun.Tasks = Tasks;
Mobilerun.Workflows = Workflows;
Mobilerun.Webhooks = Webhooks;
Mobilerun.Mailboxes = Mailboxes;
Mobilerun.RoutineFiles = RoutineFiles;
Mobilerun.Routines = Routines;
Mobilerun.Files = Files;
Mobilerun.Marketplace = Marketplace;
Mobilerun.Agents = Agents;
Mobilerun.Assistant = Assistant;
Mobilerun.Messages = Messages;
Mobilerun.Numbers = Numbers;
Mobilerun.Store = Store;

export declare namespace Mobilerun {
  export type RequestOptions = Opts.RequestOptions;

  export { AI as AI };

  export {
    Apps as Apps,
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

  export {
    Commerce as Commerce,
    type CommerceBalanceResponse as CommerceBalanceResponse,
    type CommerceCatalogResponse as CommerceCatalogResponse,
    type CommerceDevicesResponse as CommerceDevicesResponse,
    type CommerceCatalogParams as CommerceCatalogParams,
  };

  export {
    Credentials as Credentials,
    type CredentialRetrieveResponse as CredentialRetrieveResponse,
    type CredentialListResponse as CredentialListResponse,
    type CredentialRetrieveFieldResponse as CredentialRetrieveFieldResponse,
    type CredentialListParams as CredentialListParams,
    type CredentialRetrieveFieldParams as CredentialRetrieveFieldParams,
  };

  export {
    Devices as Devices,
    type DeviceCreateResponse as DeviceCreateResponse,
    type DeviceRetrieveResponse as DeviceRetrieveResponse,
    type DeviceListResponse as DeviceListResponse,
    type DeviceCountResponse as DeviceCountResponse,
    type DeviceFingerprintResponse as DeviceFingerprintResponse,
    type DeviceRetrieveCapabilitiesResponse as DeviceRetrieveCapabilitiesResponse,
    type DeviceSetNameResponse as DeviceSetNameResponse,
    type DeviceStateHistoryResponse as DeviceStateHistoryResponse,
    type DeviceSummaryResponse as DeviceSummaryResponse,
    type DeviceUpdateIdleTimeoutResponse as DeviceUpdateIdleTimeoutResponse,
    type DeviceWaitReadyResponse as DeviceWaitReadyResponse,
    type DeviceCreateParams as DeviceCreateParams,
    type DeviceListParams as DeviceListParams,
    type DeviceFingerprintParams as DeviceFingerprintParams,
    type DeviceResetParams as DeviceResetParams,
    type DeviceSetNameParams as DeviceSetNameParams,
    type DeviceStateHistoryParams as DeviceStateHistoryParams,
    type DeviceSummaryParams as DeviceSummaryParams,
    type DeviceTerminateParams as DeviceTerminateParams,
    type DeviceUpdateIdleTimeoutParams as DeviceUpdateIdleTimeoutParams,
  };

  export {
    StreamTokens as StreamTokens,
    type StreamTokenCreateResponse as StreamTokenCreateResponse,
    type StreamTokenCreateParams as StreamTokenCreateParams,
  };

  export { Identity as Identity, type IdentityMeResponse as IdentityMeResponse };

  export { Models as Models, type ModelListResponse as ModelListResponse };

  export {
    Proxies as Proxies,
    type ProxyCreateResponse as ProxyCreateResponse,
    type ProxyRetrieveResponse as ProxyRetrieveResponse,
    type ProxyUpdateResponse as ProxyUpdateResponse,
    type ProxyListResponse as ProxyListResponse,
    type ProxyDeleteResponse as ProxyDeleteResponse,
    type ProxyCreateParams as ProxyCreateParams,
    type ProxyUpdateParams as ProxyUpdateParams,
    type ProxyListParams as ProxyListParams,
  };

  export { Compute as Compute };

  export { Connect as Connect };

  export {
    Tasks as Tasks,
    type TaskRetrieveResponse as TaskRetrieveResponse,
    type TaskListResponse as TaskListResponse,
    type TaskGetStatusResponse as TaskGetStatusResponse,
    type TaskGetTrajectoryResponse as TaskGetTrajectoryResponse,
    type TaskRunResponse as TaskRunResponse,
    type TaskRunStreamedResponse as TaskRunStreamedResponse,
    type TaskSendMessageResponse as TaskSendMessageResponse,
    type TaskStatsResponse as TaskStatsResponse,
    type TaskStopResponse as TaskStopResponse,
    type TaskListParams as TaskListParams,
    type TaskRunParams as TaskRunParams,
    type TaskRunStreamedParams as TaskRunStreamedParams,
    type TaskSendMessageParams as TaskSendMessageParams,
    type TaskStatsParams as TaskStatsParams,
  };

  export { Workflows as Workflows };

  export {
    Webhooks as Webhooks,
    type WebhookCreateResponse as WebhookCreateResponse,
    type WebhookRetrieveResponse as WebhookRetrieveResponse,
    type WebhookUpdateResponse as WebhookUpdateResponse,
    type WebhookListResponse as WebhookListResponse,
    type WebhookRotateSecretResponse as WebhookRotateSecretResponse,
    type WebhookTestDeliveryResponse as WebhookTestDeliveryResponse,
    type WebhookCreateParams as WebhookCreateParams,
    type WebhookUpdateParams as WebhookUpdateParams,
    type WebhookListParams as WebhookListParams,
  };

  export {
    Mailboxes as Mailboxes,
    type MailboxCreateResponse as MailboxCreateResponse,
    type MailboxRetrieveResponse as MailboxRetrieveResponse,
    type MailboxUpdateResponse as MailboxUpdateResponse,
    type MailboxListResponse as MailboxListResponse,
    type MailboxDeleteResponse as MailboxDeleteResponse,
    type MailboxCapacityResponse as MailboxCapacityResponse,
    type MailboxDisconnectResponse as MailboxDisconnectResponse,
    type MailboxOtpResponse as MailboxOtpResponse,
    type MailboxRestartResponse as MailboxRestartResponse,
    type MailboxUncancelResponse as MailboxUncancelResponse,
    type MailboxCreateParams as MailboxCreateParams,
    type MailboxUpdateParams as MailboxUpdateParams,
    type MailboxListParams as MailboxListParams,
    type MailboxOtpParams as MailboxOtpParams,
    type MailboxRestartParams as MailboxRestartParams,
  };

  export {
    RoutineFiles as RoutineFiles,
    type RoutineFileListResponse as RoutineFileListResponse,
    type RoutineFileDeleteManyResponse as RoutineFileDeleteManyResponse,
    type RoutineFileListFoldersResponse as RoutineFileListFoldersResponse,
    type RoutineFileListParams as RoutineFileListParams,
    type RoutineFileDeleteManyParams as RoutineFileDeleteManyParams,
    type RoutineFileListFoldersParams as RoutineFileListFoldersParams,
  };

  export {
    Routines as Routines,
    type RoutineCreateResponse as RoutineCreateResponse,
    type RoutineRetrieveResponse as RoutineRetrieveResponse,
    type RoutineUpdateResponse as RoutineUpdateResponse,
    type RoutineListResponse as RoutineListResponse,
    type RoutineDeleteResponse as RoutineDeleteResponse,
    type RoutineActivateResponse as RoutineActivateResponse,
    type RoutineCapacityResponse as RoutineCapacityResponse,
    type RoutineCloneResponse as RoutineCloneResponse,
    type RoutineDryRunResponse as RoutineDryRunResponse,
    type RoutineRunResponse as RoutineRunResponse,
    type RoutineTemplateContextResponse as RoutineTemplateContextResponse,
    type RoutineUnblockResponse as RoutineUnblockResponse,
    type RoutineValidateResponse as RoutineValidateResponse,
    type RoutineVerifyResponse as RoutineVerifyResponse,
    type RoutineCreateParams as RoutineCreateParams,
    type RoutineUpdateParams as RoutineUpdateParams,
    type RoutineListParams as RoutineListParams,
    type RoutineActivateParams as RoutineActivateParams,
    type RoutineCapacityParams as RoutineCapacityParams,
    type RoutineCloneParams as RoutineCloneParams,
    type RoutineDryRunParams as RoutineDryRunParams,
    type RoutineRunParams as RoutineRunParams,
    type RoutineTemplateContextParams as RoutineTemplateContextParams,
    type RoutineValidateParams as RoutineValidateParams,
    type RoutineVerifyParams as RoutineVerifyParams,
  };

  export {
    Files as Files,
    type FileRetrieveResponse as FileRetrieveResponse,
    type FileListResponse as FileListResponse,
    type FileUsageResponse as FileUsageResponse,
    type FileListParams as FileListParams,
  };

  export { Marketplace as Marketplace };

  export {
    Agents as Agents,
    type AgentCreateResponse as AgentCreateResponse,
    type AgentListResponse as AgentListResponse,
    type AgentModelProfilesResponse as AgentModelProfilesResponse,
    type AgentCreateParams as AgentCreateParams,
  };

  export { Assistant as Assistant };

  export {
    Messages as Messages,
    type MessageRetrieveResponse as MessageRetrieveResponse,
    type MessageListResponse as MessageListResponse,
    type MessageListParams as MessageListParams,
  };

  export {
    Numbers as Numbers,
    type NumberCreateResponse as NumberCreateResponse,
    type NumberRetrieveResponse as NumberRetrieveResponse,
    type NumberUpdateResponse as NumberUpdateResponse,
    type NumberListResponse as NumberListResponse,
    type NumberDeleteResponse as NumberDeleteResponse,
    type NumberCapacityResponse as NumberCapacityResponse,
    type NumberCountriesResponse as NumberCountriesResponse,
    type NumberCreateParams as NumberCreateParams,
    type NumberUpdateParams as NumberUpdateParams,
    type NumberListParams as NumberListParams,
    type NumberCapacityParams as NumberCapacityParams,
  };

  export { Store as Store };

  export type DeviceCarrier = API.DeviceCarrier;
  export type DeviceIdentifiers = API.DeviceIdentifiers;
  export type DeviceSpec = API.DeviceSpec;
  export type Location = API.Location;
  export type Meta = API.Meta;
  export type Pagination = API.Pagination;
  export type PaginationMeta = API.PaginationMeta;
  export type PermissionSet = API.PermissionSet;
  export type Socks5ProxyConfig = API.Socks5ProxyConfig;
}
