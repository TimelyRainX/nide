import type { FlyingStarData } from './types';
import { GridCell } from './GridCell';
import { formatYearInfo } from './utils';

interface FlyingStarGridProps {
  data: FlyingStarData;
}

export const FlyingStarGrid = ({ data }: FlyingStarGridProps) => {
  const { year, baseYear, grid } = data;
  
  // 将grid数据按行列组织成3x3矩阵
  const gridMatrix = Array(3).fill(null).map((_, row) => 
    Array(3).fill(null).map((_, col) => 
      grid.find(cell => cell.row === row && cell.col === col)!
    )
  );

  return (
    <div className="flex flex-col items-center space-y-4 sm:space-y-6">
      {/* 标题和年份信息 */}
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-200 mb-2">
          九宫飞星盘
        </h2>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
          {formatYearInfo(year, baseYear)}
        </p>
      </div>

      {/* 九宫格主体 */}
      <div className="relative">
        {/* 方位标签 */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-lg sm:text-xl font-semibold text-gray-700 dark:text-gray-300">
          南
        </div>
        <div className="absolute top-1/2 -left-8 transform -translate-y-1/2 -rotate-90 text-lg sm:text-xl font-semibold text-gray-700 dark:text-gray-300">
          东
        </div>
        <div className="absolute top-1/2 -right-8 transform -translate-y-1/2 rotate-90 text-lg sm:text-xl font-semibold text-gray-700 dark:text-gray-300">
          西
        </div>
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-lg sm:text-xl font-semibold text-gray-700 dark:text-gray-300">
          北
        </div>

        {/* 九宫格网格 */}
        <div className="grid grid-cols-3 gap-0 w-64 h-64 sm:w-80 sm:h-80 border-2 border-gray-400 dark:border-gray-600">
          {gridMatrix.map((row, rowIndex) =>
            row.map((cell, colIndex) => (
              <GridCell
                key={`${rowIndex}-${colIndex}`}
                cell={cell}
                isCenter={rowIndex === 1 && colIndex === 1}
              />
            ))
          )}
        </div>

        {/* 角落方位标签 */}
        <div className="absolute -top-8 -left-8 text-sm sm:text-base text-gray-600 dark:text-gray-400">东南</div>
        <div className="absolute -top-8 -right-8 text-sm sm:text-base text-gray-600 dark:text-gray-400">西南</div>
        <div className="absolute -bottom-8 -left-8 text-sm sm:text-base text-gray-600 dark:text-gray-400">东北</div>
        <div className="absolute -bottom-8 -right-8 text-sm sm:text-base text-gray-600 dark:text-gray-400">西北</div>
      </div>

      {/* 说明文字 */}
      <div className="text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-md">
        <p>基于{baseYear}年基础数据，年份每变化1年，宫位数字相应变化</p>
        <p className="mt-1">满10归1，范围保持在1-9之间</p>
      </div>
    </div>
  );
};



