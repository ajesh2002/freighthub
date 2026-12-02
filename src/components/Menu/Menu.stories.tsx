import type { Meta, StoryObj } from '@storybook/react';
import { MenuButton } from './Menu';

const meta = { title: 'Overlays/Menu', component: MenuButton, tags: ['autodocs'], args: { label: 'More actions' } } satisfies Meta<typeof MenuButton>;
export default meta;
type Story = StoryObj<typeof meta>;

const act = (m: string) => () => console.log(m);
export const DetailPageActions: Story = {
  args: {
    items: [
      { label: 'Contact customer', icon: 'phone', onSelect: act('contact') },
      { label: 'Send reminder', icon: 'bell-ring', onSelect: act('reminder') },
      { label: 'Revise quote', icon: 'pencil', onSelect: act('revise') },
      { label: 'Mark lost', icon: 'circle-x', tone: 'danger', separatorBefore: true, onSelect: act('lost') },
    ],
  },
  render: (a) => <div style={{ display: 'flex', justifyContent: 'flex-end', minHeight: 300 }}><MenuButton {...a} /></div>,
};
export const RowActionsNarrow: Story = {
  args: { width: 220, triggerSize: 'sm', items: [{ label: 'Open', icon: 'external-link', onSelect: act('open') }, { label: 'Duplicate', icon: 'copy', onSelect: act('dup') }, { label: 'Cancel booking', icon: 'ban', tone: 'danger', disabled: true, onSelect: act('cancel') }] },
  render: (a) => <div style={{ display: 'flex', justifyContent: 'flex-end', minHeight: 220 }}><MenuButton {...a} /></div>,
};
