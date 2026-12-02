import type { Meta, StoryObj } from '@storybook/react';
import { ConsolidationCard } from './ConsolidationCard';

const base = {
  awb: '176-75387950', reference: 'HKGFRA-0472-EC', types: ['Back-to-Back', 'Economy'], from: { code: 'HKG', city: 'Hong Kong' }, to: { code: 'FRA', city: 'Frankfurt' },
  carrier: { name: 'Emirates SkyCargo', flight: 'EK 435' }, etd: '04 Nov · 08:35', cutoff: '04 Nov 12:00', status: 'Carrier booking pending',
  capacity: { value: '6,000 kg · 35.9 cbm', allocated: true }, shipments: { title: '14 shipments', detail: '6,751 kg · 40.4 cbm · 196 pkgs' },
  weight: { pct: 97, text: '5,820 kg' }, volume: { pct: 89, text: '32 cbm' }, owner: 'Alicia Wong',
  actions: [{ label: 'Open', icon: 'external-link', onSelect: () => {} }, { label: 'Cancel consolidation', icon: 'ban', tone: 'danger' as const, onSelect: () => {} }],
};
const meta = { title: 'Patterns/ConsolidationCard', component: ConsolidationCard, tags: ['autodocs'], parameters: { layout: 'padded' }, args: base } satisfies Meta<typeof ConsolidationCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Allocated: Story = { args: { onOpen: () => console.log('open') } };
export const NotYetAllocated: Story = { args: { status: 'Under negotiation', capacity: { value: '4,000 kg · 24 cbm', allocated: false }, shipments: { title: 'No shipments yet', detail: 'Created once space is confirmed' }, weight: { pct: 0, text: '0 kg' }, volume: { pct: 0, text: '0 cbm' }, carrier: { name: 'Multiple carriers', flight: '3 flights' } } };
