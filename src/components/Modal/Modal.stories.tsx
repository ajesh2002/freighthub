import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Modal } from './Modal';
import { Button } from '../Button';
import { FormField } from '../FormField';
import { TextArea } from '../TextField';

const meta = { title: 'Overlays/Modal', component: Modal, tags: ['autodocs'], args: { open: true, title: 'Contact customer', description: 'Send a message to Akai Electronics. It is logged on the booking.' } } satisfies Meta<typeof Modal>;
export default meta;
type Story = StoryObj<typeof meta>;

export const CommentDialog: Story = {
  render: (args) => {
    const [open, setOpen] = useState(true);
    const [text, setText] = useState('');
    const [err, setErr] = useState('');
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open dialog</Button>
        <Modal {...args} open={open} onClose={() => setOpen(false)}
          footer={<>
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button softDisabled={!text.trim()} onClick={() => (text.trim() ? setOpen(false) : setErr('Write a message first'))}>Send</Button>
          </>}>
          <FormField label="Comment" error={err}><TextArea rows={4} value={text} onChange={(e) => { setText(e.target.value); setErr(''); }} placeholder="Write your message to the customer" /></FormField>
        </Modal>
      </>
    );
  },
};
export const ConfirmWithThreeActions: Story = {
  args: { title: 'Accept change on BK-76889', description: 'Review what the customer changed before you accept it.', maxWidth: 520 },
  render: (args) => (
    <Modal {...args} footer={<>
      <Button variant="secondary">Cancel</Button>
      <Button variant="tonal" leadingIcon="layers">Change consolidation</Button>
      <Button>Confirm</Button>
    </>}>
      <p style={{ margin: 0, fontSize: 13, color: 'var(--fh-text-muted)' }}>Rate impacted by $240. A new rate applies and the airline needs to reconfirm.</p>
    </Modal>
  ),
};
export const WithCloseButton: Story = { args: { showClose: true, onClose: () => {} } };
