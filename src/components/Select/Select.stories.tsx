import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './Select';
import { FormField } from '../FormField';

const service = [
  { value: 'Standard', label: 'Standard', description: 'Regular transit at contract rates' },
  { value: 'Express', label: 'Express', description: 'Priority uplift' },
  { value: 'Economy', label: 'Economy', description: 'Lowest cost, flexible routing' },
];
const meta = { title: 'Forms/Select', component: Select, tags: ['autodocs'], args: { options: service, defaultValue: 'Standard', 'aria-label': 'Service type' } } satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: (a) => <div style={{ maxWidth: 320, minHeight: 240 }}><FormField label="Service type" required><Select {...a} /></FormField></div> };
export const Placeholder: Story = { args: { defaultValue: undefined, placeholder: 'Choose a duration' }, render: (a) => <div style={{ maxWidth: 320, minHeight: 240 }}><Select {...a} /></div> };
export const Large: Story = { args: { size: 'lg' }, render: (a) => <div style={{ maxWidth: 320, minHeight: 240 }}><Select {...a} /></div> };
