import { NextResponse } from "next/server";
import { z } from "zod";

const bookingSchema = z.object({
  name: z.string().trim().min(2, "Вкажіть ваше ім'я"),
  phone: z.string().trim().min(7, "Вкажіть коректний номер телефону"),
  instagram: z.string().trim().optional(),
  service: z.string().trim().min(1, "Оберіть послугу"),
  master: z.string().trim().optional(),
  date: z.string().trim().min(1, "Оберіть дату"),
  time: z.string().trim().min(1, "Оберіть час"),
  comment: z.string().trim().optional(),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = bookingSchema.safeParse(body);

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      { success: false, message: firstIssue?.message ?? "Перевірте правильність заповнення форми." },
      { status: 400 }
    );
  }

  // TODO: підключити реальну інтеграцію (Telegram-бот, CRM або email-сервіс).
  // Наразі заявка лише валідується та підтверджується клієнту.
  console.info("[booking] new request:", parsed.data);

  return NextResponse.json({ success: true });
}
