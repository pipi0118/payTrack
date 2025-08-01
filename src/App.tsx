import React, { useEffect } from "react";
import { useSalaryCalculator } from "./hooks/useSalaryCalculator";
import { SalaryInput } from "./components/SalaryInput";
import { WorkSettings } from "./components/WorkSettings";
import { CalculationResults } from "./components/CalculationResults";
import { StatusMessages } from "./components/StatusMessages";

function App() {
  const {
    // 设置
    monthlySalary,
    setMonthlySalary,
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

    // 状态
    currentTime,
    isLoading,
    isHoliday,
    showSalaryInput,
    setShowSalaryInput,
    showSaveHint,

    // 计算结果
    workDaysThisMonth,
    todayWorkedTime,
    earnedThisMonth,
    earnedToday,
    daysUntilPayday,
    dailyWage,

    // 方法
    showSaveNotification,
  } = useSalaryCalculator();

  // 监听设置变更，显示保存提示（排除首次加载）
  const [isFirstLoad, setIsFirstLoad] = React.useState(true);

  useEffect(() => {
    if (isFirstLoad) {
      setIsFirstLoad(false);
      return;
    }
    showSaveNotification();
  }, [
    monthlySalary,
    workStartTime,
    workEndTime,
    breakMinutes,
    payDay,
    weekendPayStrategy,
    workSchedule,
  ]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 bg-gray-100">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <i className="fas fa-calculator mr-2"></i>工资工时计算器
        </h1>

        <div className="space-y-4">
          {/* 工资输入区域 */}
          <SalaryInput
            monthlySalary={monthlySalary}
            setMonthlySalary={setMonthlySalary}
            showSalaryInput={showSalaryInput}
            setShowSalaryInput={setShowSalaryInput}
          />

          {/* 工作时间设置 */}
          <WorkSettings
            workStartTime={workStartTime}
            setWorkStartTime={setWorkStartTime}
            workEndTime={workEndTime}
            setWorkEndTime={setWorkEndTime}
            breakMinutes={breakMinutes}
            setBreakMinutes={setBreakMinutes}
            payDay={payDay}
            setPayDay={setPayDay}
            weekendPayStrategy={weekendPayStrategy}
            setWeekendPayStrategy={setWeekendPayStrategy}
            workSchedule={workSchedule}
            setWorkSchedule={setWorkSchedule}
          />

          {/* 计算结果 */}
          <CalculationResults
            currentTime={currentTime}
            todayWorkedTime={todayWorkedTime}
            workDaysThisMonth={workDaysThisMonth}
            earnedThisMonth={earnedThisMonth}
            earnedToday={earnedToday}
            daysUntilPayday={daysUntilPayday}
            dailyWage={dailyWage}
          />

          {/* 状态消息 */}
          <StatusMessages isHoliday={isHoliday} showSaveHint={showSaveHint} />
        </div>
      </div>
    </div>
  );
}

export default App;
