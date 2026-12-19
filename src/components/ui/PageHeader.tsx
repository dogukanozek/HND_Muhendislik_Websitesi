import { Container } from '@/components/layout/Container';
import { DrawLine } from '@/components/motion/DrawLine';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-surface-base/10 bg-brand-navy py-20 text-surface-base md:py-24">
      <Container>
        <p className="text-xs font-medium tracking-[0.2em] text-accent-bronze uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight font-medium tracking-tight text-surface-base md:text-5xl">
          {title}
        </h1>
        <DrawLine className="mt-6 w-20" />
        {description && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-surface-base/78 md:text-lg">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
