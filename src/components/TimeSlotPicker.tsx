"use client";

const slots = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
];

function formatSlot(t: string) {
  const [h] = t.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:00 ${period}`;
}

export default function TimeSlotPicker({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (time: string) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
      {slots.map((slot) => (
        <button
          type="button"
          key={slot}
          onClick={() => onSelect(slot)}
          className={`focus-ring rounded-xl border py-2.5 text-xs font-semibold transition-colors ${
            selected === slot
              ? "border-zest bg-zest text-white"
              : "border-pine/15 bg-paper text-ink/70 hover:border-zest/50 hover:bg-mist"
          }`}
        >
          {formatSlot(slot)}
        </button>
      ))}
    </div>
  );
}
