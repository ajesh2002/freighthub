import type { Meta, StoryObj } from '@storybook/react';
import { SplitLayout } from './SplitLayout';
import { Card, CardHeader } from '../../components/Card';
import { KeyValueGrid } from '../../components/KeyValueGrid';

const meta = { title: 'Layouts/SplitLayout', component: SplitLayout, tags: ['autodocs'], parameters: { layout: 'fullscreen' }, args: { main: null, side: null } } satisfies Meta<typeof SplitLayout>;
export default meta;
type Story = StoryObj<typeof meta>;

export const DetailPage: Story = {
  render: () => (
    <div style={{ padding: 24 }}>
      <SplitLayout
        main={<><Card padding="lg" stack><CardHeader title="Details" /><KeyValueGrid items={[{ label: 'Customer', value: 'Tai Ping Interiors' }, { label: 'Route', value: 'HKG → ORD' }, { label: 'Weight', value: '3,047 kg' }]} /></Card><Card padding="lg">Charges</Card></>}
        side={<><Card>Counter-offer</Card><Card>Activity</Card></>}
      />
    </div>
  ),
};
