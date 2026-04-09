"use client";

import { useState, useEffect } from "react";
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  isSameDay,
  isWithinInterval,
  addMonths,
  subMonths,
  isToday,
} from "date-fns";
import Day from "./Day";
import Notes from "./Notes";

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const days = eachDayOfInterval({
    start: startOfMonth(currentDate),
    end: endOfMonth(currentDate),
  });

  const handleSelect = (day: Date) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else {
      if (day < startDate) {
        setEndDate(startDate);
        setStartDate(day);
      } else {
        setEndDate(day);
      }
    }
  };

  const isInRange = (day: Date) => {
    if (startDate && endDate) {
      return isWithinInterval(day, { start: startDate, end: endDate });
    }
    return false;
  };

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  return (
    <div className="flex flex-col md:flex-row bg-white dark:bg-gray-800 shadow-2xl rounded-2xl overflow-hidden">

      {/* LEFT IMAGE PANEL */}
      <div className="md:w-1/2 h-60 md:h-auto relative">
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 right-0 bg-blue-600 text-white p-6 text-right">
          <h2 className="text-2xl font-bold">
            {format(currentDate, "yyyy")}
          </h2>
          <p className="uppercase">
            {format(currentDate, "MMMM")}
          </p>
        </div>
      </div>

      {/* RIGHT CALENDAR PANEL */}
      <div className="md:w-1/2 p-4">

        {/* DARK MODE TOGGLE */}
        <div className="flex justify-end mb-4">
          <button onClick={() => setDarkMode(!darkMode)} className="text-blue-600 dark:text-yellow-400">
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>

        {/* MONTH NAVIGATION */}
        <div className="flex justify-between items-center mb-4">
          <button onClick={prevMonth} className="text-blue-600 dark:text-blue-400 font-bold text-xl">&lt;</button>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{format(currentDate, "MMMM yyyy")}</h3>
          <button onClick={nextMonth} className="text-blue-600 dark:text-blue-400 font-bold text-xl">&gt;</button>
        </div>

        {/* WEEK HEADERS */}
        <div className="grid grid-cols-7 text-center font-semibold text-gray-500 dark:text-gray-400 mb-2">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* DAYS GRID */}
        <div className="grid grid-cols-7 gap-2">
          {days.map((day) => (
            <Day
              key={day.toString()}
              day={day}
              onClick={() => handleSelect(day)}
              isStart={startDate && isSameDay(day, startDate)}
              isEnd={endDate && isSameDay(day, endDate)}
              isInRange={isInRange(day)}
              isToday={isToday(day)}
            />
          ))}
        </div>

        {/* NOTES */}
        <Notes startDate={startDate} endDate={endDate} />
      </div>
    </div>
  );
}