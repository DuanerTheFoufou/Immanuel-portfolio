import { PageMeta } from '@/components/shared/PageMeta';

export function Privacy() {
  return (
    <>
      <PageMeta title="Privacy Policy" description="Privacy practices for Immanuel's portfolio." />
      <div className="mx-auto w-full max-w-content px-6 py-24 md:px-12 md:py-32">
        <h1 className="font-display text-4xl text-ink md:text-5xl">Privacy Policy</h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/60">
          Formal privacy policy content will be drafted for production. This placeholder indicates how user data is respected and protected.
        </p>
      </div>
    </>
  );
}
