import { useState } from 'react';

interface DateSelectorProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

export const DateSelector = ({ selectedDate, onDateChange }: DateSelectorProps) => {
  const [isYearPickerOpen, setIsYearPickerOpen] = useState(false);
  
  const currentYear = selectedDate.getFullYear();
  const currentMonth = selectedDate.getMonth();
  const currentDay = selectedDate.getDate();
  
  // 生成年份选项 (1900-2100)
  const years = Array.from({ length: 201 }, (_, i) => 1900 + i);
  
  // 生成月份选项
  const months = [
    '1月', '2月', '3月', '4月', '5月', '6月',
    '7月', '8月', '9月', '10月', '11月', '12月'
  ];

  // 获取当月天数
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const handleYearChange = (year: number) => {
    const newDate = new Date(year, currentMonth, currentDay);
    onDateChange(newDate);
    setIsYearPickerOpen(false);
  };

  const handleMonthChange = (month: number) => {
    const daysInMonth = getDaysInMonth(currentYear, month);
    const newDay = Math.min(currentDay, daysInMonth);
    const newDate = new Date(currentYear, month, newDay);
    onDateChange(newDate);
  };

  const handleDayChange = (day: number) => {
    const newDate = new Date(currentYear, currentMonth, day);
    onDateChange(newDate);
  };

  const daysInCurrentMonth = getDaysInMonth(currentYear, currentMonth);
  const days = Array.from({ length: daysInCurrentMonth }, (_, i) => i + 1);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4 text-center">
        选择日期
      </h3>
      
      {/* 快速年份选择按钮 */}
      <div className="flex flex-wrap gap-2 justify-center mb-4">
        {[1963, 1980, 2000, 2020, 2022, 2024, 2025, 2030, 2040].map(year => (
          <button
            key={year}
            onClick={() => handleYearChange(year)}
            className={`
              px-2 py-1 rounded text-xs font-medium transition-colors
              ${currentYear === year 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }
            `}
          >
            {year}
          </button>
        ))}
      </div>

      {/* 年份选择 */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          年份
        </label>
        <div className="relative">
          <button
            onClick={() => setIsYearPickerOpen(!isYearPickerOpen)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-left hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
          >
            {currentYear}年
          </button>
          
          {isYearPickerOpen && (
            <div className="absolute z-10 mt-1 w-full max-h-48 overflow-y-auto bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-lg">
              {years.map(year => (
                <button
                  key={year}
                  onClick={() => handleYearChange(year)}
                  className={`
                    w-full px-3 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors
                    ${year === currentYear ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-gray-100'}
                  `}
                >
                  {year}年
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 月份选择 */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          月份
        </label>
        <select
          value={currentMonth}
          onChange={(e) => handleMonthChange(parseInt(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {months.map((month, index) => (
            <option key={index} value={index}>
              {month}
            </option>
          ))}
        </select>
      </div>

      {/* 日期选择 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          日期
        </label>
        <select
          value={currentDay}
          onChange={(e) => handleDayChange(parseInt(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {days.map(day => (
            <option key={day} value={day}>
              {day}日
            </option>
          ))}
        </select>
      </div>

      {/* 当前选择的日期显示 */}
      <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
          已选择：{selectedDate.getFullYear()}年{selectedDate.getMonth() + 1}月{selectedDate.getDate()}日
        </p>
      </div>
    </div>
  );
};



