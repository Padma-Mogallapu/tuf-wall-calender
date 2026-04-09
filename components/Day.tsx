import { format } from "date-fns";

export default function Day({
  day,
  onClick,
  isStart,
  isEnd,
  isInRange,
  isToday,
}: any) {
  return (
    <div
      onClick={onClick}
      className={`p-2 text-center rounded-lg cursor-pointer transition 
      ${isStart || isEnd ? "bg-blue-600 text-white" : ""}
      ${isInRange ? "bg-blue-200 dark:bg-blue-700" : ""}
      ${isToday ? "bg-yellow-200 dark:bg-yellow-600 font-bold" : ""}
      hover:bg-blue-100 dark:hover:bg-blue-800`}
    >
      {format(day, "d")}
    </div>
  );
}