import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';
import {
  INITIAL_REPLAY_CONTEXT,
  useReplayContextStore,
} from '@irdashies/context';
import { GantryChannelDecorator, GantryDecorator } from '@irdashies/storybook';
import { GantryCameraControls } from './GantryCameraControls';

/** Puts the replay context into the watching state the buttons need. */
const WatchingStory = () => {
  useEffect(() => {
    useReplayContextStore
      .getState()
      .setSnapshot({ ...INITIAL_REPLAY_CONTEXT, mode: 'spectating' });
    return () => useReplayContextStore.getState().reset();
  }, []);

  return (
    <div className="flex justify-end bg-slate-900 p-4 text-white">
      <GantryCameraControls />
    </div>
  );
};

const meta: Meta<typeof WatchingStory> = {
  component: WatchingStory,
  title: 'widgets/Gantry/components/GantryCameraControls',
  parameters: { layout: 'fullscreen' },
  decorators: [GantryDecorator(), GantryChannelDecorator()],
};

export default meta;
type Story = StoryObj<typeof WatchingStory>;

export const Watching: Story = {};
