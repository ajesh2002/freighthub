import type { Meta, StoryObj } from '@storybook/react';
import { InfoPill } from './InfoPill';

const meta = { title: 'Primitives/InfoPill', component: InfoPill, tags: ['autodocs'], args: { children: 'SZX → FRA', icon: 'route' } } satisfies Meta<typeof InfoPill>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Row: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      <InfoPill icon="building-2">Lumen Home Goods</InfoPill>
      <InfoPill icon="route">SZX → FRA</InfoPill>
      <InfoPill icon="plane">Air</InfoPill>
      <InfoPill icon="box">1,419 kg · 7 cbm</InfoPill>
      <InfoPill icon="calendar">Ready 05 Nov</InfoPill>
      <InfoPill icon="file-text">FOB</InfoPill>
    </div>
  ),
};
