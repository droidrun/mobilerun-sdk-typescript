// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Mobilerun from '@mobilerun/sdk';

const client = new Mobilerun({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource occurrences', () => {
  // Mock server tests are disabled
  test.skip('update: only required params', async () => {
    const responsePromise = client.routines.batchSchedules.occurrences.update(
      '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      {
        flowId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        scheduleId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        status: 'planned',
      },
    );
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
    const response = await client.routines.batchSchedules.occurrences.update(
      '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      {
        flowId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        scheduleId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        status: 'planned',
      },
    );
  });

  // Mock server tests are disabled
  test.skip('list: only required params', async () => {
    const responsePromise = client.routines.batchSchedules.occurrences.list(
      '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      { flowId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
    );
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: required and optional params', async () => {
    const response = await client.routines.batchSchedules.occurrences.list(
      '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      {
        flowId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        page: 1,
        pageSize: 1,
        status: 'upcoming',
      },
    );
  });
});
