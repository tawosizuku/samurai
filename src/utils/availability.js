/**
 * 指定ツアー・年月の空き状況をAPIから取得する
 * @param {number} tourId - ツアーID
 * @param {number} year   - 年
 * @param {number} month  - 月（0始まり）
 * @returns {Promise<Object>} 日付をキーとした空き状況マップ
 */
export async function getAvailability(tourId, year, month) {
  const res = await fetch(`/api/availability/${tourId}/${year}/${month}`);
  if (!res.ok) throw new Error("Failed to fetch availability");
  const text = await res.text();
  if (!text || text.trimStart().startsWith("<")) return {};
  return JSON.parse(text);
}

/**
 * 予約を送信する
 * @param {Object} booking - 予約データ
 * @returns {Promise<Object>} 作成された予約
 */
export async function createBooking(booking) {
  const res = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking),
  });
  const text = await res.text();
  if (!text || text.trimStart().startsWith("<")) {
    throw new Error("APIサーバーに接続できません");
  }
  const data = JSON.parse(text);
  if (!res.ok) {
    throw new Error(data.error || "Booking failed");
  }
  return data;
}

/**
 * 日付を "YYYY/M/D" 形式の文字列に変換する
 * @param {Date|null} date - 変換する日付
 * @returns {string} フォーマット済みの日付文字列（nullの場合は空文字列）
 */
export function formatDate(date) {
  if (!date) return "";
  return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`;
}
