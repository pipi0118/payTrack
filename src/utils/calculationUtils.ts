import dayjs from "dayjs";
import weekOfYear from "dayjs/plugin/weekOfYear";

// 启用 weekOfYear 插件
dayjs.extend(weekOfYear);

// 辅助函数：判断是否为休息日或节假日
const isRestDayOrHoliday = (
  date: dayjs.Dayjs,
  holidays: string[],
  workSchedule: "double" | "single" | "bigWeek" | "smallWeek"
): boolean => {
  const dayOfWeek = date.day();
  const dateStr = date.format("YYYY-MM-DD");

  // 检查是否为法定节假日
  if (holidays.includes(dateStr)) {
    return true;
  }

  // 根据工作制度判断是否为休息日
  switch (workSchedule) {
    case "double": // 双休：周六、周日休息
      return dayOfWeek === 0 || dayOfWeek === 6;
    case "single": // 单休：只有周日休息
      return dayOfWeek === 0;
    case "bigWeek": // 本周大周：本周末休息两天（周六、周日）
      const weekOfYear = date.week();
      return dayOfWeek === 0 || (dayOfWeek === 6 && weekOfYear % 2 === 1);
    case "smallWeek": // 本周小周：本周末休息一天（只休息周日）
      const weekOfYearSmall = date.week();
      return dayOfWeek === 0 || (dayOfWeek === 6 && weekOfYearSmall % 2 === 0);
    default:
      return dayOfWeek === 0 || dayOfWeek === 6;
  }
};

export const calculateTodayWorkedTime = (
  workStartTime: string,
  workEndTime: string,
  breakMinutes: number
): string => {
  const now = dayjs();
  const today = now.startOf("day");

  const [startHour, startMinute] = workStartTime.split(":").map(Number);
  const [endHour, endMinute] = workEndTime.split(":").map(Number);

  const workStart = today.add(startHour, "hour").add(startMinute, "minute");
  const workEnd = today.add(endHour, "hour").add(endMinute, "minute");

  if (now.isBefore(workStart)) return "0小时0分钟";
  if (now.isAfter(workEnd)) {
    const totalMinutes =
      endHour * 60 + endMinute - (startHour * 60 + startMinute) - breakMinutes;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours}小时${minutes}分钟`;
  }

  let workedMinutes =
    now.hour() * 60 + now.minute() - (startHour * 60 + startMinute);

  // 扣除午休时间
  const breakStart = today.hour(12).minute(0);
  const breakEnd = today.hour(13).minute(0);

  if (now.isAfter(breakEnd) && workStart.isBefore(breakStart)) {
    workedMinutes -= breakMinutes;
  }

  const hours = Math.floor(workedMinutes / 60);
  const minutes = workedMinutes % 60;

  return `${hours}小时${minutes}分钟`;
};

export const calculateHourlyWage = (
  monthlySalary: number,
  workDays: number,
  workStartTime: string,
  workEndTime: string,
  breakMinutes: number
): number => {
  if (workDays === 0) return 0;

  const [startHour, startMinute] = workStartTime.split(":").map(Number);
  const [endHour, endMinute] = workEndTime.split(":").map(Number);
  const dailyWorkMinutes =
    endHour * 60 + endMinute - (startHour * 60 + startMinute) - breakMinutes;

  if (dailyWorkMinutes <= 0) return 0;

  const dailyWorkHours = dailyWorkMinutes / 60;
  return monthlySalary / (workDays * dailyWorkHours);
};

export const calculateEarnedThisMonth = (
  hourlyWage: number,
  holidays: string[],
  workStartTime: string,
  workEndTime: string,
  breakMinutes: number,
  workSchedule: "double" | "single" | "bigWeek" | "smallWeek" = "double"
): string => {
  if (hourlyWage <= 0) return "0.00";

  // 计算本月已工作的小时数
  let totalWorkedHours = 0;
  const now = dayjs();
  const firstDay = now.startOf("month");
  let currentDay = firstDay;

  while (currentDay.isBefore(now) || currentDay.isSame(now, "day")) {
    const dayStr = currentDay.format("YYYY-MM-DD");
    const dayOfWeek = currentDay.day();

    // 根据工作制度判断是否为休息日
    let isRestDay = false;
    switch (workSchedule) {
      case "double": // 双休：周六、周日休息
        isRestDay = dayOfWeek === 0 || dayOfWeek === 6;
        break;
      case "single": // 单休：只有周日休息
        isRestDay = dayOfWeek === 0;
        break;
      case "bigWeek": // 本周大周：本周末休息两天（周六、周日）
        const weekOfYear = currentDay.week();
        isRestDay =
          dayOfWeek === 0 || (dayOfWeek === 6 && weekOfYear % 2 === 1);
        break;
      case "smallWeek": // 本周小周：本周末休息一天（只休息周日）
        const weekOfYearSmall = currentDay.week();
        isRestDay =
          dayOfWeek === 0 || (dayOfWeek === 6 && weekOfYearSmall % 2 === 0);
        break;
    }

    if (!isRestDay && !holidays.includes(dayStr)) {
      // 对于今天，使用实际工作时间
      if (currentDay.isSame(now, "day")) {
        const workedTime = calculateTodayWorkedTime(
          workStartTime,
          workEndTime,
          breakMinutes
        );
        const [hours, minutes] = workedTime
          .split("小时")
          .map((str) => parseInt(str) || 0);
        totalWorkedHours += hours + minutes / 60;
      }
      // 对于过去的完整工作日，使用完整工作时间
      else {
        const [startHour, startMinute] = workStartTime.split(":").map(Number);
        const [endHour, endMinute] = workEndTime.split(":").map(Number);
        const dailyWorkMinutes =
          endHour * 60 +
          endMinute -
          (startHour * 60 + startMinute) -
          breakMinutes;
        totalWorkedHours += dailyWorkMinutes / 60;
      }
    }
    currentDay = currentDay.add(1, "day");
  }

  return (hourlyWage * totalWorkedHours).toFixed(2);
};

export const calculateEarnedToday = (
  hourlyWage: number,
  isHoliday: boolean,
  workStartTime: string,
  workEndTime: string,
  breakMinutes: number
): string => {
  if (isHoliday || hourlyWage <= 0) return "0.00";

  const workedTime = calculateTodayWorkedTime(
    workStartTime,
    workEndTime,
    breakMinutes
  );
  const [hours, minutes] = workedTime
    .split("小时")
    .map((str) => parseInt(str) || 0);
  const totalHours = hours + minutes / 60;

  return (hourlyWage * totalHours).toFixed(2);
};

export const calculateDaysUntilPayday = (
  payDay: number,
  weekendPayStrategy: "advance" | "delay" | "same" = "same",
  holidays: string[] = [],
  workSchedule: "double" | "single" | "bigWeek" | "smallWeek" = "double"
): number => {
  const now = dayjs();
  const currentMonth = now.month();

  // 本月发薪日
  let payDate = now.date(payDay).startOf("day");

  // 如果本月发薪日已过，计算下个月的
  if (now.isAfter(payDate)) {
    payDate = now.add(1, "month").date(payDay).startOf("day");
  }

  // 处理2月特殊情况
  if (payDate.month() !== (currentMonth + 1) % 12 && payDay > 28) {
    payDate = now.add(1, "month").endOf("month"); // 当月最后一天
  }

  // 检查发薪日是否为休息日或法定节假日
  const dayOfWeek = payDate.day(); // 0=周日, 6=周六
  const payDateStr = payDate.format("YYYY-MM-DD");

  // 根据工作制度判断是否为休息日
  let isRestDay = false;
  switch (workSchedule) {
    case "double": // 双休：周六、周日休息
      isRestDay = dayOfWeek === 0 || dayOfWeek === 6;
      break;
    case "single": // 单休：只有周日休息
      isRestDay = dayOfWeek === 0;
      break;
    case "bigWeek": // 本周大周：本周末休息两天（周六、周日）
      const weekOfYear = payDate.week();
      isRestDay = dayOfWeek === 0 || (dayOfWeek === 6 && weekOfYear % 2 === 1);
      break;
    case "smallWeek": // 本周小周：本周末休息一天（只休息周日）
      const weekOfYearSmall = payDate.week();
      isRestDay =
        dayOfWeek === 0 || (dayOfWeek === 6 && weekOfYearSmall % 2 === 0);
      break;
  }

  const isHoliday = holidays.includes(payDateStr);

  if (isRestDay || isHoliday) {
    switch (weekendPayStrategy) {
      case "advance": // 提前到发薪日前的最后一个工作日
        let advanceDate = payDate;
        while (isRestDayOrHoliday(advanceDate, holidays, workSchedule)) {
          advanceDate = advanceDate.subtract(1, "day");
        }
        payDate = advanceDate;
        break;
      case "delay": // 延后到发薪日后的第一个工作日
        let delayDate = payDate;
        while (isRestDayOrHoliday(delayDate, holidays, workSchedule)) {
          delayDate = delayDate.add(1, "day");
        }
        payDate = delayDate;
        break;
      case "same": // 保持原日期
      default:
        // 不做调整
        break;
    }
  }

  return payDate.diff(now, "day") + 1;
};
