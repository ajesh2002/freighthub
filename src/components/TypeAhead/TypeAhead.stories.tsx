import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { TypeAhead, TypeAheadItem } from './TypeAhead';
import { FormField } from '../FormField';
import { Badge } from '../Badge';

const bookings: TypeAheadItem[] = [
  { id: 'BK-77106', label: 'BK-77106 · Tai Ping Interiors', description: 'HKG → ORD · 3,047 kg · Awaiting carrier capacity' },
  { id: 'BK-76889', label: 'BK-76889 · Lumen Home Goods', description: 'SZX → FRA · 1,419 kg · Pending capacity' },
  { id: 'BK-76833', label: 'BK-76833 · Rhein-Main Distribution', description: 'SZX → FRA · 416 kg · Carrier booking pending' },
];
const agreements: TypeAheadItem[] = [
  { id: 'ALT-CX-2026-014', label: 'ALT-CX-2026-014 · Cathay Cargo', description: 'HKG → LHR (London Heathrow) · 2,500 kg per departure · valid to 31 Mar 2027', leading: <Badge tone="teal" size="sm">Allotment</Badge> },
  { id: 'BSA-LH-2026-011', label: 'BSA-LH-2026-011 · Lufthansa Cargo', description: 'HKG → FRA (Frankfurt) · 5,000 kg per departure · valid to 31 May 2027', leading: <Badge tone="purple" size="sm">BSA</Badge> },
];

const meta = { title: 'Forms/TypeAhead', component: TypeAhead, tags: ['autodocs'], args: { items: bookings, onSelect: () => {}, placeholder: 'Search booking ID or customer' } } satisfies Meta<typeof TypeAhead>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SelectBooking: Story = {
  render: (args) => {
    const [sel, setSel] = useState<TypeAheadItem | null>(null);
    return (
      <div style={{ maxWidth: 420, minHeight: 280 }}>
        <FormField label="Select booking">
          <TypeAhead {...args} selectedId={sel?.id} displayValue={sel ? String(sel.label).replace(' · ', ': ') : ''} onSelect={setSel} onClear={() => setSel(null)} />
        </FormField>
      </div>
    );
  },
};
export const AgreementWithBadges: Story = {
  render: () => {
    const [sel, setSel] = useState<TypeAheadItem | null>(null);
    return (
      <div style={{ maxWidth: 560, minHeight: 280 }}>
        <FormField label="Agreement" helper="Have any allotment, BSA or other carrier agreement? Pick it to start with the carrier, lane and capacity filled in.">
          <TypeAhead items={agreements} selectedId={sel?.id} displayValue={sel?.id ?? ''} onSelect={setSel} onClear={() => setSel(null)} leadingIcon="file-check" placeholder="Search approved allotment or BSA, e.g. ALT-CX-2026-014" />
        </FormField>
      </div>
    );
  },
};
export const AwbFreeTextWithValidation: Story = {
  name: 'AWB (free text + validation)',
  render: () => {
    const stock: TypeAheadItem[] = ['160-48213390', '160-71920455', '160-30987214'].map((n) => ({ id: n, label: n, description: 'AWB on hand · Cathay Cargo' }));
    const [val, setVal] = useState('');
    const ok = (s: string) => /^\d{3}-\d{8}$/.test(s);
    const custom = (q: string): TypeAheadItem | null => (ok(q) && !stock.some((s) => s.id === q) ? { id: q, label: q, description: 'Use this AWB number' } : null);
    return (
      <div style={{ maxWidth: 420, minHeight: 260 }}>
        <FormField label="AWB">
          <TypeAhead items={stock} selectedId={val} displayValue={val} customOption={custom} valid={ok(val)} leadingIcon="paperclip" placeholder="Search or enter an AWB number, e.g. 160-12345678"
            onQueryChange={(q) => setVal(ok(q) ? q : '')} onSelect={(i) => setVal(i.id)} />
        </FormField>
      </div>
    );
  },
};
export const NoResults: Story = { args: { items: [], emptyText: 'No booking matches. Try a booking ID or a customer name.' }, render: (a) => <div style={{ maxWidth: 420, minHeight: 160 }}><TypeAhead {...a} /></div> };
