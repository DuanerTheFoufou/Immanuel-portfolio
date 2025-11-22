import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

type FormState = {
  name: string;
  email: string;
  company: string;
  timeline: string;
  message: string;
};

const initialState: FormState = {
  name: '',
  email: '',
  company: '',
  timeline: '',
  message: '',
};

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const confettiPieces = useMemo(
    () =>
      Array.from({ length: 20 }).map((_, index) => ({
        id: index,
        left: `${Math.random() * 80 + 10}%`,
        delay: Math.random() * 0.2,
        rotation: Math.random() * 180,
      })),
    [],
  );

  const validate = () => {
    const nextErrors: Partial<FormState> = {};
    if (!formState.name.trim()) nextErrors.name = 'Name is required';
    if (!formState.email.trim()) {
      nextErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      nextErrors.email = 'Enter a valid email';
    }
    if (!formState.message.trim()) nextErrors.message = 'Tell me about your project';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setStatus('success');
      setFormState(initialState);
      setTimeout(() => setStatus('idle'), 2400);
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="relative rounded-[3rem] border border-ink/10 bg-mist p-10 shadow-veil md:p-12">
      <form onSubmit={handleSubmit} className="grid gap-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Field
            label="Name"
            name="name"
            placeholder="Your full name"
            value={formState.name}
            onChange={handleChange}
            error={errors.name}
          />
          <Field
            label="Email"
            name="email"
            type="email"
            placeholder="email@studio.com"
            value={formState.email}
            onChange={handleChange}
            error={errors.email}
          />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Field
            label="Company or artist name"
            name="company"
            placeholder="Brand or project name"
            value={formState.company}
            onChange={handleChange}
          />
          <Field
            label="Launch window"
            name="timeline"
            placeholder="e.g. November launch"
            value={formState.timeline}
            onChange={handleChange}
          />
        </div>
        <Field
          label="Project details"
          name="message"
          as="textarea"
          placeholder="Share goals, references, deliverables, or timelines."
          value={formState.message}
          onChange={handleChange}
          error={errors.message}
          rows={6}
        />
        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" size="lg" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Sending...' : "Let's Collaborate"}
          </Button>
          {status === 'error' && (
            <span className="text-sm text-red-500">Something went wrong. Try again.</span>
          )}
          {status === 'success' && (
            <span className="text-sm text-ink/70">Sent. I’ll reply within 48 hours.</span>
          )}
        </div>
      </form>

      <AnimatePresence>
        {status === 'success' &&
          confettiPieces.map((piece) => (
            <motion.span
              key={piece.id}
              className="pointer-events-none absolute h-2 w-2 rounded-sm bg-amber"
              initial={{ opacity: 0, y: -20, rotate: piece.rotation }}
              animate={{ opacity: 1, y: 200, rotate: piece.rotation + 90 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, delay: piece.delay, ease: 'easeOut' }}
              style={{ left: piece.left, top: '10%' }}
            />
          ))}
      </AnimatePresence>
    </div>
  );
}

type FieldProps = {
  label: string;
  name: string;
  placeholder: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  as?: 'input' | 'textarea';
  type?: string;
  rows?: number;
};

function Field({
  label,
  name,
  placeholder,
  value,
  onChange,
  error,
  as = 'input',
  type = 'text',
  rows = 4,
}: FieldProps) {
  const sharedProps = {
    id: name,
    name,
    placeholder,
    value,
    onChange,
    className:
      'w-full rounded-2xl border border-ink/10 bg-white/70 px-5 py-4 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-amber/40',
  };

  return (
    <label htmlFor={name} className="flex flex-col gap-2 text-xs uppercase tracking-[0.35em] text-ink/45">
      {label}
      {as === 'textarea' ? (
        <textarea {...sharedProps} rows={rows} />
      ) : (
        <input {...sharedProps} type={type} />
      )}
      {error && <span className="text-xs text-red-500">{error}</span>}
    </label>
  );
}
