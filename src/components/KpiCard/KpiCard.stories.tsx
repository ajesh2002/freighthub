import type { Meta, StoryObj } from '@storybook/react';
import { KpiCard, KpiGrid } from './KpiCard';

const meta = { title: 'Data/KpiCard', component: KpiCard, tags: ['autodocs'], args: { icon: 'cloud-download', label: 'Awaiting rates', value: '27', status: 'awaiting carrier quotes', statusTone: 'warn' } } satisfies Meta<typeof KpiCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = { render: (a) => <div style={{ maxWidth: 220 }}><KpiCard {...a} /></div> };
export const Dashboard: Story = {
  render: () => (
    <KpiGrid>
      <KpiCard icon="cloud-download" label="Awaiting rates" value="27" status="awaiting carrier quotes" statusTone="warn" tint={0} />
      <KpiCard icon="file-text" label="Quotes out" value="11" status="14 awaiting approval" tint={1} />
      <KpiCard icon="calendar-check" label="To confirm" value="25" status="8 on hold" statusTone="warn" tint={2} />
      <KpiCard icon="ship" label="In transit" value="118" status="9 delayed" statusTone="bad" tint={3} />
      <KpiCard icon="layers" label="Open consols" value="29" status="11 open for loading" tint={4} />
      <KpiCard icon="receipt" label="Overdue AR" value="$126,910" status="6 invoices" statusTone="bad" tint={5} />
    </KpiGrid>
  ),
};
