export interface WorkSettings {
  monthlySalary: number;
  workStartTime: string;
  workEndTime: string;
  breakMinutes: number;
  payDay: number;
  weekendPayStrategy: "advance" | "delay" | "same"; // advance: 提前到周五, delay: 延后到周一, same: 保持原日期
  workSchedule: "double" | "single" | "bigWeek" | "smallWeek"; // double: 双休, single: 单休, bigWeek: 本周大周, smallWeek: 本周小周
}

export interface HolidayData {
  [key: string]: {
    holiday: boolean;
    date: string;
  };
}

export interface HolidayResponse {
  holiday: HolidayData;
}

export interface CalculationResult {
  currentTime: string;
  isHoliday: boolean;
  workDaysThisMonth: number;
  todayWorkedTime: string;
  earnedThisMonth: string;
  earnedToday: string;
  daysUntilPayday: number;
}
