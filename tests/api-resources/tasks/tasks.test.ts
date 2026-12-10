// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Mobilerun from '@mobilerun/sdk';

const client = new Mobilerun({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource tasks', () => {
  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.tasks.retrieve('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.tasks.list();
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
      client.tasks.list(
        {
          createdBy: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          deviceId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          mine: true,
          orderBy: 'id',
          orderByDirection: 'asc',
          page: 1,
          pageSize: 1,
          query: 'query',
          source: 'api',
          status: 'prepared',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Mobilerun.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('attach', async () => {
    const responsePromise = client.tasks.attach('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('getStatus', async () => {
    const responsePromise = client.tasks.getStatus('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('getTrajectory', async () => {
    const responsePromise = client.tasks.getTrajectory('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('run: only required params', async () => {
    const responsePromise = client.tasks.run({ deviceId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', task: 'x' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('run: required and optional params', async () => {
    const response = await client.tasks.run({
      deviceId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      task: 'x',
      accessibility: true,
      apps: ['string'],
      continueOnFailure: true,
      credentials: [{ credentialNames: ['string'], packageName: 'packageName' }],
      displayId: 0,
      executionTimeout: 1,
      files: ['string'],
      humanize: true,
      internal: true,
      llmModel: 'llmModel',
      maxSteps: 0,
      outputSchema: { foo: 'bar' },
      reasoning: true,
      recordingEnabled: true,
      subagentModel: 'subagentModel',
      systemPrompt: 'systemPrompt',
      temperature: 0,
      vision: true,
      vpnCountry: 'US',
    });
  });

  // Mock server tests are disabled
  test.skip('runStreamed: only required params', async () => {
    const responsePromise = client.tasks.runStreamed({
      deviceId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      task: 'x',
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
  test.skip('runStreamed: required and optional params', async () => {
    const response = await client.tasks.runStreamed({
      deviceId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      task: 'x',
      accessibility: true,
      apps: ['string'],
      continueOnFailure: true,
      credentials: [{ credentialNames: ['string'], packageName: 'packageName' }],
      displayId: 0,
      executionTimeout: 1,
      files: ['string'],
      humanize: true,
      internal: true,
      llmModel: 'llmModel',
      maxSteps: 0,
      outputSchema: { foo: 'bar' },
      reasoning: true,
      recordingEnabled: true,
      subagentModel: 'subagentModel',
      systemPrompt: 'systemPrompt',
      temperature: 0,
      vision: true,
      vpnCountry: 'US',
    });
  });

  // Mock server tests are disabled
  test.skip('sendMessage: only required params', async () => {
    const responsePromise = client.tasks.sendMessage('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      message: 'x',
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
  test.skip('sendMessage: required and optional params', async () => {
    const response = await client.tasks.sendMessage('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', { message: 'x' });
  });

  // Mock server tests are disabled
  test.skip('stats: only required params', async () => {
    const responsePromise = client.tasks.stats({
      from: '2019-12-27T18:11:19.117Z',
      to: '2019-12-27T18:11:19.117Z',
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
  test.skip('stats: required and optional params', async () => {
    const response = await client.tasks.stats({
      from: '2019-12-27T18:11:19.117Z',
      to: '2019-12-27T18:11:19.117Z',
      bucket: 'hour',
      source: 'api',
    });
  });

  // Mock server tests are disabled
  test.skip('stop', async () => {
    const responsePromise = client.tasks.stop('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});
