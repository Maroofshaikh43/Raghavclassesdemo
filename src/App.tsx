import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Star,
} from 'lucide-react';
import { EnquiryForm } from './components/EnquiryForm';
import { Navbar } from './components/Navbar';
import { StickyWhatsApp } from './components/StickyWhatsApp';
import {
  CENTRE_INFO,
  COURSES,
  DEFAULT_WHATSAPP_URL,
  REASONS,
  TEACHERS,
} from './data/centre';

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-white text-navy-900">
      <Navbar />

      <main>
        {/* 1. Hero */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="text-sm font-semibold text-sun-600">
                  {CENTRE_INFO.area}
                </p>

                <h1 className="mt-3 text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.12] font-extrabold tracking-tight text-navy-900">
                  {CENTRE_INFO.name}
                </h1>

                <p className="mt-4 max-w-xl text-xl leading-relaxed font-medium text-slate-700 sm:text-2xl">
                  {CENTRE_INFO.tagline}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-base text-slate-600">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-navy-900 tabular-nums">
                    <Star
                      className="h-4 w-4 fill-sun-400 text-sun-400"
                      aria-hidden="true"
                    />
                    {CENTRE_INFO.rating}★ on Google
                  </span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span className="tabular-nums">{CENTRE_INFO.reviewCount} reviews</span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span>Near Sajjan Rao Circle</span>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={DEFAULT_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-sun-300 px-6 py-3.5 text-base font-bold text-navy-950 whitespace-nowrap transition-colors hover:bg-sun-400"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>

                  <a
                    href={CENTRE_INFO.phoneHref}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-navy-900 bg-white px-6 py-3.5 text-base font-semibold text-navy-900 whitespace-nowrap transition-colors hover:bg-navy-50"
                  >
                    <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl bg-navy-900 p-6 text-white sm:p-8 lg:col-span-5">
                <div>
                  <h2 className="text-xl font-bold text-white">Quick details for parents</h2>
                  <p className="mt-1.5 text-sm text-navy-100">
                    Reach out directly or visit us during centre hours.
                  </p>

                  <dl className="mt-6 space-y-5 border-t border-white/15 pt-6">
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sun-300" aria-hidden="true" />
                      <div>
                        <dt className="text-sm text-navy-100">Phone & WhatsApp</dt>
                        <dd className="mt-0.5 text-lg font-semibold text-white tabular-nums">
                          <a
                            href={CENTRE_INFO.phoneHref}
                            className="hover:text-sun-300 hover:underline hover:underline-offset-4"
                          >
                            {CENTRE_INFO.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sun-300" aria-hidden="true" />
                      <div>
                        <dt className="text-sm text-navy-100">Hours</dt>
                        <dd className="mt-1 space-y-1 text-base font-medium text-white tabular-nums">
                          {CENTRE_INFO.hours.map((entry) => (
                            <div key={entry.days}>
                              <span>{entry.days}:</span> <span>{entry.time}</span>
                            </div>
                          ))}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sun-300" aria-hidden="true" />
                      <div>
                        <dt className="text-sm text-navy-100">Address</dt>
                        <dd className="mt-0.5 text-base leading-relaxed text-white">
                          {CENTRE_INFO.address}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 border-t border-white/15 pt-5">
                  <a
                    href="#enquire"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sun-300 transition-colors hover:text-sun-100 hover:underline hover:underline-offset-4"
                  >
                    <span>Fill out the enquiry form below</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Courses */}
        <section id="courses" className="scroll-mt-20 bg-navy-50 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                Courses
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Classes from Class 7 to 12 (including 1st & 2nd PU), Commerce, CET and JEE coaching.
              </p>
              <p className="mt-2 text-sm font-medium text-sun-600">
                Course list to be confirmed
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6">
              {COURSES.map((course) => (
                <article
                  key={course.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-navy-700/30 sm:p-7"
                >
                  <p className="text-sm font-semibold text-sun-600 tabular-nums">
                    {course.index}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-navy-900">{course.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600">
                    {course.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Why parents choose us */}
        <section id="why-us" className="scroll-mt-20 bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                Why parents choose us
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                A simple, steady environment focused on understanding and regular practice.
              </p>
            </div>

            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {REASONS.map((reason, idx) => (
                <div
                  key={reason.id}
                  className="border-t border-slate-200 pt-6"
                >
                  <p className="text-sm font-semibold text-sun-600 tabular-nums">
                    0{idx + 1}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-navy-900">{reason.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Our teachers */}
        <section id="teachers" className="scroll-mt-20 bg-navy-50 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                Our teachers
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Guidance led by teachers students can speak to comfortably.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {TEACHERS.map((teacher) => (
                <article
                  key={teacher.id}
                  className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-start sm:p-8"
                >
                  <div
                    aria-hidden="true"
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full font-display text-xl font-bold ${teacher.avatarBg} ${teacher.avatarText}`}
                  >
                    {teacher.initials}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy-900">{teacher.name}</h3>
                    <p className="mt-0.5 text-sm font-medium text-slate-500">
                      {teacher.role}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {teacher.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Reviews */}
        <section id="reviews" className="bg-navy-900 py-14 text-white sm:py-16">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div>
              <div className="flex items-center gap-1" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={
                      star <= 4
                        ? 'h-5 w-5 fill-sun-300 text-sun-300'
                        : 'h-5 w-5 fill-sun-300/60 text-sun-300'
                    }
                  />
                ))}
              </div>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                {CENTRE_INFO.rating}★ on Google from {CENTRE_INFO.reviewCount} reviews
              </h2>
              <p className="mt-2 text-base text-navy-100">
                Read what parents and students have shared directly on Google Maps.
              </p>
            </div>

            <a
              href={CENTRE_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-xl bg-sun-300 px-6 py-3.5 text-base font-bold text-navy-950 whitespace-nowrap transition-colors hover:bg-sun-400"
            >
              <span>Read reviews on Google Maps</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* 6. Enquiry form */}
        <section id="enquire" className="scroll-mt-20 bg-navy-50 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="lg:col-span-5">
                <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                  Send an enquiry
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                  Share the student&apos;s class and subject below. When you submit, WhatsApp opens with your message ready to send.
                </p>

                <div className="mt-8 space-y-4 border-t border-slate-200 pt-6">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Prefer to call directly?</p>
                    <a
                      href={CENTRE_INFO.phoneHref}
                      className="mt-1 inline-flex min-h-[44px] items-center gap-2 text-xl font-bold text-navy-900 tabular-nums hover:text-navy-700 hover:underline hover:underline-offset-4"
                    >
                      <Phone className="h-5 w-5 text-sun-500" aria-hidden="true" />
                      <span>{CENTRE_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Mon–Sat 12:00 PM – 9:00 PM · Sunday 10:00 AM – 2:00 PM
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </section>

        {/* 7. Location */}
        <section id="location" className="scroll-mt-20 bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                Location & timings
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Conveniently located at Sajjan Rao Circle in Basavanagudi, Bengaluru.
              </p>
            </div>

            <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-navy-50 lg:col-span-7">
                <iframe
                  title="Map showing Raghav's Coaching Centre at Sajjan Rao Circle, Basavanagudi, Bengaluru"
                  src={CENTRE_INFO.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-80 w-full border-0 lg:h-full lg:min-h-[380px]"
                />
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-navy-50 p-6 sm:p-8 lg:col-span-5">
                <div className="space-y-6">
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-bold text-navy-900">
                      <MapPin className="h-5 w-5 text-sun-500" aria-hidden="true" />
                      <span>Address</span>
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-slate-700">
                      {CENTRE_INFO.address}
                    </p>
                  </div>

                  <div className="border-t border-slate-200 pt-6">
                    <h3 className="flex items-center gap-2 text-lg font-bold text-navy-900">
                      <Clock className="h-5 w-5 text-sun-500" aria-hidden="true" />
                      <span>Hours</span>
                    </h3>
                    <dl className="mt-3 space-y-2 text-base text-slate-700 tabular-nums">
                      {CENTRE_INFO.hours.map((entry) => (
                        <div
                          key={entry.days}
                          className="flex flex-wrap items-center justify-between gap-2"
                        >
                          <dt className="font-semibold text-navy-900">{entry.days}</dt>
                          <dd>{entry.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href={CENTRE_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-base font-semibold text-white whitespace-nowrap transition-colors hover:bg-navy-800"
                  >
                    <Navigation className="h-5 w-5 shrink-0 text-sun-300" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Footer */}
      <footer className="border-t border-slate-200 bg-navy-950 pb-24 text-white sm:pb-12">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="font-display text-lg font-bold text-white">
                {CENTRE_INFO.name}
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-navy-100">
                {CENTRE_INFO.address}
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-sun-300">Phone & WhatsApp</p>
              <p className="mt-2 text-base font-medium text-white tabular-nums">
                <a
                  href={CENTRE_INFO.phoneHref}
                  className="hover:text-sun-300 hover:underline hover:underline-offset-4"
                >
                  {CENTRE_INFO.phoneDisplay}
                </a>
              </p>
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-sm text-navy-100 hover:text-sun-300 hover:underline hover:underline-offset-4"
              >
                Message on WhatsApp
              </a>
            </div>

            <div>
              <p className="text-sm font-semibold text-sun-300">Hours</p>
              <dl className="mt-2 space-y-1 text-sm text-navy-100 tabular-nums">
                {CENTRE_INFO.hours.map((entry) => (
                  <div key={entry.days}>
                    <dt className="inline font-semibold text-white">{entry.days}:</dt>{' '}
                    <dd className="inline">{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-sm text-navy-100">
            © {new Date().getFullYear()} {CENTRE_INFO.name}. {CENTRE_INFO.area}.
          </div>
        </div>
      </footer>

      <StickyWhatsApp />
    </div>
  );
}
