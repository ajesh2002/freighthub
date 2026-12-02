import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Checkbox } from './Checkbox';

const meta = { title: 'Forms/Checkbox', component: Checkbox, tags: ['autodocs'], args: { 'aria-label': 'Select row' } } satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
  render: () => {
    const [c, setC] = useState(true);
    return <div style={{ display: 'flex', gap: 16 }}><Checkbox aria-label="off" /><Checkbox aria-label="on" checked={c} onChange={(e) => setC(e.target.checked)} /><Checkbox aria-label="mixed" indeterminate checked={false} readOnly /><Checkbox aria-label="disabled" disabled /></div>;
  },
};
