import type { Meta, StoryObj } from '@storybook/react';
import { KeyValueGrid } from './KeyValueGrid';
import { Card } from '../Card';

const items = [
  { label: 'Customer', value: 'Tai Ping Interiors' }, { label: 'Mode', value: 'Air' }, { label: 'Route', value: 'HKG → ORD' }, { label: 'Cargo ready', value: '07 Nov' },
  { label: 'Incoterm', value: 'EXW' }, { label: 'Commodity', value: 'Toys and games' }, { label: 'Gross weight', value: '3,047 kg' }, { label: 'Volume', value: '9 cbm' },
];
const meta = { title: 'Surfaces/KeyValueGrid', component: KeyValueGrid, tags: ['autodocs'], args: { items } } satisfies Meta<typeof KeyValueGrid>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Grid: Story = { render: (a) => <Card padding="lg"><KeyValueGrid {...a} /></Card> };
export const Rows: Story = { args: { variant: 'rows', items: items.slice(0, 5) }, render: (a) => <Card style={{ maxWidth: 320 }}><KeyValueGrid {...a} /></Card> };
