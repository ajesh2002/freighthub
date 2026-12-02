import type { Meta, StoryObj } from '@storybook/react';
import { PageHeader, StickyHeader } from './PageHeader';
import { StatusBadge } from '../Badge';
import { Button } from '../Button';
import { MenuButton } from '../Menu';
import { SummaryPills } from '../SummaryPills';

const meta = { title: 'Navigation/PageHeader', component: PageHeader, tags: ['autodocs'], args: { title: 'BK-76889', subtitle: 'Capacity requested by sales · Lumen Home Goods · Air', onBack: () => {} } } satisfies Meta<typeof PageHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Detail: Story = {
  args: { status: <StatusBadge status="Awaiting carrier capacity" />, actions: <><Button variant="secondary">Share</Button><MenuButton items={[{ label: 'Contact customer', icon: 'phone', onSelect: () => {} }]} /></> },
};
export const WithSummary: Story = {
  args: { title: 'Carrier rates · BK-76889', subtitle: undefined, actions: <Button leadingIcon="file-pen-line">Request custom quote</Button>, children: <SummaryPills items={[{ icon: 'building-2', label: 'Lumen Home Goods' }, { icon: 'route', label: 'SZX → FRA' }, { icon: 'plane', label: 'Air' }]} onEdit={() => {}} /> },
};
export const StickyBand: Story = {
  name: 'StickyHeader (scrolled / not scrolled)',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <StickyHeader scrolled={false}><PageHeader title="Create booking" status={<StatusBadge status="Draft" />} onBack={() => {}} actions={<Button trailingIcon="arrow-right">Continue booking</Button>} /></StickyHeader>
      <StickyHeader scrolled><PageHeader title="Create booking" status={<StatusBadge status="Draft" />} onBack={() => {}} actions={<Button trailingIcon="arrow-right">Continue booking</Button>} /></StickyHeader>
    </div>
  ),
};
