import type { Preview } from '@storybook/react';
import '../src/styles/index.css';

const preview: Preview = {
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    options: {
      storySort: { order: ['Foundations', 'Primitives', 'Forms', 'Overlays', 'Feedback', 'Surfaces', 'Navigation', 'Data', 'Patterns', 'Layouts'] },
    },
  },
};
export default preview;
