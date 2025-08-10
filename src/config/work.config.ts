// src/config/work.config.ts

import type { WorkType, WorkLevel, WorkLevelMultiplierMap, BaseWorkSpeedMap } from './palu.types'

/**
 * 工作类型中文标签映射
 * 统一来源，避免在多个组件中重复定义
 */
export const WORK_TYPE_LABELS: Record<WorkType, string> = {
  kindle: '生火',
  water: '浇水',
  planting: '播种',
  generating: '发电',
  handiwork: '手工',
  gather: '采集',
  lumber: '伐木',
  mining: '采矿',
  medicine: '制药',
  cooling: '冷却',
  transport: '搬运',
  ranch: '牧场'
}

/**
 * 工作等级倍率映射
 * 等级1→1倍，等级2→3倍，等级3→6倍，等级4→10倍
 */
export const WORK_LEVEL_MULTIPLIERS: WorkLevelMultiplierMap = {
  1: 1,
  2: 3,
  3: 6,
  4: 10
}

/**
 * 基础工作速度（等级1时的工作量/秒）
 * 不同工种的基础速度可能不同
 */
export const BASE_WORK_SPEEDS: BaseWorkSpeedMap = {
  handiwork: 1,    // 手工台基础速度
  lumber: 0.8,     // 伐木场基础速度
  mining: 0.6,     // 矿场基础速度
  kindle: 1,       // 生火基础速度
  water: 1,        // 浇水基础速度
  planting: 1,     // 播种基础速度
  generating: 1,   // 发电基础速度
  gather: 1,       // 采集基础速度
  medicine: 1,     // 制药基础速度
  cooling: 1,      // 冷却基础速度
  transport: 1,    // 搬运基础速度
  ranch: 1         // 牧场基础速度
}

/**
 * 获取工作类型的中文名称
 * @param workType 工作类型
 * @returns 中文名称
 */
export function getWorkTypeLabel(workType: WorkType): string {
  return WORK_TYPE_LABELS[workType] || workType
}

/**
 * 获取工作等级的倍率
 * @param level 工作等级
 * @returns 对应的倍率值
 */
export function getWorkLevelMultiplier(level: WorkLevel): number {
  return WORK_LEVEL_MULTIPLIERS[level] || 1
}

/**
 * 获取工作类型的基础速度
 * @param workType 工作类型
 * @returns 基础工作速度（工作量/秒）
 */
export function getBaseWorkSpeed(workType: WorkType): number {
  return BASE_WORK_SPEEDS[workType] || 1
}