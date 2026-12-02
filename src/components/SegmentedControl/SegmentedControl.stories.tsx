import type { Meta, StoryObj } from '@storybook/react';
import { SegmentedControl } from './SegmentedControl';

const meta = {
  title: 'Primitives/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  args: { 'aria-label': 'Mode', options: [{ value: 'Air', label: 'Air', icon: 'plane' }, { value: 'Ocean', label: 'Ocean', icon: 'ship' }], defaultValue: 'Air' },
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const AirOcean: Story = {};
export const ConsolType: Story = {
  args: {
    'aria-label': 'Consol type',
    options: ['Consolidation', 'Back-to-Back', 'Direct', 'Co-Load'].map((v) => ({ value: v, label: v })),
    defaultValue: 'Consolidation',
  },
};
export const ListSegments: Story = {
  args: {
    'aria-label': 'Segment', size: 'sm',
    options: [{ value: 'all', label: 'All', count: 84 }, { value: 'needs', label: 'Needs action', count: 12 }, { value: 'mine', label: 'Mine', count: 31 }],
    defaultValue: 'all',
  },
};
