import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Chip } from './Chip';

const meta = { title: 'Primitives/Chip', component: Chip, tags: ['autodocs'], args: { children: 'Direct' } } satisfies Meta<typeof Chip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Unselected: Story = {};
export const Selected: Story = { args: { selected: true } };
export const WithCount: Story = { args: { count: 14, children: 'Awaiting rates', size: 'sm' } };
export const ToggleGroup: Story = {
  render: () => {
    const [on, setOn] = useState<string[]>(['Express']);
    const flip = (v: string) => setOn((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v]));
    return (
      <div style={{ display: 'flex', gap: 8 }}>
        {['Standard', 'Express', 'Economy'].map((v) => <Chip key={v} selected={on.includes(v)} onClick={() => flip(v)}>{v}</Chip>)}
      </div>
    );
  },
};
