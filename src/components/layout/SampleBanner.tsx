import { Container } from './Container';

interface SampleBannerProps {
  visible: boolean;
  label: string;
}

export function SampleBanner({ visible, label }: SampleBannerProps) {
  if (!visible) {
    return null;
  }

  return (
    <div
      role="status"
      data-testid="sample-banner"
      className="border-b border-accent-bronze/30 bg-brand-navy-soft text-surface-base"
    >
      <Container className="flex items-center justify-center py-2">
        <p className="text-center text-xs font-medium tracking-wide text-surface-base/90">
          {label}
        </p>
      </Container>
    </div>
  );
}
