import React from "react";

interface StatusMessagesProps {
  isHoliday: boolean;
  showSaveHint: boolean;
}

export const StatusMessages: React.FC<StatusMessagesProps> = ({
  isHoliday,
  showSaveHint,
}) => {
  return (
    <>
      {/* 节假日状态 */}
      {isHoliday && (
        <div className="mt-4 p-3 bg-yellow-100 text-yellow-800 rounded-lg text-sm">
          <i className="fas fa-umbrella-beach mr-1"></i>
          今天是法定节假日，不计入工作日
        </div>
      )}

      {/* 数据保存提示 */}
      {showSaveHint && (
        <div className="mt-3 p-2 bg-green-100 text-green-800 rounded text-xs text-center">
          <i className="fas fa-check-circle mr-1"></i> 设置已自动保存
        </div>
      )}
    </>
  );
};
