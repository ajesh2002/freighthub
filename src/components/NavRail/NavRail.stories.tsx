import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { NavRail, NavItem } from './NavRail';

const items: NavItem[] = [
  { id: 'home', label: 'Home', icon: 'house' },
  { id: 'ai', label: 'AI Assistant', icon: 'sparkles', children: [{ id: 'agents', label: 'Agents' }, { id: 'inbox', label: 'Inbox', badge: 4 }] },
  { id: 'work', label: 'My Work', icon: 'briefcase-business', children: [
    { id: 'quotes', label: 'Quotes', badge: 12 }, { id: 'bookings', label: 'Bookings' }, { id: 'shipments', label: 'Shipments' }, { id: 'consolidations', label: 'Consolidations' }, { id: 'invoices', label: 'Invoices' },
  ] },
  { id: 'bench', label: 'Workbench', icon: 'wrench', children: [
    { id: 'parties', label: 'Parties', children: [{ id: 'parties-all', label: 'All parties' }, { id: 'customers', label: 'Customers' }, { id: 'carriers', label: 'Carriers' }, { id: 'agents2', label: 'Agents' }, { id: 'truckers', label: 'Truckers' }] },
    { id: 'contracts', label: 'Contract Management', children: [{ id: 'c-all', label: 'All contracts' }, { id: 'c-tariffs', label: 'Customer tariffs' }, { id: 'c-carrier', label: 'Carrier service contracts' }, { id: 'c-nac', label: 'NAC agreements' }] },
    { id: 'rates', label: 'Rate Management', children: [{ id: 'r-all', label: 'All rates' }, { id: 'r-cust', label: 'Customer-specific' }, { id: 'r-seg', label: 'Segment' }, { id: 'r-pub', label: 'Public tariff' }] },
    { id: 'templates', label: 'Templates' }, { id: 'rules', label: 'Rules' },
  ] },
  { id: 'ct', label: 'Control Tower', icon: 'radar' },
];
const bottom: NavItem[] = [{ id: 'plugins', label: 'Plugins', icon: 'blocks' }, { id: 'settings', label: 'Settings', icon: 'settings' }];

const meta = { title: 'Navigation/NavRail', component: NavRail, tags: ['autodocs'], parameters: { layout: 'fullscreen' }, args: { items, bottomItems: bottom, activeId: 'quotes' } } satisfies Meta<typeof NavRail>;
export default meta;
type Story = StoryObj<typeof meta>;

export const HoverPanelWithThreeLevels: Story = {
  name: 'Hover a parent → panel; Workbench has expandable 3rd level',
  render: (a) => {
    const [active, setActive] = useState(a.activeId);
    return <div style={{ display: 'flex', minHeight: 560, ['--fh-nav-h' as string]: '560px' } as React.CSSProperties}><NavRail {...a} activeId={active} onNavigate={setActive} /><div style={{ padding: 24, fontSize: 13 }}>Current page: <b>{active}</b></div></div>;
  },
};
