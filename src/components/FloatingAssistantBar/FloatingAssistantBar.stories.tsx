import type { Meta, StoryObj } from '@storybook/react';
import { FloatingAssistantBar } from './FloatingAssistantBar';

const meta = { title: 'Patterns/FloatingAssistantBar', component: FloatingAssistantBar, tags: ['autodocs'], parameters: { layout: 'centered' }, args: { position: 'inline', onSend: (t: string) => console.log('send', t) } } satisfies Meta<typeof FloatingAssistantBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {};
export const TypingShowsSend: Story = { args: { defaultValue: 'Which quotes expire today?' } };
export const WithIntro: Story = { args: { intro: true } };
