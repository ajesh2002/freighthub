import type { Meta, StoryObj } from '@storybook/react';
import { Accordion } from './Accordion';
import { Card } from '../Card';

const items = [
  { id: 'freight', label: 'Freight', meta: '2 items', end: '$5,980.00', lines: [{ label: 'Air freight · 1,419 kg × $4.12', value: '$5,846.28' }, { label: 'Fuel surcharge', value: '$133.72' }] },
  { id: 'origin', label: 'Origin charges', meta: '3 items', end: '$412.00', lines: [{ label: 'Pickup', value: '$180.00' }, { label: 'Export clearance', value: '$120.00' }, { label: 'Handling', value: '$112.00' }] },
  { id: 'vas', label: 'Value-added services', meta: '1 item', end: '$60.00', lines: [{ label: 'Cargo insurance', value: '$60.00' }] },
];
const meta = { title: 'Surfaces/Accordion', component: Accordion, tags: ['autodocs'], args: { items, defaultOpen: ['freight'] } } satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ChargesGroups: Story = { render: (a) => <Card padding="none" style={{ maxWidth: 640 }}><Accordion {...a} /></Card> };
