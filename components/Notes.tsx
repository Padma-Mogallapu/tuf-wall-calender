"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";

export default function Notes({ startDate, endDate }: any) {
  const [note, setNote] = useState("");

  const noteKey = startDate && endDate ? `calendar-note-${format(startDate, "yyyy-MM-dd")}-${format(endDate, "yyyy-MM-dd")}` : "calendar-note";

  useEffect(() => {
    const saved = localStorage.getItem(noteKey);
    if (saved) setNote(saved);
  }, [noteKey]);

  const saveNote = () => {
    localStorage.setItem(noteKey, note);
  };

  return (
    <div className="mt-4">
      <h3 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">Notes</h3>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        onBlur={saveNote}
        className="w-full border rounded-lg p-2 h-24 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
        placeholder="Write notes for selected dates..."
      />
    </div>
  );
}