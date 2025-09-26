import { useState } from 'react';
import type { Route } from './+types/flying-star';
import { FlyingStarGrid, DateSelector, calculateFlyingStarData } from '../components/FlyingStar';

export function meta({}: Route.MetaArgs) {
  return [
    { title: '九宫飞星盘 - 风水罗盘' },
    { name: 'description', content: '基于年份变化的九宫飞星盘计算工具' },
  ];
}

export default function FlyingStar() {
  // 默认选择当前日期
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  // 根据选择的日期计算飞星数据
  const flyingStarData = calculateFlyingStarData(selectedDate);

  const handleDateChange = (newDate: Date) => {
    setSelectedDate(newDate);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            九宫飞星盘
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            根据选择的日期，实时计算九宫格中各个方位的飞星数字变化
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* 日期选择器 */}
          <div className="lg:col-span-1">
            <DateSelector
              selectedDate={selectedDate}
              onDateChange={handleDateChange}
            />
            
            {/* 计算说明 */}
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
                计算原理
              </h4>
              <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                <li>• 基础年份：2022年</li>
                <li>• 每增加1年，数字+1</li>
                <li>• 每减少1年，数字-1</li>
                <li>• 满10归1，保持1-9范围</li>
                <li>• 基于洛书九宫格排列</li>
              </ul>
            </div>

            {/* 年份变化示例 */}
            <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
              <h4 className="font-semibold text-amber-800 dark:text-amber-200 mb-2">
                计算示例
              </h4>
              <div className="text-sm text-amber-700 dark:text-amber-300 space-y-1">
                <p><strong>正数年份：</strong></p>
                <p>• 2022年中宫：5（基础年）</p>
                <p>• 2023年中宫：5+1=6</p>
                <p>• 2030年中宫：5+8=13→4</p>
                <p><strong>负数年份：</strong></p>
                <p>• 2021年中宫：5-1=4</p>
                <p>• 1963年中宫：5-59=-54→9</p>
                <p>• 1962年中宫：5-60=-55→8</p>
                <p className="text-xs mt-2 opacity-80">
                  ※ 递减到0后循环为9，确保数字保持在1-9范围内
                </p>
              </div>
            </div>
          </div>

          {/* 九宫飞星盘 */}
          <div className="lg:col-span-2 flex justify-center">
            <FlyingStarGrid data={flyingStarData} />
          </div>
        </div>

        {/* 底部附加信息 */}
        <div className="mt-12 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              九宫飞星说明
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-2">八卦方位</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  按照传统八卦方位排列，东南巽、南离、西南坤、东震、西兑、东北艮、北坎、西北乾
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-2">数字变化</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  年份变化时，所有宫位数字同步变化，遵循9进制计算法则，满10归1
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-2">应用场景</h4>
                <p className="text-gray-600 dark:text-gray-400">
                  可用于风水布局参考、方位选择等传统文化应用场景
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



