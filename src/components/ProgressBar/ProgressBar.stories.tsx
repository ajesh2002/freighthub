import type { Meta, StoryObj } from '@storybook/react';
import { ProgressBar } from './ProgressBar';

const meta = { title: 'Feedback/ProgressBar', component: ProgressBar, tags: ['autodocs'], args: { value: 82, label: 'Weight utilised', detail: '5,820 kg' }, argTypes: { value: { control: { type: 'range', min: 0, max: 100 } } } } satisfies Meta<typeof ProgressBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Thresholds: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 14, maxWidth: 280 }}>
      <ProgressBar value={97} label="Weight utilised" detail="5,820 kg" />
      <ProgressBar value={72} label="Volume utilised" detail="26 cbm" />
      <ProgressBar value={31} label="Volume utilised" detail="11 cbm" />
    </div>
  ),
};
export const BarOnly: Story = { args: { label: undefined, detail: undefined, showValue: false } };
