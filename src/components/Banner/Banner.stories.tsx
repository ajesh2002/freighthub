import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { HighlightBanner, InfoBar } from './Banner';
import { Button } from '../Button';

const meta = { title: 'Feedback/Banner', component: HighlightBanner, tags: ['autodocs'], args: { title: 'Update the customer', tone: 'success', icon: 'mail-check', description: 'Cathay Cargo confirmed space. Confirm the booking to update Rhein-Main Distribution.' } } satisfies Meta<typeof HighlightBanner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = { args: { actions: <Button>Confirm booking</Button> } };
export const WithKicker: Story = { args: { tone: 'purple', icon: 'package-plus', kicker: 'Procurement · Capacity request', title: 'Add to a consolidation', description: 'No consolidation on HKG → ORD has 1,035 kg free before cut-off.', actions: <><Button variant="secondary">Create consolidation</Button><Button trailingIcon="arrow-right">Add to consol</Button></> } };
export const Warning: Story = { args: { tone: 'warning', icon: 'triangle-alert', title: 'Customer changed the booking', description: 'Rate impacted by $240. A new rate applies and the airline needs to reconfirm.', actions: <Button>Accept change</Button> } };
export const Tones: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 10 }}>
      {(['success', 'warning', 'info', 'purple', 'danger', 'neutral'] as const).map((t) => <HighlightBanner key={t} tone={t} title={`${t} banner`} description="Supporting text" />)}
    </div>
  ),
};
export const CloseableInfoBar: Story = {
  render: () => {
    const [open, setOpen] = useState(true);
    return open ? <InfoBar onClose={() => setOpen(false)}>Booking BK-76889 is confirmed and the update has been sent to Rhein-Main Distribution.</InfoBar> : <Button variant="link" onClick={() => setOpen(true)}>Show again</Button>;
  },
};
