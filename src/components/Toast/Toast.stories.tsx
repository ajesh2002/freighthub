import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider, useToast } from './Toast';
import { Button } from '../Button';

const meta = { title: 'Feedback/Toast', tags: ['autodocs'], decorators: [(S) => <ToastProvider><S /></ToastProvider>] } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const Demo = () => {
  const { show } = useToast();
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button onClick={() => show('Reminder sent to Akai Electronics')}>Success toast</Button>
      <Button variant="secondary" onClick={() => show('Add a comment first', { icon: 'triangle-alert' })}>Validation toast</Button>
      <Button variant="secondary" onClick={() => show('Stays for 6 seconds', { duration: 6000 })}>Long toast</Button>
    </div>
  );
};
export const Default: Story = { render: () => <Demo /> };
