import type { Meta, StoryObj } from '@storybook/react';
import { TextField, TextArea } from './TextField';
import { FormField } from '../FormField';

const meta = { title: 'Forms/TextField', component: TextField, tags: ['autodocs'], args: { placeholder: 'Search booking ID or customer' } } satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithAdornments: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
      <TextField prefix="$" suffix="/kg" defaultValue="3.85" inputMode="decimal" aria-label="Target rate" />
      <TextField suffix="kg" defaultValue="2500" aria-label="Weight" />
      <TextField leadingIcon="paperclip" placeholder="160-12345678" aria-label="AWB" />
    </div>
  ),
};
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
      <TextField size="md" placeholder="38px" aria-label="md" />
      <TextField size="lg" placeholder="40px" aria-label="lg" />
      <TextField size="xl" placeholder="42px" aria-label="xl" />
    </div>
  ),
};
export const Invalid: Story = {
  render: () => (<FormField label="AWB" required error="Enter or pick an AWB number to continue"><TextField placeholder="160-12345678" /></FormField>),
};
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Read only' } };
export const MultiLine: Story = {
  render: () => (<FormField label="Message to carrier" optional><TextArea placeholder="Add context for the carrier" /></FormField>),
};
