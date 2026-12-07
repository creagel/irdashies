import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { RaceControlBridge, ReplayMode } from '@irdashies/types';
import {
  INITIAL_REPLAY_CONTEXT,
  useReplayContextStore,
} from '@irdashies/context';
import { GantryLiveButton } from './GantryLiveButton';

const setMode = (mode: ReplayMode) =>
  act(() =>
    useReplayContextStore
      .getState()
      .setSnapshot({ ...INITIAL_REPLAY_CONTEXT, mode })
  );

const queryButton = () => screen.queryByRole('button', { name: 'LIVE' });

describe('GantryLiveButton', () => {
  const goLive = vi.fn(() => Promise.resolve());

  beforeEach(() => {
    goLive.mockClear();
    useReplayContextStore.getState().reset();
    window.raceControlBridge = { goLive } as unknown as RaceControlBridge;
  });

  afterEach(() => {
    delete (window as { raceControlBridge?: RaceControlBridge })
      .raceControlBridge;
  });

  it('shows only while watching, not live or in a replay file', () => {
    render(<GantryLiveButton />);
    expect(queryButton()).toBeNull();

    setMode('spectating');
    expect(queryButton()).toBeTruthy();

    setMode('replayFile');
    expect(queryButton()).toBeNull();
  });

  it('asks the sim to go live when clicked', () => {
    render(<GantryLiveButton />);
    setMode('spectating');

    fireEvent.click(screen.getByRole('button', { name: 'LIVE' }));

    expect(goLive).toHaveBeenCalledOnce();
  });
});
