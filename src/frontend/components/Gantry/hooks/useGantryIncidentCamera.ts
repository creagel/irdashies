import { useCallback } from 'react';
import { useDashboard } from '@irdashies/context';
import { DEFAULT_INCIDENT_CAMERA_GROUP } from '@irdashies/types';

/**
 * The saved incident replay camera and a setter that writes it through the
 * same dashboard save path Settings uses.
 */
export const useGantryIncidentCamera = (): [
  string,
  (groupName: string) => void,
] => {
  const { currentDashboard, onDashboardUpdated } = useDashboard();
  const saved = currentDashboard?.widgets.find((w) => w.id === 'gantry')?.config
    ?.incidentCameraGroup;
  const camera =
    typeof saved === 'string' && saved.trim()
      ? saved
      : DEFAULT_INCIDENT_CAMERA_GROUP;

  const setCamera = useCallback(
    (groupName: string) => {
      if (!currentDashboard || !onDashboardUpdated) return;
      onDashboardUpdated({
        ...currentDashboard,
        widgets: currentDashboard.widgets.map((widget) =>
          widget.id === 'gantry'
            ? {
                ...widget,
                config: { ...widget.config, incidentCameraGroup: groupName },
              }
            : widget
        ),
      });
    },
    [currentDashboard, onDashboardUpdated]
  );

  return [camera, setCamera];
};
