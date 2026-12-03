import { render } from '@testing-library/react-native';

import { SproutMascot } from '../sprout-mascot';

describe('SproutMascot', () => {
  it('renders at default size', async () => {
    await render(<SproutMascot />);
  });

  it('renders happy mood', async () => {
    await render(<SproutMascot mood="happy" size={80} />);
  });
});
