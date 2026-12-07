import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';
import {
  INITIAL_REPLAY_CONTEXT,
  useReplayContextStore,
} from '@irdashies/context';
import { GantryLiveButton } from './GantryLiveButton';

/** Puts the replay context into the watching state the button needs. */
const WatchingStory = () => {
  useEffect(() => {
    useReplayContextStore
      .getState()
      .setSnapshot({ ...INITIAL_REPLAY_CONTEXT, mode: 'spectating' });
    return () => useReplayContextStore.getState().reset();
  }, []);

  return (
    <div className="flex justify-end bg-slate-900 p-4 text-white">
      <GantryLiveButton />
    </div>
  );
};

const meta: Meta<typeof WatchingStory> = {
  component: WatchingStory,
  title: 'widgets/Gantry/components/GantryLiveButton',
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof WatchingStory>;

export const Watching: Story = {};
