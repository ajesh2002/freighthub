import type { Meta, StoryObj } from '@storybook/react';
import { MarginEditor } from './MarginEditor';
import { Card } from '../../components/Card';

const meta = { title: 'Patterns/MarginEditor', component: MarginEditor, tags: ['autodocs'], args: { cost: 14950, defaultMargin: 15, floor: 8 } } satisfies Meta<typeof MarginEditor>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: (a) => <Card style={{ maxWidth: 360 }}><MarginEditor {...a} /></Card> };
export const BelowFloor: Story = { args: { defaultMargin: 5 }, render: (a) => <Card style={{ maxWidth: 360 }}><MarginEditor {...a} /></Card> };
