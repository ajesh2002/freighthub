import type { Meta, StoryObj } from '@storybook/react';
import { Stepper } from './Stepper';

const meta = { title: 'Navigation/Stepper', component: Stepper, tags: ['autodocs'], args: { steps: ['Propose rate', 'Review', 'Sent'], current: 1 }, argTypes: { current: { control: { type: 'number', min: 1, max: 4 } } } } satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Step1: Story = {};
export const Step2: Story = { args: { current: 2 } };
export const Complete: Story = { args: { current: 4 } };
export const BookingFlowCompact: Story = { args: { steps: ['Booking details', 'Consolidation', 'Confirmed'], current: 2, connector: 'short' } };
