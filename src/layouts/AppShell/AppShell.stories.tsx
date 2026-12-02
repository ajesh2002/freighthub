import type { Meta, StoryObj } from '@storybook/react';
import { AppShell } from './AppShell';
import { NavRail } from '../../components/NavRail';
import { FloatingAssistantBar } from '../../components/FloatingAssistantBar';

const meta = { title: 'Layouts/AppShell', component: AppShell, tags: ['autodocs'], parameters: { layout: 'fullscreen' }, args: { children: null } } satisfies Meta<typeof AppShell>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <AppShell
      header={<strong style={{ fontSize: 15 }}>FreightHub</strong>}
      nav={<NavRail items={[{ id: 'home', label: 'Home', icon: 'house' }, { id: 'work', label: 'My Work', icon: 'briefcase-business', children: [{ id: 'q', label: 'Quotes' }, { id: 'b', label: 'Bookings' }] }]} activeId="home" />}
      assistant={<FloatingAssistantBar />}
    >
      <div style={{ padding: 24, fontSize: 13 }}>Page content goes here.</div>
    </AppShell>
  ),
};
