import type { Meta, StoryObj } from '@storybook/react';
import { SummaryPills } from './SummaryPills';

const meta = {
  title: 'Navigation/SummaryPills',
  component: SummaryPills,
  tags: ['autodocs'],
  args: {
    items: [{ icon: 'building-2', label: 'Lumen Home Goods' }, { icon: 'route', label: 'SZX → FRA' }, { icon: 'plane', label: 'Air' }, { icon: 'box', label: '1,419 kg · 7 cbm' }, { icon: 'calendar', label: 'Ready 05 Nov' }, { icon: 'file-text', label: 'FOB' }],
    onEdit: () => {},
  },
} satisfies Meta<typeof SummaryPills>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithEdit: Story = {};
export const ReadOnly: Story = { args: { onEdit: undefined } };
