import { memo } from 'react';
import { useReplayContextSnapshot } from '@irdashies/context';
import logger from '@irdashies/utils/logger';
import { Tooltip } from '../Tooltip/Tooltip';

const goLive = () => {
  window.raceControlBridge
    ?.goLive()
    .catch((err) => logger.error('[Gantry] Failed to go live', err));
};

/**
 * Returns the replay to the live edge. Shown only while watching a live
 * session: a loaded replay file has no live edge to return to.
 */
export const GantryLiveButton = memo(() => {
  const { mode } = useReplayContextSnapshot();
  if (mode !== 'spectating') return null;

  return (
    <Tooltip
      content="Jump back to the live action and play at normal speed. The camera stays on the same car."
      placement="bottom"
    >
      <button
        type="button"
        onClick={goLive}
        className="mr-3 flex items-center gap-1.5 rounded border border-slate-600 bg-slate-800 px-2 py-1 text-xs font-bold tracking-wider text-slate-200 hover:bg-slate-700"
      >
        <span
          aria-hidden="true"
          className="size-2 rounded-full bg-red-500 animate-pulse motion-reduce:animate-none"
        />
        LIVE
      </button>
    </Tooltip>
  );
});
GantryLiveButton.displayName = 'GantryLiveButton';
