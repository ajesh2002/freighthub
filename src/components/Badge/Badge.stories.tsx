import type { Meta, StoryObj } from '@storybook/react';
import { Badge, StatusBadge } from './Badge';
import { TONES, ToneName } from '../../tokens/statusTones';

const meta = {
  title: 'Primitives/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'Under negotiation', tone: 'warn', size: 'md' },
  argTypes: { tone: { control: 'select', options: Object.keys(TONES) }, size: { control: 'inline-radio', options: ['sm', 'md', 'dot'] } },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AllTones: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {(Object.keys(TONES) as ToneName[]).map((t) => <Badge key={t} tone={t}>{t}</Badge>)}
    </div>
  ),
};
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Badge size="sm" tone="info">New</Badge>
      <Badge size="md" tone="good">Confirmed</Badge>
      <Badge size="dot" tone="warn">8 on hold</Badge>
    </div>
  ),
};
export const StatusMapping: Story = {
  name: 'StatusBadge (status → tone)',
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {['Awaiting rates', 'Rates received', 'Carrier capacity confirmed', 'Under negotiation', 'Confirmed', 'Rejected', 'Cancelled', 'Planned', 'Update request', 'Unknown status'].map((s) => (
        <StatusBadge key={s} status={s} />
      ))}
    </div>
  ),
};
