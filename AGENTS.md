# Project architecture

- Homepage decorative examples live in focused components under `src/components/site/home` and share a cancellable animation timeline; this keeps timers isolated and honours live reduced-motion preferences.
- The approved homepage and shared site chrome use scoped CSS classes with semantic global colour tokens; this prevents reference styles from changing other pages' content layouts.
- Internal navigation uses TanStack Links, including homepage hashes, and CTA links use the shared Button with `asChild`; this preserves routing and control consistency.
- Delivery commitments used by homepage stats and process steps are defined in `src/lib/delivery.ts` and covered by dependency-free Bun tests; this keeps the displayed timelines consistent and verifiable.
