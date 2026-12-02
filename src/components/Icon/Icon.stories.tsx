import type { Meta, StoryObj } from '@storybook/react';
import { Icon } from './Icon';

const meta = {
  title: 'Foundations/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: { name: 'plane', size: 20 },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Labelled: Story = { args: { name: 'circle-check', label: 'Confirmed', size: 24 } };
export const FreightSet: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, fontSize: 22, color: 'var(--fh-text)' }}>
      {['plane', 'ship', 'truck', 'layers', 'file-signature', 'handshake', 'bell-ring', 'package'].map((n) => (
        <Icon key={n} name={n} label={n} />
      ))}
    </div>
  ),
};
