import { useState, useEffect, useMemo } from "react";
import dayjs from "dayjs";
import { useLocalStorage } from "./useLocalStorage";
import {
  fetchHolidays,
  checkTodayIsWorkday,
  calculateWorkDaysThisMonth,
} from "../utils/holidayUtils";
import {
  calculateTodayWorkedTime,
  calculateHourlyWage,
  calculateEarnedThisMonth,
  calculateEarnedToday,
  calculateDaysUntilPayday,
} from "../utils/calculationUtils";

export const useSalaryCalculator = () => {
  // 从 localStorage 加载设置
  const [monthlySalary, setMonthlySalary] = useLocalStorage(
    "monthlySalary",
    10000
  );
  const [workStartTime, setWorkStartTime] = useLocalStorage(
    "workStartTime",
    "09:00"
  );
  const [workEndTime, setWorkEndTime] = useLocalStorage("workEndTime", "18:00");
  const [breakMinutes, setBreakMinutes] = useLocalStorage("breakMinutes", 60);
  const [payDay, setPayDay] = useLocalStorage("payDay", 5);
  const [weekendPayStrategy, setWeekendPayStrategy] = useLocalStorage<
    "advance" | "delay" | "same"
  >("weekendPayStrategy", "same");
  const [workSchedule, setWorkSchedule] = useLocalStorage<
    "double" | "single" | "bigWeek" | "smallWeek"
  >("workSchedule", "double");

  // 状态管理
  const [currentTime, setCurrentTime] = useState("");
  const [holidays, setHolidays] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showSalaryInput, setShowSalaryInput] = useState(false);
  const [showSaveHint, setShowSaveHint] = useState(false);

  // 获取节假日数据
  useEffect(() => {
    const loadHolidays = async () => {
      setIsLoading(true);
      try {
        const holidayData = await fetchHolidays();
        setHolidays(holidayData);
      } catch (error) {
        console.error("加载节假日数据失败:", error);
        // 尝试从localStorage加载缓存的节假日数据
        const savedHolidays = localStorage.getItem("holidays");
        if (savedHolidays) {
          setHolidays(JSON.parse(savedHolidays));
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadHolidays();
  }, []);

  // 更新当前时间
  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(dayjs().format("YYYY-MM-DD HH:mm:ss"));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  // 计算相关数据
  const isHoliday = useMemo(
    () => !checkTodayIsWorkday(holidays, workSchedule),
    [holidays, workSchedule]
  );
  const workDaysThisMonth = useMemo(
    () => calculateWorkDaysThisMonth(holidays, workSchedule),
    [holidays, workSchedule]
  );
  const hourlyWage = useMemo(
    () =>
      calculateHourlyWage(
        monthlySalary,
        workDaysThisMonth,
        workStartTime,
        workEndTime,
        breakMinutes
      ),
    [monthlySalary, workDaysThisMonth, workStartTime, workEndTime, breakMinutes]
  );
  const todayWorkedTime = useMemo(
    () =>
      isHoliday
        ? "0小时0分钟"
        : calculateTodayWorkedTime(workStartTime, workEndTime, breakMinutes),
    [isHoliday, workStartTime, workEndTime, breakMinutes]
  );
  const earnedThisMonth = useMemo(
    () =>
      calculateEarnedThisMonth(
        hourlyWage,
        holidays,
        workStartTime,
        workEndTime,
        breakMinutes,
        workSchedule
      ),
    [
      hourlyWage,
      holidays,
      workStartTime,
      workEndTime,
      breakMinutes,
      workSchedule,
    ]
  );
  const earnedToday = useMemo(
    () =>
      calculateEarnedToday(
        hourlyWage,
        isHoliday,
        workStartTime,
        workEndTime,
        breakMinutes
      ),
    [hourlyWage, isHoliday, workStartTime, workEndTime, breakMinutes]
  );
  const daysUntilPayday = useMemo(
    () =>
      calculateDaysUntilPayday(
        payDay,
        weekendPayStrategy,
        holidays,
        workSchedule
      ),
    [payDay, weekendPayStrategy, holidays, workSchedule]
  );
  const dailyWage = useMemo(() => {
    if (workDaysThisMonth === 0) return "0.00";
    // 计算每日工时
    const [startHour, startMinute] = workStartTime.split(":").map(Number);
    const [endHour, endMinute] = workEndTime.split(":").map(Number);
    const dailyWorkMinutes =
      endHour * 60 +
      endMinute -
      (startHour * 60 + startMinute) -
      Number(breakMinutes);
    const dailyWorkHours = dailyWorkMinutes / 60;
    return (hourlyWage * dailyWorkHours).toFixed(2);
  }, [hourlyWage, workDaysThisMonth, workStartTime, workEndTime, breakMinutes]);

  // 显示保存提示
  const showSaveNotification = () => {
    setShowSaveHint(true);
    setTimeout(() => setShowSaveHint(false), 2000);
  };

  return {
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
    holidays,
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
  };
};
