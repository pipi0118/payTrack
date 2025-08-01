import React from "react";

interface SalaryInputProps {
  monthlySalary: number;
  setMonthlySalary: (value: number) => void;
  showSalaryInput: boolean;
  setShowSalaryInput: (value: boolean) => void;
}

export const SalaryInput: React.FC<SalaryInputProps> = ({
  monthlySalary,
  setMonthlySalary,
  showSalaryInput,
  setShowSalaryInput,
}) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="block text-sm font-medium text-gray-700">月薪</label>
        <button
          onClick={() => setShowSalaryInput(!showSalaryInput)}
          className="text-xs text-blue-600 hover:text-blue-800"
        >
          <i
            className={`fas mr-1 ${
              showSalaryInput ? "fa-eye-slash" : "fa-edit"
            }`}
          ></i>
          {showSalaryInput ? "隐藏" : "修改"}
        </button>
      </div>
      {showSalaryInput ? (
        <div className="flex items-center">
          <input
            value={monthlySalary}
            onChange={(e) => setMonthlySalary(Number(e.target.value))}
            type="number"
            className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
          />
          <span className="ml-2 text-gray-600">元</span>
        </div>
      ) : (
        <div className="p-2 bg-gray-100 rounded-md text-gray-600">
          <i className="fas fa-lock mr-1"></i>已保密
        </div>
      )}
    </div>
  );
};
