import type { Meta, StoryObj } from '@storybook/react';
import { IconButton } from './IconButton';

const meta = {
  title: 'Primitives/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  args: { icon: 'arrow-left', 'aria-label': 'Back' },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Back: Story = {};
export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <IconButton icon="arrow-left" aria-label="Back" />
      <IconButton icon="ellipsis-vertical" aria-label="More actions" />
      <IconButton icon="x" aria-label="Close" variant="plain" />
      <IconButton icon="refresh-cw" aria-label="Refresh" variant="teal" />
      <IconButton icon="columns-3" aria-label="Columns" shape="rounded" size="sm" />
    </div>
  ),
};
