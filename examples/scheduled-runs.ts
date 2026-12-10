// Schedule then cancel without dispatching a device run. Pass an existing test routine ID.
import { APIError, MobilerunSDK } from '@mobilerun/sdk';
import type { ScheduledRunListResponse } from '@mobilerun/sdk/resources/routines/scheduled-runs';

// The raw list is one page per call; walk every page until the API reports no next page.
async function findSchedule(
  scheduledRuns: MobilerunSDK['api']['routines']['scheduledRuns'],
  flowId: string,
  match: (item: ScheduledRunListResponse['items'][number]) => boolean,
  status?: 'all',
) {
  for (let page = 1; ; page++) {
    const { items, pagination } = await scheduledRuns.list(flowId, status ? { page, status } : { page });
    const found = items.find(match);
    if (found || !pagination.hasNext) return found;
  }
}

export async function scheduledRuns(sdk: MobilerunSDK, flowId: string) {
  const scheduledRuns = sdk.api.routines.scheduledRuns;
  const { data: schedule } = await scheduledRuns.create(flowId, {
    runAt: new Date(Date.now() + 600_000).toISOString(),
    payload: {},
  });
  let failed = false;
  try {
    if (!(await findSchedule(scheduledRuns, flowId, (item) => item.id === schedule.id))) {
      throw new Error('Schedule missing from list');
    }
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
  const item = await findSchedule(
    scheduledRuns,
    flowId,
    (entry) => entry.id === schedule.id && entry.status === 'cancelled',
    'all',
  );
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
