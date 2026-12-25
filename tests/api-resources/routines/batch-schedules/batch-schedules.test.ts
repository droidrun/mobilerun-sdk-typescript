// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Mobilerun from '@mobilerun/sdk';

const client = new Mobilerun({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource batchSchedules', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.routines.batchSchedules.create('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      batchTemplate: { items: [{}] },
      name: 'x',
      rules: [{ dateTime: '2019-12-27T18:11:19.117Z', type: 'once' }],
      timeZone: 'timeZone',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: required and optional params', async () => {
    const response = await client.routines.batchSchedules.create('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      batchTemplate: {
        items: [{ payload: { foo: 'bar' } }],
        activeDeadlineSeconds: 60,
        backoffLimitPerItem: 0,
        deviceIds: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
        maxFailedItems: 0,
        parallelism: 1,
      },
      name: 'x',
      rules: [{ dateTime: '2019-12-27T18:11:19.117Z', type: 'once' }],
      timeZone: 'timeZone',
      startingDeadlineSeconds: 60,
      suspend: true,
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve: only required params', async () => {
    const responsePromise = client.routines.batchSchedules.retrieve('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      flowId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieve: required and optional params', async () => {
    const response = await client.routines.batchSchedules.retrieve('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      flowId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
    });
  });

  // Mock server tests are disabled
  test.skip('update: only required params', async () => {
    const responsePromise = client.routines.batchSchedules.update('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      flowId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update: required and optional params', async () => {
    const response = await client.routines.batchSchedules.update('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      flowId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      batchTemplate: {
        items: [{ payload: { foo: 'bar' } }],
        activeDeadlineSeconds: 60,
        backoffLimitPerItem: 0,
        deviceIds: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
        maxFailedItems: 0,
        parallelism: 1,
      },
      name: 'x',
      rules: [{ dateTime: '2019-12-27T18:11:19.117Z', type: 'once' }],
      startingDeadlineSeconds: 60,
      suspend: true,
      timeZone: 'timeZone',
    });
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.routines.batchSchedules.list('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.routines.batchSchedules.list(
        '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        { page: 1, pageSize: 1 },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Mobilerun.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('delete: only required params', async () => {
    const responsePromise = client.routines.batchSchedules.delete('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      flowId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('delete: required and optional params', async () => {
    const response = await client.routines.batchSchedules.delete('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      flowId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
    });
  });
});
