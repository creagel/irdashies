import { DEFAULT_INCIDENT_CAMERA_GROUP } from '@irdashies/types';
import type { CameraGroup } from '@irdashies/types';

/**
 * Camera groups come from the live session, so the list is empty until a
 * session loads. The saved value is always offered so the current choice is
 * never silently dropped from the dropdown.
 */
export const cameraGroupOptions = (
  groups: CameraGroup[] | undefined,
  selected: string
) => {
  const names = (groups ?? [])
    .map((group) => group?.GroupName?.trim())
    .filter((name): name is string => !!name);
  const unique = [
    ...new Set([DEFAULT_INCIDENT_CAMERA_GROUP, selected, ...names]),
  ]
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b));
  return unique.map((name) => ({ label: name, value: name }));
};
