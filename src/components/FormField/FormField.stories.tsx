import type { Meta, StoryObj } from '@storybook/react';
import { FormField } from './FormField';
import { TextField } from '../TextField';

const meta = { title: 'Forms/FormField', component: FormField, tags: ['autodocs'], args: { label: 'Consol weight', children: null } } satisfies Meta<typeof FormField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: (a) => <FormField {...a}><TextField suffix="kg" defaultValue="2500" /></FormField> };
export const Required: Story = { args: { required: true }, render: (a) => <FormField {...a}><TextField /></FormField> };
export const WithHelper: Story = { args: { helper: 'Prefilled from the booking' }, render: (a) => <FormField {...a}><TextField defaultValue="1419" suffix="kg" /></FormField> };
export const WithError: Story = { args: { required: true, error: 'Enter the consol weight' }, render: (a) => <FormField {...a}><TextField /></FormField> };
export const Optional: Story = { args: { label: 'Note to carrier', optional: true }, render: (a) => <FormField {...a}><TextField placeholder="e.g. Regular weekly volume" /></FormField> };
