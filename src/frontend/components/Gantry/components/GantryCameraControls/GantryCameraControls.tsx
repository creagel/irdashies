import { memo } from 'react';
import {
  trackStateSelectors,
  useReplayContextSnapshot,
  useSessionCameraGroups,
  useTrackStateSelector,
} from '@irdashies/context';
import logger from '@irdashies/utils/logger';
import { cameraGroupOptions } from '../../cameraGroupOptions';
import { useGantryIncidentCamera } from '../../hooks/useGantryIncidentCamera';
import { Tooltip } from '../Tooltip/Tooltip';

const QUICK_CAMERAS = ['Far Chase', 'Blimp', 'Gyro', 'TV3'];

const switchCamera = (groupName: string) => {
  window.raceControlBridge
    ?.switchCamera(groupName)
    .catch((err) => logger.error('[Gantry] Failed to switch camera', err));
};

/**
 * Quick camera buttons and the incident replay camera. The buttons are hidden
 * while driving, because iRacing ignores camera changes then.
 */
export const GantryCameraControls = memo(() => {
  const { mode } = useReplayContextSnapshot();
  const groups = useSessionCameraGroups();
  const activeGroupNum = useTrackStateSelector(
    trackStateSelectors.cameraGroupNum
  );
  const [incidentCamera, setIncidentCamera] = useGantryIncidentCamera();

  return (
    <div className="mr-3 flex items-center gap-3">
      {mode !== 'live' && (
        <div role="group" aria-label="Camera" className="flex gap-1">
          {QUICK_CAMERAS.map((name) => {
            const group = groups?.find(
              (g) => g.GroupName?.trim().toLowerCase() === name.toLowerCase()
            );
            const active = !!group && group.GroupNum === activeGroupNum;
            return (
              <button
                key={name}
                type="button"
                disabled={!group}
                aria-pressed={active}
                onClick={() => switchCamera(name)}
                className={[
                  'rounded px-2 py-1 text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-40',
                  active
                    ? 'bg-amber-500 text-slate-900'
                    : 'bg-slate-800 text-slate-400 enabled:hover:text-slate-200',
                ].join(' ')}
              >
                {name}
              </button>
            );
          })}
        </div>
      )}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-500 uppercase tracking-wider">
          Incident cam
        </span>
        <Tooltip
          content="Camera used when you jump to an incident replay. Same setting as Incident Camera in the Gantry settings."
          placement="bottom"
        >
          <select
            aria-label="Incident camera"
            value={incidentCamera}
            onChange={(e) => setIncidentCamera(e.target.value)}
            className="bg-slate-800 border border-slate-600 rounded text-xs text-slate-300 px-2 py-1"
          >
            {cameraGroupOptions(groups, incidentCamera).map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Tooltip>
      </div>
    </div>
  );
});
GantryCameraControls.displayName = 'GantryCameraControls';
