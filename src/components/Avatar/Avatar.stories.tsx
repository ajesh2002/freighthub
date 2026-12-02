import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './Avatar';

const meta = { title: 'Primitives/Avatar', component: Avatar, tags: ['autodocs'], args: { name: 'Alicia Wong' } } satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Person: Story = {};
export const CarrierRounded: Story = { args: { name: 'Lufthansa Cargo', shape: 'rounded' } };
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      {['Alicia Wong', 'Marcus Lee', 'Priya Nair', 'Tom Becker', 'Grace Chan'].map((n, i) => (
        <Avatar key={n} name={n} size={(['sm', 'md', 'lg', 'md', 'sm'] as const)[i]} />
      ))}
    </div>
  ),
};
