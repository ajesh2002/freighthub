import type { Meta, StoryObj } from '@storybook/react';
import { ActivityTimeline } from './ActivityTimeline';

const meta = { title: 'Surfaces/ActivityTimeline', component: ActivityTimeline, tags: ['autodocs'], args: { entries: [
  { title: 'Booking confirmed', detail: 'Alicia Wong · confirmation sent to Rhein-Main Distribution', time: 'just now' },
  { title: 'Carrier capacity confirmed', detail: 'Alicia Wong · Lufthansa Cargo · reference 020-96717991', time: '2h ago' },
  { title: 'Consolidation created', detail: 'HKGFRA-0481-ST · AWB 160-48213390', time: 'Yesterday' },
] } } satisfies Meta<typeof ActivityTimeline>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
