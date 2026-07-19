"use client";

import { FormEvent, useMemo, useState } from "react";
import { Send } from "lucide-react";
import { submitBookingInquiry, type BookingSubmission } from "@/app/actions/booking";
import { useLanguage } from "@/context/LanguageContext";

type Errors = Partial<Record<keyof BookingSubmission | "form", string>>;

const initialForm: BookingSubmission & { website: string } = {
  name: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  guestCount: "",
  location: "",
  serviceTime: "",
  details: "",
  website: "",
};

export function BookingForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const eventOptions = useMemo(() => t.book.eventTypes, [t.book.eventTypes]);

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined, form: undefined }));
    setSuccess(false);
  }

  function validate() {
    const nextErrors: Errors = {};
    const requiredFields: (keyof BookingSubmission)[] = [
      "name",
      "email",
      "phone",
      "eventType",
      "eventDate",
      "guestCount",
      "location",
      "serviceTime",
    ];

    requiredFields.forEach((field) => {
      if (!form[field].trim()) nextErrors[field] = t.book.errors.required;
    });
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = t.book.errors.email;
    }
    if (form.phone && form.phone.replace(/\D/g, "").length < 10) {
      nextErrors.phone = t.book.errors.phone;
    }
    if (form.guestCount && Number(form.guestCount) < 1) {
      nextErrors.guestCount = t.book.errors.guestCount;
    }
    if (form.website) {
      nextErrors.form = t.book.errors.spam;
    }
    return nextErrors;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) {
      setErrors({ form: t.book.errors.duplicate });
      return;
    }
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSuccess(false);
    const submission = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      eventType: form.eventType,
      eventDate: form.eventDate,
      guestCount: form.guestCount,
      location: form.location,
      serviceTime: form.serviceTime,
      details: form.details,
    };
    const result = await submitBookingInquiry(submission);
    setSubmitting(false);

    if (result.ok) {
      setForm(initialForm);
      setErrors({});
      setSuccess(true);
    }
  }

  const fields: { key: keyof BookingSubmission; type?: string; required?: boolean }[] = [
    { key: "name", required: true },
    { key: "email", type: "email", required: true },
    { key: "phone", type: "tel", required: true },
    { key: "eventDate", type: "date", required: true },
    { key: "guestCount", type: "number", required: true },
    { key: "location", required: true },
    { key: "serviceTime", required: true },
  ];

  return (
    <form onSubmit={onSubmit} className="poster-panel space-y-5" noValidate>
      <h2 className="font-display text-3xl font-black uppercase text-cream">{t.book.formTitle}</h2>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => updateField("website", event.target.value)} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <FieldShell
            key={field.key}
            id={field.key}
            label={t.book.fields[field.key]}
            error={errors[field.key]}
            required={field.required}
          >
            <input
              id={field.key}
              name={field.key}
              type={field.type ?? "text"}
              min={field.key === "guestCount" ? 1 : undefined}
              value={form[field.key]}
              onChange={(event) => updateField(field.key, event.target.value)}
              aria-invalid={Boolean(errors[field.key])}
              aria-describedby={errors[field.key] ? `${field.key}-error` : undefined}
              className="form-input"
            />
          </FieldShell>
        ))}
        <FieldShell id="eventType" label={t.book.fields.eventType} error={errors.eventType} required>
          <select
            id="eventType"
            name="eventType"
            value={form.eventType}
            onChange={(event) => updateField("eventType", event.target.value)}
            aria-invalid={Boolean(errors.eventType)}
            aria-describedby={errors.eventType ? "eventType-error" : undefined}
            className="form-input"
          >
            <option value="">{t.book.placeholders.eventType}</option>
            {eventOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FieldShell>
      </div>
      <FieldShell id="details" label={t.book.fields.details} error={errors.details}>
        <textarea
          id="details"
          name="details"
          value={form.details}
          onChange={(event) => updateField("details", event.target.value)}
          placeholder={t.book.placeholders.details}
          rows={5}
          className="form-input resize-y"
        />
      </FieldShell>
      <div aria-live="polite" className="min-h-6">
        {errors.form ? <p className="font-bold text-yellow">{errors.form}</p> : null}
        {success ? <p className="border-2 border-teal bg-teal/15 p-4 font-bold text-cream">{t.book.success}</p> : null}
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 border-2 border-ink bg-cream px-5 py-3 font-black uppercase text-ink transition hover:bg-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        <Send className="h-5 w-5" aria-hidden="true" />
        {submitting ? t.book.submitting : t.book.submit}
      </button>
    </form>
  );
}

function FieldShell({
  id,
  label,
  error,
  required,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-bold text-cream">
        {label}
        {required ? <span className="text-yellow"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm font-bold text-yellow" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
