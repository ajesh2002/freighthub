import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button } from './Button';

const meta = {
  title: 'Primitives/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Continue booking', variant: 'primary', size: 'md' },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'tonal', 'danger', 'link', 'link-muted'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    shape: { control: 'inline-radio', options: ['pill', 'square'] },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const WithIcons: Story = { args: { leadingIcon: 'send', trailingIcon: 'arrow-right', children: 'Send request' } };
export const Loading: Story = { args: { loading: true, children: 'Sending…' } };
export const Disabled: Story = { args: { disabled: true } };

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button variant="primary">Accept change</Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="tonal" leadingIcon="layers">Change consolidation</Button>
      <Button variant="danger">Reject booking</Button>
      <Button variant="link" underline>Change rate</Button>
      <Button variant="link-muted">View all</Button>
    </div>
  ),
};
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button size="sm">Small 28</Button>
      <Button size="md">Medium 32</Button>
      <Button size="lg">Large 40</Button>
    </div>
  ),
};
export const OneOffHeights: Story = {
  name: 'Height override (pixel-parity escape hatch)',
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      {[30, 34, 36, 38].map((h) => <Button key={h} height={h}>{h}px</Button>)}
    </div>
  ),
};
export const SoftDisabledValidation: Story = {
  name: 'Soft-disabled (validation pattern)',
  render: () => {
    const [msg, setMsg] = useState('');
    return (
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <Button softDisabled onClick={() => setMsg('Enter or pick an AWB number to continue')}>Create consolidation</Button>
        <span role="status" style={{ fontSize: 13, color: 'var(--fh-danger)' }}>{msg}</span>
      </div>
    );
  },
};
