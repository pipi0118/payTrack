import dayjs from "dayjs";
import axios from "axios";
import { HolidayResponse } from "../types";

// 配置 dayjs 中文语言
import "dayjs/locale/zh-cn";
dayjs.locale("zh-cn");

export const getDefaultHolidays = (): string[] => {
  const year = dayjs().year();
  return [
    `${year}-01-01`,
    `${year}-02-10`,
    `${year}-02-11`,
    `${year}-02-12`,
    `${year}-04-04`,
    `${year}-04-05`,
    `${year}-04-06`,
    `${year}-05-01`,
    `${year}-05-02`,
    `${year}-05-03`,
    `${year}-06-08`,
    `${year}-06-09`,
    `${year}-06-10`,
    `${year}-09-15`,
    `${year}-09-16`,
    `${year}-09-17`,
    `${year}-10-01`,
    `${year}-10-02`,
    `${year}-10-03`,
    `${year}-10-04`,
    `${year}-10-05`,
    `${year}-10-06`,
    `${year}-10-07`,
  ];
};

export const fetchHolidays = async (): Promise<string[]> => {
  try {
    const year = dayjs().year();
    const response = await axios.get<HolidayResponse>(
      `https://timor.tech/api/holiday/year/${year}`
    );

    if (response.data && response.data.holiday) {
      const holidays = Object.values(response.data.holiday)
        .filter((day) => day.holiday)
        .map((day) => day.date);

      // 保存到 localStorage
      localStorage.setItem("holidays", JSON.stringify(holidays));
      localStorage.setItem("holidaysLastUpdated", dayjs().toISOString());

      return holidays;
    }
    return getDefaultHolidays();
  } catch (error) {
    console.error("获取节假日数据失败:", error);

    // 尝试从localStorage加载缓存的节假日数据
    const savedHolidays = localStorage.getItem("holidays");
    const lastUpdated = localStorage.getItem("holidaysLastUpdated");

    if (savedHolidays && lastUpdated) {
      const holidays = JSON.parse(savedHolidays);
      const daysSinceUpdate = dayjs().diff(dayjs(lastUpdated), "day");

      if (daysSinceUpdate < 30) {
        // 使用不超过30天的缓存数据
        return holidays;
      }
    }

    return getDefaultHolidays();
  }
};

export const checkTodayIsWorkday = (
  holidays: string[],
  workSchedule: "double" | "single" | "bigWeek" | "smallWeek" = "double"
): boolean => {
  const todayStr = dayjs().format("YYYY-MM-DD");
  const today = dayjs();
  const dayOfWeek = today.day(); // 0=周日, 1=周一, ..., 6=周六

  // 检查是否为法定节假日
  if (holidays.includes(todayStr)) {
    return false;
  }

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
      const weekOfYear = today.week();
      isRestDay = dayOfWeek === 0 || (dayOfWeek === 6 && weekOfYear % 2 === 1);
      break;
    case "smallWeek": // 本周小周：本周末休息一天（只休息周日）
      const weekOfYearSmall = today.week();
      isRestDay =
        dayOfWeek === 0 || (dayOfWeek === 6 && weekOfYearSmall % 2 === 0);
      break;
  }

  return !isRestDay;
};

export const calculateWorkDaysThisMonth = (
  holidays: string[],
  workSchedule: "double" | "single" | "bigWeek" | "smallWeek" = "double"
): number => {
  const now = dayjs();
  const firstDay = now.startOf("month");
  const lastDay = now.endOf("month");

  let workDays = 0;
  let currentDay = firstDay;

  while (currentDay.isBefore(lastDay) || currentDay.isSame(lastDay, "day")) {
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
      workDays++;
    }
    currentDay = currentDay.add(1, "day");
  }

  return workDays;
};
