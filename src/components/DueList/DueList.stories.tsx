import type { Meta, StoryObj } from '@storybook/react';
import { DueList } from './DueList';

const meta = { title: 'Data/DueList', component: DueList, tags: ['autodocs'], args: { items: [
  { id: '1', time: '11:30', title: 'Akai Electronics · HKG → DXB', subtitle: 'Rates due · Q-26-3799', kind: 'rates' },
  { id: '2', time: '14:30', title: 'Brightway Lighting · HKG → ORD', subtitle: 'Rates due · Q-26-3792', kind: 'rates' },
  { id: '3', time: '17:00', title: 'Kowloon Toys Co. · $3,977', subtitle: 'Quote expires · Q-26-3732', kind: 'expiry' },
  { id: '4', time: '18:00', title: 'MV Hanse Express', subtitle: 'SI cut-off · BK-77010', kind: 'cutoff' },
] } } satisfies Meta<typeof DueList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: (a) => <div style={{ maxWidth: 420 }}><DueList {...a} /></div> };
