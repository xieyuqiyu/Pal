// src/utils/stat-calculator.ts

import type { BaseStatsLv1 as BaseStats, GrowthFactors, GrowthPotential as Potential } from '../config/palu.types'

/**
 * 属性计算配置接口
 */
export interface StatCalculationConfig {
  baseStats: BaseStats;        // 1级基础属性
  growthFactors: GrowthFactors; // 成长系数
  potential: Potential;        // 潜力值
  level: number;               // 当前等级
  maxLevel?: number;           // 最大等级，默认65
}

/**
 * 计算指定等级的单项属性值
 *
 * 说明：
 * - 使用“等级进度”从 1 级线性插值到满级倍数
 * - 等级进度 levelProgress = (level - 1) / (maxLevel - 1)
 * - 满级倍数 maxMultiplier = growthFactor * 5 + 5 + potential / 20
 *   - 校验用例：
 *     - growth=1, potential=0 → maxMultiplier=10
 *     - growth=2, potential=100 → maxMultiplier=20
 * - 当前等级倍数 currentMultiplier = 1 + (maxMultiplier - 1) * levelProgress
 * - 最终属性 = floor(baseStat * currentMultiplier)
 *
 * @param baseStat 1级基础属性值
 * @param growthFactor 成长系数 (1-2)
 * @param potential 潜力值 (0-100)
 * @param level 当前等级
 * @param maxLevel 最大等级，默认65
 * @returns 计算后的属性值（向下取整）
 */
export function calculateSingleStat(
  baseStat: number,
  growthFactor: number,
  potential: number,
  level: number,
  maxLevel: number = 65
): number {
  if (level === 1) return baseStat;

  const levelProgress = (level - 1) / (maxLevel - 1);
  const maxMultiplier = growthFactor * 5 + 5 + potential / 20;
  const currentMultiplier = 1 + (maxMultiplier - 1) * levelProgress;
  return Math.floor(baseStat * currentMultiplier);
}

/**
 * 计算指定等级的所有属性值
 * @param config 属性计算配置
 * @returns 指定等级的属性（仅攻击/防御/HP）
 */
export function calculateStats(config: StatCalculationConfig): BaseStats {
  const { baseStats, growthFactors, potential, level, maxLevel = 65 } = config;

  return {
    attack: calculateSingleStat(
      baseStats.attack,
      growthFactors.attack,
      potential.attack,
      level,
      maxLevel
    ),
    defense: calculateSingleStat(
      baseStats.defense,
      growthFactors.defense,
      potential.defense,
      level,
      maxLevel
    ),
    hp: calculateSingleStat(
      baseStats.hp,
      growthFactors.hp,
      potential.hp,
      level,
      maxLevel
    ),
    speed: baseStats.speed,
  };
}

/**
 * 计算满级属性值
 * @param baseStats 1级基础属性
 * @param growthFactors 成长系数
 * @param potential 潜力值
 * @param maxLevel 最大等级，默认65
 * @returns 满级属性值
 */
export function calculateMaxStats(
  baseStats: BaseStats,
  growthFactors: GrowthFactors,
  potential: Potential,
  maxLevel: number = 65
): BaseStats {
  return calculateStats({
    baseStats,
    growthFactors,
    potential,
    level: maxLevel,
    maxLevel
  });
}

/**
 * 生成随机潜力值
 * @param min 最小潜力值，默认0
 * @param max 最大潜力值，默认100
 * @returns 随机潜力值对象
 */
export function generateRandomPotential(
  min: number = 0,
  max: number = 100
): Potential {
  const randomValue = () => Math.floor(Math.random() * (max - min + 1)) + min;
  return { attack: randomValue(), defense: randomValue(), hp: randomValue() };
}

/**
 * 生成随机成长系数
 * @param min 最小成长系数，默认1.0
 * @param max 最大成长系数，默认2.0
 * @returns 随机成长系数对象
 */
export function generateRandomGrowthFactors(
  min: number = 1.0,
  max: number = 2.0
): GrowthFactors {
  const randomValue = () => Math.round((Math.random() * (max - min) + min) * 100) / 100;
  return { attack: randomValue(), defense: randomValue(), hp: randomValue() };
}


/** 常量边界 */
export const STAT_CONSTANTS = {
  MIN_GROWTH_FACTOR: 1.0,
  MAX_GROWTH_FACTOR: 3.0,
  MIN_POTENTIAL: 0,
  MAX_POTENTIAL: 100,
  DEFAULT_MAX_LEVEL: 65
} as const;