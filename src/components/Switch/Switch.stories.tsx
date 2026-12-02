import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Switch } from './Switch';

const meta = { title: 'Primitives/Switch', component: Switch, tags: ['autodocs'], args: { label: 'Recurring' } } satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true } };
export const ReplacesFields: Story = {
  name: 'Toggle that swaps a field group',
  render: () => {
    const [rec, setRec] = useState(false);
    return (
      <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
        <Switch label="Recurring" checked={rec} onCheckedChange={setRec} />
        <div style={{ font: '13px var(--fh-font)' }}>{rec ? 'Frequency · Duration · From · To · Cut-off' : 'Target departure date · Consol cut-off · Cut-off time'}</div>
      </div>
    );
  },
};
