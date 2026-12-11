"use server";

import { revalidatePath } from "next/cache";

import { getDb } from "@/db";
import { requestAppointment } from "@/db/mutations";
import { getClinic } from "@/db/queries";
import type { BookingState } from "@/lib/form-state";
import { formatTime } from "@/lib/utils";

const MESSAGES = {
  en: {
    firstName: "First name is required.",
    lastName: "Last name is required.",
    contact: "Add a phone number or an email so we can confirm.",
    email: "Enter a valid email address.",
    date: "Choose a preferred date.",
    time: "Choose a preferred time.",
    incomplete: "Please complete the highlighted fields.",
    noCalendar: "The clinic has not finished setting up its calendar. Please call us to book instead.",
    received: "Request received.",
    checkup: "General check-up",
    past: "That time has already passed — choose a later slot.",
    failed: "We could not submit the request. Please call the clinic and we will book you in.",
  },
  ar: {
    firstName: "الاسم الأول مطلوب.",
    lastName: "اسم العائلة مطلوب.",
    contact: "أضف رقم جوال أو بريداً إلكترونياً حتى نتمكن من تأكيد الموعد.",
    email: "أدخل بريداً إلكترونياً صحيحاً.",
    date: "اختر اليوم المناسب.",
    time: "اختر الوقت المناسب.",
    incomplete: "يرجى إكمال الحقول المحددة.",
    noCalendar: "لم تنتهِ العيادة من إعداد التقويم بعد. يرجى الاتصال بنا للحجز.",
    received: "استلمنا طلبك.",
    checkup: "فحص عام",
    past: "هذا الوقت مضى — اختر موعداً لاحقاً.",
    failed: "تعذّر إرسال الطلب. يرجى الاتصال بالعيادة وسنحجز لك موعداً.",
  },
} as const;

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^\d{2}:\d{2}$/;

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function bookAppointmentAction(
  _prevState: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const firstName = text(formData, "firstName");
  const lastName = text(formData, "lastName");
  const email = text(formData, "email");
  const phone = text(formData, "phone");
  const preferredDate = text(formData, "preferredDate");
  const preferredTime = text(formData, "preferredTime");
  const treatmentTypeId = text(formData, "treatmentTypeId");
  const notes = text(formData, "notes");
  const lang = text(formData, "locale") === "ar" ? "ar" : "en";
  const m = MESSAGES[lang];
  const dateLocale = lang === "ar" ? "ar-PS-u-nu-latn" : "en-GB";

  const errors: Record<string, string> = {};
  if (!firstName) errors.firstName = m.firstName;
  if (!lastName) errors.lastName = m.lastName;
  if (!email && !phone) {
    errors.phone = m.contact;
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = m.email;
  }
  if (!preferredDate || !DATE_PATTERN.test(preferredDate)) {
    errors.preferredDate = m.date;
  }
  if (!preferredTime || !TIME_PATTERN.test(preferredTime)) {
    errors.preferredTime = m.time;
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: m.incomplete, errors };
  }

  try {
    const clinic = await getClinic();
    if (!clinic) {
      return {
        status: "error",
        message: m.noCalendar,
      };
    }

    const result = await requestAppointment(getDb(), clinic.id, {
      firstName,
      lastName,
      email: email || null,
      phone: phone || null,
      treatmentTypeId: treatmentTypeId || null,
      preferredDate,
      preferredTime,
      notes: notes || null,
      timeZone: clinic.timezone,
    });

    revalidatePath("/clinic");
    revalidatePath("/clinic/appointments");
    revalidatePath("/clinic/patients");

    return {
      status: "success",
      message: m.received,
      confirmation: {
        patientName: `${firstName} ${lastName}`,
        date: new Intl.DateTimeFormat(dateLocale, {
          weekday: "long",
          day: "numeric",
          month: "long",
          timeZone: clinic.timezone,
        }).format(result.startsAt),
        time: formatTime(result.startsAt, clinic.timezone),
        treatment: result.treatmentName ?? m.checkup,
      },
    };
  } catch (error) {
    console.error("bookAppointmentAction failed", error);
    const message =
      error instanceof Error && error.message.includes("future")
        ? m.past
        : m.failed;

    return { status: "error", message };
  }
}
