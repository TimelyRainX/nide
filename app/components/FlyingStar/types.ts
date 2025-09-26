// 九宫格位置枚举
export enum GridPosition {
  SOUTHEAST = 'southeast', // 东南 (左上)
  SOUTH = 'south',         // 南 (上中)  
  SOUTHWEST = 'southwest', // 西南 (右上)
  EAST = 'east',           // 东 (左中)
  CENTER = 'center',       // 中 (中心)
  WEST = 'west',           // 西 (右中)
  NORTHEAST = 'northeast', // 东北 (左下)
  NORTH = 'north',         // 北 (下中)
  NORTHWEST = 'northwest'  // 西北 (右下)
}

// 卦名枚举
export enum GuaName {
  XUN = '毁',    // 巽
  LI = '离',     // 离
  KUN = '坤',    // 坤
  ZHEN = '震',   // 震
  CENTER = '',   // 中宫无卦
  DUI = '兑',    // 兑
  GEN = '艮',    // 艮
  KAN = '坎',    // 坎
  QIAN = '乾'    // 乾
}

// 九宫格单元格数据类型
export interface GridCell {
  position: GridPosition;
  number: number;
  direction: string;
  guaName: GuaName;
  row: number;
  col: number;
}

// 飞星盘数据类型
export interface FlyingStarData {
  year: number;
  baseYear: number;
  grid: GridCell[];
}



