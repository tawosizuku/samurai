import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, ".env") });
const DATA_PATH = join(__dirname, "data", "availability.json");

// コース名マッピング
const COURSE_NAMES = {
  1: "武道はじめて満喫コース",
  2: "武道×和文化体験コース",
  3: "長期１週間コース",
};

// Nodemailer transporter（Gmail SMTP）
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

/**
 * 予約確認メールを送信（非同期・失敗しても予約には影響しない）
 */
async function sendConfirmationEmail(booking) {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.warn("[Mail] GMAIL_USER / GMAIL_APP_PASSWORD が未設定のためメール送信をスキップ");
    return;
  }

  const courseName = COURSE_NAMES[booking.courseId] || `コース ${booking.courseId}`;
  const dateStr = booking.date; // "YYYY-MM-DD"

  const html = `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <div style="background: #2c3e2e; color: #d4af37; padding: 24px; text-align: center;">
        <h1 style="margin: 0; font-size: 22px;">SAMURAI SPIRIT</h1>
        <p style="margin: 4px 0 0; font-size: 13px; color: #ccc;">ご予約確認メール</p>
      </div>
      <div style="padding: 24px; background: #fafaf7; border: 1px solid #e0ddd5;">
        <p>${booking.name} 様</p>
        <p>この度はご予約いただき、誠にありがとうございます。<br>以下の内容でご予約を承りました。</p>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold; width: 120px;">予約ID</td>
            <td style="padding: 10px;">${booking.id}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">コース</td>
            <td style="padding: 10px;">${courseName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">日程</td>
            <td style="padding: 10px;">${dateStr}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">人数</td>
            <td style="padding: 10px;">${booking.guests}名</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold;">お名前</td>
            <td style="padding: 10px;">${booking.name}</td>
          </tr>
        </table>
        <p style="font-size: 13px; color: #888;">ご不明な点がございましたら、このメールにご返信ください。</p>
      </div>
      <div style="text-align: center; padding: 16px; font-size: 12px; color: #aaa;">
        &copy; SAMURAI SPIRIT
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `SAMURAI SPIRIT <${process.env.GMAIL_USER}>`,
      to: booking.email,
      subject: "【SAMURAI SPIRIT】ご予約ありがとうございます",
      html,
    });
    console.log(`[Mail] 確認メール送信完了 → ${booking.email}`);
  } catch (err) {
    console.error(`[Mail] 送信失敗 (${booking.email}):`, err.message);
  }

  // --- 管理者向け通知メール ---
  const adminHtml = `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <div style="background: #1a1a2e; color: #d4af37; padding: 24px; text-align: center;">
        <h1 style="margin: 0; font-size: 22px;">新規予約通知</h1>
        <p style="margin: 4px 0 0; font-size: 13px; color: #ccc;">SAMURAI SPIRIT 管理者向け</p>
      </div>
      <div style="padding: 24px; background: #fafaf7; border: 1px solid #e0ddd5;">
        <p>新しい予約が入りました。</p>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold; width: 120px;">予約ID</td>
            <td style="padding: 10px;">${booking.id}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">コース</td>
            <td style="padding: 10px;">${courseName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">日程</td>
            <td style="padding: 10px;">${dateStr}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">人数</td>
            <td style="padding: 10px;">${booking.guests}名</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">お名前</td>
            <td style="padding: 10px;">${booking.name}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">メール</td>
            <td style="padding: 10px;">${booking.email}</td>
          </tr>
          ${booking.phone ? `<tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">電話番号</td>
            <td style="padding: 10px;">${booking.phone}</td>
          </tr>` : ""}
          ${booking.sim ? `<tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">eSIM</td>
            <td style="padding: 10px;">${booking.sim}</td>
          </tr>` : ""}
          ${booking.note ? `<tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">備考</td>
            <td style="padding: 10px;">${booking.note}</td>
          </tr>` : ""}
          <tr>
            <td style="padding: 10px; font-weight: bold;">予約日時</td>
            <td style="padding: 10px;">${booking.createdAt}</td>
          </tr>
        </table>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `SAMURAI SPIRIT <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      subject: `【管理】新規予約: ${booking.name}様 - ${courseName}`,
      html: adminHtml,
    });
    console.log(`[Mail] 管理者通知メール送信完了`);
  } catch (err) {
    console.error(`[Mail] 管理者通知送信失敗:`, err.message);
  }
}

const app = express();
app.use(cors());
app.use(express.json());

/** JSONデータの読み込み */
function loadData() {
  return JSON.parse(readFileSync(DATA_PATH, "utf-8"));
}

/** JSONデータの書き込み */
function saveData(data) {
  writeFileSync(DATA_PATH, JSON.stringify(data, null, 2) + "\n", "utf-8");
}

/**
 * GET /api/availability/:courseId/:year/:month
 * 指定コース・年月の空き状況を返す
 * month は 0始まり（フロントに合わせる）
 */
app.get("/api/availability/:courseId/:year/:month", (req, res) => {
  const courseId = req.params.courseId;
  const year = parseInt(req.params.year, 10);
  const month = parseInt(req.params.month, 10); // 0始まり

  const data = loadData();
  const course = data.courses[courseId];
  if (!course) {
    return res.status(404).json({ error: "Course not found" });
  }

  const capacity = course.capacity;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // この月・コースの予約を日ごとに集計
  const guestsByDay = {};
  for (const booking of data.bookings) {
    if (String(booking.courseId) !== String(courseId)) continue;
    const d = new Date(booking.date);
    if (d.getFullYear() === year && d.getMonth() === month) {
      const day = d.getDate();
      guestsByDay[day] = (guestsByDay[day] || 0) + booking.guests;
    }
  }

  // 日ごとの空き状況を算出
  const availabilityMap = {};
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);

    if (date < today) {
      availabilityMap[day] = { status: "past", remaining: 0 };
      continue;
    }

    const booked = guestsByDay[day] || 0;
    const remaining = Math.max(0, capacity - booked);

    let status;
    if (remaining === 0) {
      status = "full";
    } else if (booked >= 7) {
      status = "limited";
    } else {
      status = "available";
    }

    availabilityMap[day] = { status, remaining };
  }

  res.json(availabilityMap);
});

/**
 * POST /api/bookings
 * 新規予約を保存
 */
app.post("/api/bookings", (req, res) => {
  const { courseId, date, name, email, guests, phone, note, sim } = req.body;

  if (!courseId || !date || !name || !email || !guests) {
    return res.status(400).json({ error: "Missing required fields: courseId, date, name, email, guests" });
  }

  const data = loadData();
  const course = data.courses[String(courseId)];
  if (!course) {
    return res.status(404).json({ error: "Course not found" });
  }

  // 空き確認
  const d = new Date(date);
  const dayBookings = data.bookings.filter(
    (b) => String(b.courseId) === String(courseId) && b.date === date
  );
  const totalBooked = dayBookings.reduce((sum, b) => sum + b.guests, 0);
  const remaining = course.capacity - totalBooked;

  if (guests > remaining) {
    return res.status(409).json({
      error: "Not enough capacity",
      remaining,
    });
  }

  const booking = {
    id: Date.now().toString(36).toUpperCase(),
    courseId: Number(courseId),
    date,
    name,
    email,
    guests: Number(guests),
    ...(phone && { phone }),
    ...(note && { note }),
    ...(sim && sim !== "none" && { sim }),
    createdAt: new Date().toISOString(),
  };

  data.bookings.push(booking);
  saveData(data);

  // 確認メールを非同期送信（失敗しても予約は成功）
  sendConfirmationEmail(booking);

  res.status(201).json(booking);
});

/**
 * GET /api/bookings
 * 予約一覧取得（管理用）
 */
app.get("/api/bookings", (_req, res) => {
  const data = loadData();
  res.json(data.bookings);
});

/**
 * POST /api/inquiry
 * お問い合わせメール送信
 */
app.post("/api/inquiry", async (req, res) => {
  const { name, email, phone, details } = req.body;

  if (!name || !email || !details) {
    return res.status(400).json({ error: "Missing required fields: name, email, details" });
  }

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.warn("[Mail] GMAIL_USER / GMAIL_APP_PASSWORD が未設定のためメール送信をスキップ");
    return res.json({ ok: true, skipped: true });
  }

  const html = `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <div style="background: #3f415b; color: #fff; padding: 24px; text-align: center;">
        <h1 style="margin: 0; font-size: 22px;">SAMURAI SPIRIT</h1>
        <p style="margin: 4px 0 0; font-size: 13px; color: #ccc;">お問い合わせ</p>
      </div>
      <div style="padding: 24px; background: #fafaf7; border: 1px solid #e0ddd5;">
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold; width: 120px;">お名前</td>
            <td style="padding: 10px;">${name}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">メール</td>
            <td style="padding: 10px;">${email}</td>
          </tr>
          ${phone ? `<tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">電話番号</td>
            <td style="padding: 10px;">${phone}</td>
          </tr>` : ""}
          <tr>
            <td style="padding: 10px; font-weight: bold; vertical-align: top;">内容</td>
            <td style="padding: 10px; white-space: pre-wrap;">${details}</td>
          </tr>
        </table>
      </div>
    </div>
  `;

  const confirmHtml = `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <div style="background: #3f415b; color: #fff; padding: 24px; text-align: center;">
        <h1 style="margin: 0; font-size: 22px;">SAMURAI SPIRIT</h1>
        <p style="margin: 4px 0 0; font-size: 13px; color: #ccc;">お問い合わせありがとうございます</p>
      </div>
      <div style="padding: 24px; background: #fafaf7; border: 1px solid #e0ddd5;">
        <p>${name} 様</p>
        <p>この度はお問い合わせいただきありがとうございます。<br>以下の内容で承りました。担当者より改めてご連絡いたします。</p>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold; width: 120px;">お名前</td>
            <td style="padding: 10px;">${name}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">メール</td>
            <td style="padding: 10px;">${email}</td>
          </tr>
          ${phone ? `<tr style="border-bottom: 1px solid #e0ddd5;">
            <td style="padding: 10px; font-weight: bold;">電話番号</td>
            <td style="padding: 10px;">${phone}</td>
          </tr>` : ""}
          <tr>
            <td style="padding: 10px; font-weight: bold; vertical-align: top;">内容</td>
            <td style="padding: 10px; white-space: pre-wrap;">${details}</td>
          </tr>
        </table>
        <p style="font-size: 12px; color: #888;">※このメールは自動送信されています。お心当たりのない場合はお手数ですが破棄してください。</p>
      </div>
    </div>
  `;

  try {
    // 管理者宛て
    await transporter.sendMail({
      from: `SAMURAI SPIRIT <${process.env.GMAIL_USER}>`,
      to: "s2321010@s.do-johodai.ac.jp",
      replyTo: email,
      subject: `【SAMURAI SPIRIT】お問い合わせ: ${name}様`,
      html,
    });

    // 送信者への確認メール
    await transporter.sendMail({
      from: `SAMURAI SPIRIT <${process.env.GMAIL_USER}>`,
      to: email,
      subject: `【SAMURAI SPIRIT】お問い合わせを受け付けました`,
      html: confirmHtml,
    });

    console.log(`[Mail] お問い合わせメール送信完了: ${name} (確認メール: ${email})`);
    res.json({ ok: true });
  } catch (err) {
    console.error(`[Mail] お問い合わせメール送信失敗:`, err.message);
    res.status(500).json({ error: "メール送信に失敗しました" });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
