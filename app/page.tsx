import { LandingHero } from '@/components/landing/landing-hero';

const features = [
  'Guided onboarding with AI suggestions and autosave.',
  'Theme-aware portfolio previews with editable, mock AI enhancements.',
  '3D visuals and hobby mappings that feel tailored to each profile.'
];

const steps = [
  'Tell us who you are and what you do.',
  'Refine your content with AI suggestions and theme controls.',
  'Publish a polished portfolio and share your public URL.'
];

const testimonials = [
  {
    quote: 'The builder turned my scattered profile into a polished, recruiter-ready story in minutes.',
    author: 'Maya Chen'
  },
  {
    quote: 'The theme switching and 3D accents made the preview feel premium and memorable.',
    author: 'Ravi Patel'
  }
];

const examplePortfolios = [
  { title: 'Futuristic AI', description: 'Clean, bold visuals and a strong narrative for technical founders.' },
  { title: 'Creative Storytelling', description: 'A vivid layout for designers, artists, and brand builders.' },
  { title: 'Academic Showcase', description: 'Structured, polished, and ideal for research-minded professionals.' }
];

export default function HomePage() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8">
        <LandingHero />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature} className="glass-panel rounded-[24px] p-5">
              <p className="text-sm text-slate-100">{feature}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">How it works</p>
            <h2 className="section-title mt-2">A guided flow that turns your story into a showcase.</h2>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step} className="glass-panel rounded-[24px] p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200">0{index + 1}</p>
              <p className="mt-3 text-base text-slate-100">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Example portfolios</p>
          <h2 className="section-title mt-2">Mock layouts built for different professional styles.</h2>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {examplePortfolios.map((portfolio) => (
            <div key={portfolio.title} className="glass-panel rounded-[24px] p-5">
              <p className="text-lg font-semibold text-white">{portfolio.title}</p>
              <p className="mt-2 text-sm text-slate-300">{portfolio.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Testimonials</p>
          <h2 className="section-title mt-2">Designed for creators, teams, and career builders.</h2>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <div key={testimonial.author} className="glass-panel rounded-[24px] p-5">
              <p className="text-base text-slate-100">“{testimonial.quote}”</p>
              <p className="mt-4 text-sm uppercase tracking-[0.2em] text-cyan-200">{testimonial.author}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}