import type { Meta, StoryObj } from '@storybook/react';
import { EmptyState } from './EmptyState';
import { Button } from '../Button';

const meta = { title: 'Feedback/EmptyState', component: EmptyState, tags: ['autodocs'], args: { title: 'No matching consolidations available', description: 'No consolidations on this lane right now. Fetch carrier rates instead.' } } satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithAction: Story = { args: { icon: 'layers', action: <Button variant="tonal">Find schedules</Button> } };
