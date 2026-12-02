import type { Meta, StoryObj } from '@storybook/react';
import { CounterOfferCard } from './CounterOfferCard';
import { MarginEditor } from '../MarginEditor';
import { Button } from '../../components/Button';

const common = {
  perUnit: '$4.91 /kg', current: '$15,494', saving: 'Saves $544', asked: 'You asked $14,410',
  details: [{ label: 'ETD → ETA', value: '06 Nov → 08 Nov' }, { label: 'Transit', value: '2 days · via SIN' }, { label: 'Validity', value: 'Valid till 20 Nov 2026' }],
};
const actions = (
  <>
    <Button size="lg" leadingIcon="check">Accept &amp; update rate on Q-26-3678</Button>
    <div className="fh-counter__secondary"><Button variant="tonal" size="sm">Accept offer</Button><Button variant="secondary" size="sm">Counter</Button><Button variant="link" style={{ color: 'var(--fh-danger)' }}>Decline</Button></div>
  </>
);
const meta = { title: 'Patterns/CounterOfferCard', component: CounterOfferCard, tags: ['autodocs'], args: { carrier: 'Lufthansa Cargo', offer: '$14,950', ...common, message: 'Lufthansa Cargo sent a counter-offer' } } satisfies Meta<typeof CounterOfferCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = { render: (a) => <div style={{ maxWidth: 380 }}><CounterOfferCard {...a} /></div> };
export const ExpandedWithMargin: Story = { render: (a) => <div style={{ maxWidth: 380 }}><CounterOfferCard {...a} defaultOpen margin={<MarginEditor cost={14950} />} actions={actions} /></div> };
export const SeveralCarriers: Story = {
  name: 'Several carriers (collapsed by default)',
  render: () => (
    <div style={{ maxWidth: 380, display: 'grid', gap: 12 }}>
      <CounterOfferCard carrier="Lufthansa Cargo" offer="$14,950" {...common} />
      <CounterOfferCard carrier="Qatar Airways Cargo" offer="$15,120" {...common} saving="Saves $374" />
      <CounterOfferCard carrier="Emirates SkyCargo" offer="$15,310" {...common} saving="Saves $184" />
    </div>
  ),
};
