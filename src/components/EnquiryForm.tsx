import { CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { buildWhatsAppUrl, CENTRE_INFO, CLASS_OPTIONS } from '../data/centre';

interface FormValues {
  studentName: string;
  studentClass: string;
  subject: string;
  parentPhone: string;
}

interface FormErrors {
  studentName?: string;
  studentClass?: string;
  subject?: string;
  parentPhone?: string;
}

const INITIAL_VALUES: FormValues = {
  studentName: '',
  studentClass: '',
  subject: '',
  parentPhone: '',
};

function normalizePhone(raw: string): string {
  return raw.replace(/\D/g, '');
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.studentName.trim().length < 2) {
    errors.studentName = "Please enter the student's name.";
  }

  if (!values.studentClass) {
    errors.studentClass = 'Please select a class.';
  }

  if (values.subject.trim().length < 2) {
    errors.subject = 'Please enter the subject or subjects needed.';
  }

  const digits = normalizePhone(values.parentPhone);
  const isValidIndianPhone =
    digits.length === 10 || (digits.length === 12 && digits.startsWith('91'));

  if (!isValidIndianPhone) {
    errors.parentPhone = 'Please enter a valid 10-digit parent phone number.';
  }

  return errors;
}

export function EnquiryForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  function updateField<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = [
      `Hello, I would like to enquire about admission at ${CENTRE_INFO.name}.`,
      '',
      `Student Name: ${values.studentName.trim()}`,
      `Class: ${values.studentClass}`,
      `Subject: ${values.subject.trim()}`,
      `Parent Phone: ${values.parentPhone.trim()}`,
    ].join('\n');

    const whatsappUrl = buildWhatsAppUrl(message);
    setSubmittedUrl(whatsappUrl);
    setSubmittedSummary(
      `${values.studentName.trim()} · ${values.studentClass} · ${values.subject.trim()}`
    );

    // Trigger WhatsApp via an anchor element instead of window.open
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedUrl(null);
    setSubmittedSummary(null);
  }

  if (submittedUrl) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-navy-900" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-bold text-navy-900">Your enquiry is ready for WhatsApp</h3>
            <p className="mt-2 text-base leading-relaxed text-slate-600">
              Tap the button below if WhatsApp did not open automatically on your device.
            </p>
            {submittedSummary && (
              <p className="mt-3 text-sm font-medium text-navy-900">{submittedSummary}</p>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-sun-300 px-6 py-3 text-base font-bold text-navy-950 whitespace-nowrap transition-colors hover:bg-sun-400"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>Open WhatsApp</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-navy-900 whitespace-nowrap transition-colors hover:bg-navy-50"
          >
            Edit or Send Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div className="space-y-5">
        <div>
          <label htmlFor="student-name" className="block text-sm font-semibold text-navy-900">
            Student Name
          </label>
          <input
            id="student-name"
            name="studentName"
            type="text"
            autoComplete="name"
            placeholder="Enter student's full name"
            value={values.studentName}
            onChange={(e) => updateField('studentName', e.target.value)}
            aria-invalid={Boolean(errors.studentName)}
            aria-describedby={errors.studentName ? 'student-name-error' : undefined}
            className="mt-1.5 block min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-navy-900 placeholder:text-slate-400 transition-colors focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-sun-300"
          />
          {errors.studentName && (
            <p id="student-name-error" role="alert" className="mt-1.5 text-sm font-medium text-red-700">
              {errors.studentName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="student-class" className="block text-sm font-semibold text-navy-900">
            Class
          </label>
          <select
            id="student-class"
            name="studentClass"
            value={values.studentClass}
            onChange={(e) => updateField('studentClass', e.target.value)}
            aria-invalid={Boolean(errors.studentClass)}
            aria-describedby={errors.studentClass ? 'student-class-error' : undefined}
            className="mt-1.5 block min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-navy-900 transition-colors focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-sun-300"
          >
            <option value="">Select class</option>
            {CLASS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.studentClass && (
            <p id="student-class-error" role="alert" className="mt-1.5 text-sm font-medium text-red-700">
              {errors.studentClass}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-semibold text-navy-900">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="e.g., Maths, Science, Accounts"
            value={values.subject}
            onChange={(e) => updateField('subject', e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'subject-error' : undefined}
            className="mt-1.5 block min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-navy-900 placeholder:text-slate-400 transition-colors focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-sun-300"
          />
          {errors.subject && (
            <p id="subject-error" role="alert" className="mt-1.5 text-sm font-medium text-red-700">
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="parent-phone" className="block text-sm font-semibold text-navy-900">
            Parent Phone Number
          </label>
          <input
            id="parent-phone"
            name="parentPhone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="e.g., 98454 56335"
            value={values.parentPhone}
            onChange={(e) => updateField('parentPhone', e.target.value)}
            aria-invalid={Boolean(errors.parentPhone)}
            aria-describedby={errors.parentPhone ? 'parent-phone-error' : undefined}
            className="mt-1.5 block min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-navy-900 tabular-nums placeholder:text-slate-400 transition-colors focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-sun-300"
          />
          {errors.parentPhone && (
            <p id="parent-phone-error" role="alert" className="mt-1.5 text-sm font-medium text-red-700">
              {errors.parentPhone}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-800"
      >
        <MessageCircle className="h-5 w-5 text-sun-300" aria-hidden="true" />
        <span>Send Enquiry on WhatsApp</span>
      </button>

      <p className="mt-3 text-center text-sm text-slate-600">
        Opens WhatsApp with your details pre-filled for {CENTRE_INFO.phoneDisplay}.
      </p>
    </form>
  );
}
