import { useState, useEffect } from "react";
import { MONTHS_JP, WEEKDAYS } from "../data/constants";
import { getAvailability } from "../utils/availability";

export default function Calendar({ tourId, selectedDate, onSelect }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [availability, setAvailability] = useState({});
  const [loading, setLoading] = useState(false);

  // APIから空き状況を取得
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getAvailability(tourId, viewYear, viewMonth)
      .then((data) => {
        if (!cancelled) setAvailability(data);
      })
      .catch((err) => {
        console.error("Failed to load availability:", err);
        if (!cancelled) setAvailability({});
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [tourId, viewYear, viewMonth]);

  // カレンダーの基本値
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  // 月送りナビ
  const goToPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  // 状態判定
  const isPastMonth =
    viewYear < today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth < today.getMonth());

  const isSelected = (day) =>
    selectedDate &&
    selectedDate.getFullYear() === viewYear &&
    selectedDate.getMonth() === viewMonth &&
    selectedDate.getDate() === day;

  const isToday = (day) =>
    day === today.getDate() &&
    viewMonth === today.getMonth() &&
    viewYear === today.getFullYear();

  // 日セルのクラス名を組み立てる
  const getDayClassName = (day) => {
    const info = availability[day];
    const classes = ["c-calendar_day"];
    if (info?.status === "past") classes.push("--past");
    if (info?.status === "full") classes.push("--full");
    if (isSelected(day)) classes.push("--selected");
    else if (isToday(day)) classes.push("--today");
    return classes.join(" ");
  };

  // 日付数字のクラス名
  const getDayNumClassName = (day) => {
    const info = availability[day];
    const dayOfWeek = new Date(viewYear, viewMonth, day).getDay();
    const classes = ["c-calendar_dayNum"];
    if (isSelected(day)) classes.push("--selected");
    else if (info?.status === "full") classes.push("--full");
    else if (dayOfWeek === 0) classes.push("--sun");
    else if (dayOfWeek === 6) classes.push("--sat");
    return classes.join(" ");
  };

  // 空き状況ドットのクラス名
  const getDotClassName = (day) => {
    const info = availability[day];
    const classes = ["c-calendar_dayDot"];
    if (isSelected(day)) classes.push("--selected");
    else if (info?.status === "full") classes.push("--full");
    else if (info?.status === "limited") classes.push("--limited");
    else classes.push("--available");
    return classes.join(" ");
  };

  // 日セルクリック
  const handleDayClick = (day) => {
    const info = availability[day];
    if (info?.status !== "past" && info?.status !== "full") {
      onSelect(new Date(viewYear, viewMonth, day));
    }
  };

  return (
    <div className="c-calendar">
      {/* 月ナビゲーション */}
      <div className="c-calendar_header">
        <button
          className="c-calendar_navBtn"
          onClick={goToPrevMonth}
          disabled={isPastMonth}
        >
          ◀
        </button>
        <div className="c-calendar_monthLabel">
          {viewYear}年 {MONTHS_JP[viewMonth]}
        </div>
        <button className="c-calendar_navBtn" onClick={goToNextMonth}>
          ▶
        </button>
      </div>

      {/* 曜日ヘッダー */}
      <div className="c-calendar_weekRow">
        {WEEKDAYS.map((weekday) => {
          const weekdayClass =
            weekday === "日"
              ? "c-calendar_weekday --sun"
              : weekday === "土"
                ? "c-calendar_weekday --sat"
                : "c-calendar_weekday";
          return (
            <div key={weekday} className={weekdayClass}>
              {weekday}
            </div>
          );
        })}
      </div>

      {/* 日付グリッド */}
      <div className="c-calendar_grid">
        {/* 月初の空白セル */}
        {Array(firstDayOfWeek)
          .fill(null)
          .map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

        {/* 日付セル */}
        {loading ? (
          <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "2rem", opacity: 0.6 }}>
            読み込み中...
          </div>
        ) : (
          Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const info = availability[day];
            const isPast = info?.status === "past";

            return (
              <div
                key={day}
                className={getDayClassName(day)}
                onClick={() => handleDayClick(day)}
              >
                <span className={getDayNumClassName(day)}>{day}</span>
                {!isPast && <div className={getDotClassName(day)} />}
              </div>
            );
          })
        )}
      </div>

      {/* 凡例 */}
      <div className="c-calendar_legend">
        {[
          ["--available", "空きあり"],
          ["--limited", "残りわずか"],
          ["--full", "満席"],
        ].map(([dotClass, label]) => (
          <div key={label} className="c-calendar_legendItem">
            <div className={`c-calendar_legendDot c-calendar_dayDot ${dotClass}`} />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
