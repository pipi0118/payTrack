import React, { useState } from "react";

interface CalculationResultsProps {
  currentTime: string;
  todayWorkedTime: string;
  workDaysThisMonth: number;
  earnedThisMonth: string;
  earnedToday: string;
  daysUntilPayday: number;
  dailyWage: string;
}

export const CalculationResults: React.FC<CalculationResultsProps> = ({
  currentTime,
  todayWorkedTime,
  workDaysThisMonth,
  earnedThisMonth,
  earnedToday,
  daysUntilPayday,
  dailyWage,
}) => {
  const [showEarned, setShowEarned] = useState(false);
  const [showTodayEarned, setShowTodayEarned] = useState(false);
  const [showDailyWage, setShowDailyWage] = useState(false);
  return (
    <div className="mt-6 p-4 bg-blue-50 rounded-lg">
      <div className="grid grid-cols-1 gap-3">
        <div className="flex justify-between items-center">
          <span className="text-gray-700">
            <i className="far fa-clock mr-1"></i>当前时间:
          </span>
          <span className="font-medium">{currentTime}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">
            <i className="fas fa-business-time mr-1"></i>今日已工作:
          </span>
          <span className="font-medium">{todayWorkedTime}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">
            <i className="far fa-calendar-alt mr-1"></i>本月工作日:
          </span>
          <span className="font-medium">{workDaysThisMonth} 天</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">
            <i className="fas fa-coins mr-1"></i>本月已赚:
          </span>
          <div className="flex items-center">
            <span className="font-medium text-blue-600 mr-2">
              {showEarned ? earnedThisMonth : "****"} 元
            </span>
            <button
              onMouseDown={() => setShowEarned(true)}
              onMouseUp={() => setShowEarned(false)}
              onMouseLeave={() => setShowEarned(false)}
              onTouchStart={() => setShowEarned(true)}
              onTouchEnd={() => setShowEarned(false)}
              className="w-6 h-6 bg-blue-500 hover:bg-blue-600 text-white rounded-full flex items-center justify-center text-xs transition-colors"
              title="按住查看"
            >
              <i className="fas fa-eye"></i>
            </button>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">
            <i className="fas fa-money-bill-wave mr-1"></i>今日已赚:
          </span>
          <div className="flex items-center">
            <span className="font-medium text-green-600 mr-2">
              {showTodayEarned ? earnedToday : "****"} 元
            </span>
            <button
              onMouseDown={() => setShowTodayEarned(true)}
              onMouseUp={() => setShowTodayEarned(false)}
              onMouseLeave={() => setShowTodayEarned(false)}
              onTouchStart={() => setShowTodayEarned(true)}
              onTouchEnd={() => setShowTodayEarned(false)}
              className="w-6 h-6 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center text-xs transition-colors"
              title="按住查看"
            >
              <i className="fas fa-eye"></i>
            </button>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">
            <i className="fas fa-yen-sign mr-1"></i>日薪:
          </span>
          <div className="flex items-center">
            <span className="font-medium text-orange-600 mr-2">
              {showDailyWage ? dailyWage : "****"} 元
            </span>
            <button
              onMouseDown={() => setShowDailyWage(true)}
              onMouseUp={() => setShowDailyWage(false)}
              onMouseLeave={() => setShowDailyWage(false)}
              onTouchStart={() => setShowDailyWage(true)}
              onTouchEnd={() => setShowDailyWage(false)}
              className="w-6 h-6 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center text-xs transition-colors"
              title="按住查看"
            >
              <i className="fas fa-eye"></i>
            </button>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-700">
            <i className="fas fa-calendar-day mr-1"></i>距离发薪日:
          </span>
          <span
            className={`font-medium ${
              daysUntilPayday <= 3 ? "text-red-500" : "text-purple-600"
            }`}
          >
            {daysUntilPayday} 天
            {daysUntilPayday <= 3 && (
              <span className="ml-1 animate-pulse">🎉</span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
};
