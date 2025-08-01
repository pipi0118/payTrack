import React from "react";

interface WorkSettingsProps {
  workStartTime: string;
  setWorkStartTime: (value: string) => void;
  workEndTime: string;
  setWorkEndTime: (value: string) => void;
  breakMinutes: number;
  setBreakMinutes: (value: number) => void;
  payDay: number;
  setPayDay: (value: number) => void;
  weekendPayStrategy: "advance" | "delay" | "same";
  setWeekendPayStrategy: (value: "advance" | "delay" | "same") => void;
  workSchedule: "double" | "single" | "bigWeek" | "smallWeek";
  setWorkSchedule: (
    value: "double" | "single" | "bigWeek" | "smallWeek"
  ) => void;
}

export const WorkSettings: React.FC<WorkSettingsProps> = ({
  workStartTime,
  setWorkStartTime,
  workEndTime,
  setWorkEndTime,
  breakMinutes,
  setBreakMinutes,
  payDay,
  setPayDay,
  weekendPayStrategy,
  setWeekendPayStrategy,
  workSchedule,
  setWorkSchedule,
}) => {
  return (
    <>
      {/* 工作时间设置 */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            上班时间
          </label>
          <input
            value={workStartTime}
            onChange={(e) => setWorkStartTime(e.target.value)}
            type="time"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            下班时间
          </label>
          <input
            value={workEndTime}
            onChange={(e) => setWorkEndTime(e.target.value)}
            type="time"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
          />
        </div>
      </div>

      {/* 休息时间和发薪日设置 */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            午休时间 (分钟)
          </label>
          <input
            value={breakMinutes}
            onChange={(e) => setBreakMinutes(Number(e.target.value))}
            type="number"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            发薪日 (每月几号)
          </label>
          <input
            value={payDay}
            onChange={(e) => setPayDay(Number(e.target.value))}
            type="number"
            min="1"
            max="31"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
          />
        </div>
      </div>

      {/* 工作制度设置 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          工作制度
          <span className="sub-text">(注：大小周第一次使用的时候选择即可)</span>
        </label>
        <div className="grid grid-cols-2 gap-2 mb-4">
          <button
            onClick={() => setWorkSchedule("double")}
            className={`p-2 rounded-md text-sm font-medium transition-colors ${
              workSchedule === "double"
                ? "bg-green-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <i className="fas fa-calendar-week mr-1"></i>
            双休
          </button>
          <button
            onClick={() => setWorkSchedule("single")}
            className={`p-2 rounded-md text-sm font-medium transition-colors ${
              workSchedule === "single"
                ? "bg-green-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <i className="fas fa-calendar-day mr-1"></i>
            单休
          </button>
          <button
            onClick={() => setWorkSchedule("bigWeek")}
            className={`p-2 rounded-md text-sm font-medium transition-colors ${
              workSchedule === "bigWeek"
                ? "bg-green-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <i className="fas fa-calendar-alt mr-1"></i>
            本周大周(双休)
          </button>
          <button
            onClick={() => setWorkSchedule("smallWeek")}
            className={`p-2 rounded-md text-sm font-medium transition-colors ${
              workSchedule === "smallWeek"
                ? "bg-green-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <i className="fas fa-calendar-check mr-1"></i>
            本周小周(单休)
          </button>
        </div>
      </div>

      {/* 节假日发薪策略设置 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          节假日发薪策略
        </label>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => setWeekendPayStrategy("advance")}
            className={`p-2 rounded-md text-sm font-medium transition-colors ${
              weekendPayStrategy === "advance"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <i className="fas fa-arrow-left mr-1"></i>
            提前到工作日
          </button>
          <button
            onClick={() => setWeekendPayStrategy("same")}
            className={`p-2 rounded-md text-sm font-medium transition-colors ${
              weekendPayStrategy === "same"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <i className="fas fa-minus mr-1"></i>
            保持原日期
          </button>
          <button
            onClick={() => setWeekendPayStrategy("delay")}
            className={`p-2 rounded-md text-sm font-medium transition-colors ${
              weekendPayStrategy === "delay"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <i className="fas fa-arrow-right mr-1"></i>
            延后到工作日
          </button>
        </div>
      </div>
    </>
  );
};
