import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SampleBanner } from '@/components/layout/SampleBanner';

describe('SampleBanner', () => {
  it('renders nothing when visible is false', () => {
    render(<SampleBanner visible={false} label="Sample Content — Preview Release" />);
    expect(screen.queryByTestId('sample-banner')).not.toBeInTheDocument();
  });

  it('renders status banner text when visible is true', () => {
    render(<SampleBanner visible label="Sample Content — Preview Release" />);
    const banner = screen.getByTestId('sample-banner');
    expect(banner).toBeInTheDocument();
    expect(banner).toHaveTextContent('Sample Content — Preview Release');
  });
});
