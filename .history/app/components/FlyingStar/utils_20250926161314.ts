import type { GridCell, FlyingStarData, GridPosition, GuaName } from './types';

// 2022年基础九宫格数据 (对应2022.01.01)
export const BASE_YEAR = 2022;
export const BASE_GRID_DATA: GridCell[] = [
  // 第一行
  { position: 'southeast' as GridPosition, number: 4, direction: '东南', guaName: '毁' as GuaName, row: 0, col: 0 },
  { position: 'south' as GridPosition, number: 9, direction: '南', guaName: '离' as GuaName, row: 0, col: 1 },
  { position: 'southwest' as GridPosition, number: 2, direction: '西南', guaName: '坤' as GuaName, row: 0, col: 2 },
  
  // 第二行  
  { position: 'east' as GridPosition, number: 3, direction: '东', guaName: '震' as GuaName, row: 1, col: 0 },
  { position: 'center' as GridPosition, number: 5, direction: '', guaName: '' as GuaName, row: 1, col: 1 },
  { position: 'west' as GridPosition, number: 7, direction: '西', guaName: '兑' as GuaName, row: 1, col: 2 },
  
  // 第三行
  { position: 'northeast' as GridPosition, number: 8, direction: '东北', guaName: '艮' as GuaName, row: 2, col: 0 },
  { position: 'north' as GridPosition, number: 1, direction: '北', guaName: '坎' as GuaName, row: 2, col: 1 },
  { position: 'northwest' as GridPosition, number: 6, direction: '西北', guaName: '乾' as GuaName, row: 2, col: 2 }
];

/**
 * 9进制数字计算 - 满10归1，递减到0后变为9
 * @param num 输入数字
 * @returns 9进制结果 (1-9)
 */
export const calculateNineBase = (num: number): number => {
  // 使用 ((num - 1) % 9) + 1 的公式来处理负数情况
  let result = ((num - 1) % 9) + 1;
  
  // 如果结果为负数或0，需要调整到正确的1-9范围
  while (result <= 0) {
    result += 9;
  }
  
  return result;
};

/**
 * 根据年份计算年数差值
 * @param targetYear 目标年份
 * @param baseYear 基础年份 (默认2022)
 * @returns 年份差值
 */
export const getYearDifference = (targetYear: number, baseYear: number = BASE_YEAR): number => {
  return targetYear - baseYear;
};

/**
 * 根据日期计算九宫格数据
 * @param date 目标日期
 * @returns 飞星盘数据
 */
export const calculateFlyingStarData = (date: Date): FlyingStarData => {
  const targetYear = date.getFullYear();
  const yearDiff = getYearDifference(targetYear, BASE_YEAR);
  
  // 根据年份差值计算每个位置的新数字
  const calculatedGrid: GridCell[] = BASE_GRID_DATA.map(cell => ({
    ...cell,
    number: calculateNineBase(cell.number + yearDiff)
  }));
  
  return {
    year: targetYear,
    baseYear: BASE_YEAR,
    grid: calculatedGrid
  };
};

/**
 * 格式化显示年份信息
 * @param year 年份
 * @param baseYear 基础年份
 * @returns 格式化的年份信息
 */
export const formatYearInfo = (year: number, baseYear: number): string => {
  const diff = year - baseYear;
  if (diff === 0) return `${year}年 (基础年)`;
  if (diff > 0) return `${year}年 (+${diff}年)`;
  return `${year}年 (${diff}年)`;
};



