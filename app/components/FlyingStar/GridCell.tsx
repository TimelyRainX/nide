import type { GridCell as GridCellType } from './types';

interface GridCellProps {
  cell: GridCellType;
  isCenter?: boolean;
}

export const GridCell = ({ cell, isCenter = false }: GridCellProps) => {
  const { number, direction, guaName } = cell;
  
  return (
    <div 
      className={`
        relative border border-gray-300 bg-white dark:bg-gray-800 dark:border-gray-600
        flex flex-col items-center justify-center p-2 sm:p-4
        transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700
        ${isCenter 
          ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-700' 
          : ''
        }
      `}
    >
      {/* 数字 */}
      <div 
        className={`
          text-2xl sm:text-3xl font-bold text-center
          ${isCenter 
            ? 'text-yellow-600 dark:text-yellow-400' 
            : 'text-gray-800 dark:text-gray-200'
          }
        `}
      >
        {number}
      </div>
      
      {/* 卦名 */}
      {guaName && (
        <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
          {guaName}
        </div>
      )}
      
      {/* 方位 (仅在非中心位置显示) */}
      {direction && !isCenter && (
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
          {direction}
        </div>
      )}
    </div>
  );
};



