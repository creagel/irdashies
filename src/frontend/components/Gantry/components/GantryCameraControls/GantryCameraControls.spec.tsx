import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { RaceControlBridge, ReplayMode, Session } from '@irdashies/types';
import {
  INITIAL_REPLAY_CONTEXT,
  useReplayContextStore,
  useSessionStore,
} from '@irdashies/context';
import { GantryCameraControls } from './GantryCameraControls';

const onDashboardUpdated = vi.fn();

vi.mock('@irdashies/context', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@irdashies/context')>()),
  useDashboard: () => ({
    currentDashboard: { widgets: [{ id: 'gantry', config: {} }] },
    onDashboardUpdated,
  }),
  useTrackStateSelector: () => 11,
}));

const setMode = (mode: ReplayMode) =>
  act(() =>
    useReplayContextStore
      .getState()
      .setSnapshot({ ...INITIAL_REPLAY_CONTEXT, mode })
  );

describe('GantryCameraControls', () => {
  const switchCamera = vi.fn(() => Promise.resolve());

  beforeEach(() => {
    vi.clearAllMocks();
    useReplayContextStore.getState().reset();
    useSessionStore.getState().setSession({
      CameraInfo: {
        Groups: [
          { GroupNum: 11, GroupName: 'Blimp', Cameras: [] },
          { GroupNum: 20, GroupName: 'TV3', Cameras: [] },
        ],
      },
    } as unknown as Session);
    window.raceControlBridge = {
      switchCamera,
    } as unknown as RaceControlBridge;
  });

  afterEach(() => {
    useSessionStore.getState().resetSession();
    delete (window as { raceControlBridge?: RaceControlBridge })
      .raceControlBridge;
  });

  it('hides the camera buttons while driving', () => {
    render(<GantryCameraControls />);
    expect(screen.queryByRole('group', { name: 'Camera' })).toBeNull();

    setMode('replayFile');
    expect(screen.getByRole('group', { name: 'Camera' })).toBeTruthy();
  });

  it('switches camera, marks the active one and disables missing ones', () => {
    render(<GantryCameraControls />);
    setMode('spectating');

    fireEvent.click(screen.getByRole('button', { name: 'TV3' }));

    expect(switchCamera).toHaveBeenCalledWith('TV3');
    expect(screen.getByRole('button', { name: 'Blimp' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(screen.getByRole('button', { name: 'Gyro' })).toBeDisabled();
  });

  it('saves the chosen incident camera', () => {
    render(<GantryCameraControls />);

    fireEvent.change(
      screen.getByRole('combobox', { name: 'Incident camera' }),
      { target: { value: 'TV3' } }
    );

    expect(onDashboardUpdated).toHaveBeenCalledWith({
      widgets: [{ id: 'gantry', config: { incidentCameraGroup: 'TV3' } }],
    });
  });
});
