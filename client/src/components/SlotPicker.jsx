import React from "react";
import { Calendar as CalendarIcon, Clock } from "lucide-react";

const formatDateStr = (dateObj) => {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

// Helper to format display date (e.g., "Sat, Jul 25")
const formatDisplayDate = (dateObj) => {
  return dateObj.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

const SlotPicker = ({
  selectedDate,
  onSelectDate,
  slots = [],
  selectedSlot,
  onSelectSlot,
  loading = false,
}) => {
  // Generate next 14 days
  const dateStrip = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      dateStr: formatDateStr(d),
      display: formatDisplayDate(d),
      dayName: d.toLocaleDateString("en-US", { weekday: "short" }),
      dayNum: d.getDate(),
      monthName: d.toLocaleDateString("en-US", { month: "short" }),
    };
  });

  return (
    <div className="space-y-8">
      {/* 1. Horizontal Scrollable Date Strip */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <CalendarIcon size={20} className="text-neonGreen" />
          <h3 className="font-display text-xl tracking-wide uppercase text-white">
            Select Date (Next 14 Days)
          </h3>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-4 pt-1 scrollbar-thin scrollbar-thumb-neonGreen">
          {dateStrip.map((item) => {
            const isSelected = selectedDate === item.dateStr;
            return (
              <button
                key={item.dateStr}
                onClick={() => onSelectDate(item.dateStr)}
                className={`min-w-[90px] p-3 rounded-xl border-2 flex flex-col items-center justify-center transition-all shrink-0 ${
                  isSelected
                    ? "bg-neonGreen text-arenaBlack border-neonGreen shadow-glow font-bold scale-105"
                    : "bg-arenaDarkGrey text-gray-300 border-arenaMediumGrey hover:border-neonGreen/60"
                }`}
              >
                <span className="text-xs uppercase font-medium tracking-wider">{item.dayName}</span>
                <span className="font-display text-2xl my-0.5 tabular-nums">{item.dayNum}</span>
                <span className="text-[10px] uppercase font-mono">{item.monthName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Time Slot Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Clock size={20} className="text-neonGreen" />
            <h3 className="font-display text-xl tracking-wide uppercase text-white">
              Available Time Slots
            </h3>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm border border-neonGreen bg-transparent"></div>
              <span className="text-gray-300">Available</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm bg-neonGreen"></div>
              <span className="text-gray-300">Selected</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm bg-arenaMediumGrey border border-gray-600"></div>
              <span className="text-gray-500">Booked/Full</span>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center text-gray-400 bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey animate-pulse">
            Loading available slots for date...
          </div>
        ) : slots.length === 0 ? (
          <div className="p-12 text-center bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey">
            <p className="text-gray-300 font-medium">
              No slots left for this date — try tomorrow or pick another sport.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {slots.map((slot) => {
              const isBookedOrBlocked = slot.isBooked || slot.isBlocked;
              const isSelected = selectedSlot && selectedSlot._id === slot._id;

              return (
                <button
                  key={slot._id}
                  disabled={isBookedOrBlocked}
                  onClick={() => onSelectSlot(slot)}
                  className={`py-3 px-2 rounded-lg font-mono text-sm tracking-wider tabular-nums transition-all border ${
                    isBookedOrBlocked
                      ? "bg-arenaMediumGrey/50 border-gray-700 text-gray-500 cursor-not-allowed line-through"
                      : isSelected
                      ? "bg-neonGreen text-arenaBlack font-bold border-neonGreen shadow-glow scale-105 floodlight-glow"
                      : "bg-arenaDarkGrey border-neonGreen text-neonGreen hover:bg-neonGreen/10 hover:shadow-glow"
                  }`}
                >
                  {slot.startTime} - {slot.endTime}
                  {slot.isBlocked && <span className="block text-[10px] text-red-400 font-sans">Maintenance</span>}
                  {slot.isBooked && <span className="block text-[10px] text-gray-400 font-sans">Booked</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default SlotPicker;
