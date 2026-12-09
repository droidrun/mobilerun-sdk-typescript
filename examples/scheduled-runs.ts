// Schedule then cancel without dispatching a device run. Pass an existing test routine ID.
import { APIError, MobilerunSDK } from '@mobilerun/sdk';

export async function scheduledRuns(sdk: MobilerunSDK, flowId: string) {
  const scheduledRuns = sdk.api.routines.scheduledRuns;
  const { data: schedule } = await scheduledRuns.create(flowId, {
    runAt: new Date(Date.now() + 600_000).toISOString(),
    payload: {},
  });
  let failed = false;
  try {
    const { items } = await scheduledRuns.list(flowId);
    if (!items.some((item) => item.id === schedule.id)) throw new Error('Schedule missing from list');
  } catch (error) {
    failed = true;
    throw error;
  } finally {
    try {
      const cancelled = await scheduledRuns.cancel(schedule.id, { flowId });
      if (cancelled.data.status !== 'cancelled') throw new Error('Schedule was not cancelled');
    } catch (error) {
      if (!failed) throw error;
      console.error('Schedule cleanup failed for', schedule.id);
    }
  }
  const { items } = await scheduledRuns.list(flowId, { status: 'all' });
  const item = items.find((entry) => entry.id === schedule.id && entry.status === 'cancelled');
  if (item) return item;
  throw new Error('Cancelled schedule missing from list');
}

if (require.main === module) {
  const flowId = process.argv[2];
  if (!flowId) throw new Error('Pass an existing test routine ID');
  scheduledRuns(new MobilerunSDK(), flowId).catch((error: unknown) => {
    console.error(
      error instanceof Error ? error.message : 'Example failed',
      error instanceof APIError ? error.status : undefined,
    );
    process.exitCode = 1;
  });
}
