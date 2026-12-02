import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { DataTable, Column, SortState } from './DataTable';
import { EmptyState } from '../EmptyState';

interface Row { id: string; awb: string; ref: string; lane: string; status: string; type: string; owner: string; team: string; util: number }
const rows: Row[] = [
  { id: 'AC-26-481', awb: '176-75387950', ref: 'HKGFRA-0481-ST', lane: 'HKG → FRA', status: 'Carrier booking pending', type: 'Direct', owner: 'Alicia Wong', team: 'Sales/CS', util: 97 },
  { id: 'AC-26-472', awb: '160-48213390', ref: 'HKGLHR-0472-EX', lane: 'HKG → LHR', status: 'Under negotiation', type: 'Consolidation', owner: 'Marcus Lee', team: 'Procurement', util: 72 },
  { id: 'AC-26-460', awb: '020-30987214', ref: 'HKGJFK-0460-EC', lane: 'HKG → JFK', status: 'Planned', type: 'Back-to-Back', owner: 'Tom Becker', team: 'Pricing', util: 31 },
];
const columns: Column<Row>[] = [
  { key: 'awb', header: 'Consol', width: '150px', sub: (r) => r.ref },
  { key: 'lane', header: 'Lane', width: '132px' },
  { key: 'status', header: 'Status', width: '176px', type: 'status' },
  { key: 'owner', header: 'Assigned to', width: '170px', type: 'person', sub: (r) => r.team },
  { key: 'type', header: 'Type', width: '130px', type: 'muted' },
  { key: 'util', header: 'Utilised', width: '150px', type: 'bar', sortable: true },
];
const meta = { title: 'Data/DataTable', component: DataTable<Row>, tags: ['autodocs'], parameters: { layout: 'fullscreen' }, args: { columns, rows, rowKey: (r: Row) => r.id, 'aria-label': 'Consolidations' } } satisfies Meta<typeof DataTable<Row>>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { onRowOpen: (r: Row) => console.log('open', r.id), rowActions: () => [{ label: 'Open', icon: 'external-link', onSelect: () => {} }, { label: 'Cancel', icon: 'ban', tone: 'danger', onSelect: () => {} }] } };
export const SelectableSortable: Story = {
  render: (a) => {
    const [sel, setSel] = useState<string[]>(['AC-26-472']);
    const [sort, setSort] = useState<SortState>({ key: 'util', dir: 'desc' });
    const sorted = [...a.rows].sort((x, y) => (sort.dir === 'asc' ? 1 : -1) * (x.util - y.util));
    return <DataTable {...a} rows={sorted} selectable selectedKeys={sel} onSelectionChange={setSel} sort={sort} onSortChange={setSort} pinnedKey="AC-26-481" onRowOpen={() => {}} />;
  },
};
export const Empty: Story = { args: { rows: [], empty: <EmptyState title="No consolidations match" description="Clear a filter to see more." /> } };
