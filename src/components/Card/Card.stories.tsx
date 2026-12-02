import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardHeader } from './Card';
import { Button } from '../Button';

const meta = { title: 'Surfaces/Card', component: Card, tags: ['autodocs'], args: { padding: 'md' } } satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: (a) => <Card {...a} stack><CardHeader title="Details" subtitle="Quote Q-26-3678" actions={<Button variant="link">Edit</Button>} /><div style={{ fontSize: 13 }}>Card body content.</div></Card> };
export const Variants: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))' }}>
      <Card>default</Card><Card variant="muted">muted</Card><Card variant="accent">accent (counter-offer)</Card><Card variant="selected">selected (carrier)</Card>
    </div>
  ),
};
export const Hoverable: Story = { render: () => <Card hoverable interactive style={{ maxWidth: 220 }}>Hover me</Card> };
