// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Mobilerun from '@mobilerun/sdk';

const client = new Mobilerun({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource routines', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.routines.create({ name: 'x' });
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
    const response = await client.routines.create({
      name: 'x',
      actions: [
        {
          actionId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          position: 0,
          children: [
            {
              actionId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              position: 0,
              continueOnError: true,
              key: 'key',
              nameOverride: 'x',
              overrides: { params: { foo: 'bar' } },
              recordingEnabled: true,
            },
          ],
          continueOnError: true,
          key: 'key',
          nameOverride: 'x',
          overrides: { params: { foo: 'bar' } },
          recordingEnabled: true,
        },
      ],
      cooldownScope: 'flow',
      cooldownSeconds: 0,
      delivery: {
        destination: 'mobilerun',
        folder: 'x',
        recording: { filename: 'x' },
        screenshots: {},
      },
      description: 'description',
      deviceIds: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
      enabled: true,
      healthMonitoringEnabled: true,
      notifyOnFailure: true,
      notifyOnSuccess: true,
      notifyWebhookId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      ownerWake: 'final',
      recordingEnabled: true,
      recordingPolicy: { mode: 'off' },
      saveSandboxLogs: true,
      selfHealingEnabled: true,
      selfHealingMaxAttempts: 1,
      trigger: {
        activation: 'event',
        name: 'x',
        conditions: { all: [{}], any: [{}] },
        customPayloadSchema: { foo: 'bar' },
        description: 'description',
        eventType: 'eventType',
        payload: { foo: 'bar' },
        scheduleRule: {
          type: 'once',
          dateTime: 'dateTime',
          expression: 'expression',
          jitter: { afterMinutes: 0, beforeMinutes: 0 },
          rrule: 'rrule',
        },
        timezone: 'timezone',
      },
      triggerId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.routines.retrieve('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update', async () => {
    const responsePromise = client.routines.update('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.routines.update(
        '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        {
          actions: [
            {
              actionId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              position: 0,
              children: [
                {
                  actionId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
                  position: 0,
                  continueOnError: true,
                  key: 'key',
                  nameOverride: 'x',
                  overrides: { params: { foo: 'bar' } },
                  recordingEnabled: true,
                },
              ],
              continueOnError: true,
              key: 'key',
              nameOverride: 'x',
              overrides: { params: { foo: 'bar' } },
              recordingEnabled: true,
            },
          ],
          cooldownScope: 'flow',
          cooldownSeconds: 0,
          delivery: {
            destination: 'mobilerun',
            folder: 'x',
            recording: { filename: 'x' },
            screenshots: {},
          },
          description: 'description',
          deviceIds: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          enabled: true,
          healthMonitoringEnabled: true,
          lifecycleStatus: 'enabled',
          name: 'x',
          notifyOnFailure: true,
          notifyOnSuccess: true,
          notifyWebhookId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          ownerWake: 'final',
          recordingEnabled: true,
          recordingPolicy: { mode: 'off' },
          saveSandboxLogs: true,
          selfHealingEnabled: true,
          selfHealingMaxAttempts: 1,
          trigger: {
            activation: 'event',
            conditions: { all: [{}], any: [{}] },
            customPayloadSchema: { foo: 'bar' },
            description: 'description',
            eventType: 'eventType',
            name: 'x',
            payload: { foo: 'bar' },
            scheduleRule: {
              type: 'once',
              dateTime: 'dateTime',
              expression: 'expression',
              jitter: { afterMinutes: 0, beforeMinutes: 0 },
              rrule: 'rrule',
            },
            timezone: 'timezone',
          },
          triggerId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Mobilerun.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.routines.list();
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
      client.routines.list(
        {
          agentId: ['unassigned'],
          createdBy: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          enabled: 'true',
          mine: 'true',
          orderBy: 'name',
          orderByDirection: 'asc',
          page: 1,
          pageSize: 1,
          search: 'x',
          status: ['healthy'],
          triggerId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Mobilerun.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('delete', async () => {
    const responsePromise = client.routines.delete('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('activate: only required params', async () => {
    const responsePromise = client.routines.activate('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      verificationExecutionId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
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
  test.skip('activate: required and optional params', async () => {
    const response = await client.routines.activate('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      verificationExecutionId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
    });
  });

  // Mock server tests are disabled
  test.skip('capacity', async () => {
    const responsePromise = client.routines.capacity();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('capacity: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.routines.capacity({ agentId: 'unassigned' }, { path: '/_stainless_unknown_path' }),
    ).rejects.toThrow(Mobilerun.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('clone', async () => {
    const responsePromise = client.routines.clone('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('clone: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.routines.clone(
        '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        { deviceIds: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'], name: 'x' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Mobilerun.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('dryRun', async () => {
    const responsePromise = client.routines.dryRun('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('dryRun: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.routines.dryRun(
        '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        { payload: { foo: 'bar' } },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Mobilerun.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('run', async () => {
    const responsePromise = client.routines.run('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('run: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.routines.run(
        '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        {
          captureScreenshots: true,
          payload: { foo: 'bar' },
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Mobilerun.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('templateContext', async () => {
    const responsePromise = client.routines.templateContext();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('templateContext: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.routines.templateContext({ templateResolutionVersion: 2 }, { path: '/_stainless_unknown_path' }),
    ).rejects.toThrow(Mobilerun.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('unblock', async () => {
    const responsePromise = client.routines.unblock('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('validate: only required params', async () => {
    const responsePromise = client.routines.validate({
      actions: [{ actionId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', position: 0 }],
      name: 'x',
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
  test.skip('validate: required and optional params', async () => {
    const response = await client.routines.validate({
      actions: [
        {
          actionId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          position: 0,
          children: [
            {
              actionId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              position: 0,
              continueOnError: true,
              key: 'key',
              nameOverride: 'x',
              overrides: { params: { foo: 'bar' } },
              recordingEnabled: true,
            },
          ],
          continueOnError: true,
          key: 'key',
          nameOverride: 'x',
          overrides: { params: { foo: 'bar' } },
          recordingEnabled: true,
        },
      ],
      name: 'x',
      cooldownScope: 'flow',
      cooldownSeconds: 0,
      delivery: {
        destination: 'mobilerun',
        folder: 'x',
        recording: { filename: 'x' },
        screenshots: {},
      },
      description: 'description',
      deviceIds: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
      enabled: true,
      healthMonitoringEnabled: true,
      notifyOnFailure: true,
      notifyOnSuccess: true,
      notifyWebhookId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      ownerWake: 'final',
      recordingEnabled: true,
      recordingPolicy: { mode: 'off' },
      saveSandboxLogs: true,
      selfHealingEnabled: true,
      selfHealingMaxAttempts: 1,
      triggerId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
    });
  });

  // Mock server tests are disabled
  test.skip('verify: only required params', async () => {
    const responsePromise = client.routines.verify('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      invocationId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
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
  test.skip('verify: required and optional params', async () => {
    const response = await client.routines.verify('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      invocationId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      deviceId: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      payload: { foo: 'bar' },
    });
  });
});
