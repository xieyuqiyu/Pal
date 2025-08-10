/** 帕鲁性别（用于配种） */
import type { ItemId } from './item.types'
export type Sex = 'male' | 'female'

/** 帕鲁可从事的全部工作类型（12项） */
export type WorkType =
  | 'kindle'      // 生火
  | 'water'       // 浇水
  | 'planting'    // 播种
  | 'generating'  // 发电
  | 'handiwork'   // 手工
  | 'gather'      // 采集
  | 'lumber'      // 伐木
  | 'mining'      // 采矿
  | 'medicine'    // 制药
  | 'cooling'     // 冷却
  | 'transport'   // 搬运
  | 'ranch'       // 牧场

/** 工作适应性等级（仅影响速度/时间）：1→1x，2→3x，3→6x，4→10x */
export type WorkLevel = 1 | 2 | 3 | 4

/** 帕鲁在各工种的适应性映射（未定义视为无适应性） */
export type WorkSuitability = Partial<Record<WorkType, WorkLevel>>

/** 用于声明“等级倍率表”的类型（值由你在别处定义） */
export type WorkLevelMultiplierMap = Record<WorkLevel, number>

/** 物品ID占位（工作量配置里引用你的物品库） */
// export type ItemId = string

/** 单个产物的工作量配置（一次任务定义） */
export interface WorkloadConfig {
  itemId: ItemId   // 产物ID（来自你的物品库）
  amount: number   // 完成一次任务产出的数量
  workload: number // 完成一次需要的“工作量”
  note?: string
}

/** 工种 → 多个任务配置（同工种可产出多种物品） */
export type WorkloadTable = Partial<Record<WorkType, WorkloadConfig[]>>

/** 等级=1 时的基础工作速度类型（单位：工作量/秒；值由你在别处定义） */
export type BaseWorkSpeedMap = Partial<Record<WorkType, number>>

/** 元素类型（属性） */
export type Element =
  | 'normal'    // 无
  | 'fire'      // 火
  | 'water'     // 水
  | 'electric'  // 雷
  | 'grass'     // 草
  | 'ice'       // 冰
  | 'ground'    // 地
  | 'dark'      // 暗
  | 'dragon'    // 龙

/** 元素中文映射（UI显示用） */
export const ELEMENT_LABELS: Record<Element, string> = {
  normal: '无',
  fire: '火',
  water: '水',
  electric: '雷',
  grass: '草',
  ice: '冰',
  ground: '地',
  dark: '暗',
  dragon: '龙'
}

/** 成长潜力值（天赋，不随等级变化，满分100） */
export interface GrowthPotential {
  attack: number  // 攻击潜力
  defense: number // 防御潜力
  hp: number  // 生命潜力
}

/** 成长系数（不同物种有不同系数） */
export interface GrowthFactors {
  attack: number  // 攻击成长系数
  defense: number // 防御成长系数
  hp: number  // 生命值成长系数
}


/** 战斗属性（实时变化） */
export interface BattleStats {
  attack: number   // 攻击
  defense: number  // 防御
  hp: number       // 当前生命值
  speed: number    // 移动速度
}


/** 1级基础属性（物种固有） */
export interface BaseStatsLv1 {
  attack: number   // 1级基础攻击
  defense: number  // 1级基础防御
  hp: number       // 1级基础生命值
  speed: number    // 基础移动速度
}

/** 帕鲁物种模板（固定属性，不变） */
export interface PaluSpecies {
  code: number              // 图鉴编号
  name: string              // 物种名称
  elements: Element[]       // 元素属性
  baseStats: BaseStatsLv1   // 1级基础属性
  growthFactors: GrowthFactors  // 成长系数
  workSuitability: WorkSuitability  // 工作适应性
  partnerSkillId?: string         // 伙伴技能 ID
  activeSkillIds?: string[]       // 主动技能 ID 列表
  passiveSkillIds?: string[]      // 被动技能 ID 列表
  notes?: string                  // 备注
}

/** 帕鲁个体实例（可变属性） */
export interface PaluInstance {
  id: string                // 实例唯一 ID
  speciesCode: number       // 引用物种编号
  sex: Sex                  // 性别
  level: number             // 等级
  exp: number               // 当前经验
  growthPotential: GrowthPotential  // 成长潜力（个体随机）
  currentBattleStats: BattleStats   // 当前战斗属性（计算得出）
  currentWork?: WorkType | null   // 当前工作（可为空闲）
}

/** 帕鲁基础结构（保持兼容性） */
export interface Palu {
  code: number              // 图鉴编号
  name: string              // 名称
  sex: Sex                  // 性别
  level: number             // 等级
  exp: number               // 当前经验
  elements: Element[]       // 元素（可多属性）
  battleStats: BattleStats   // 战斗属性
  growthFactors: GrowthFactors  // 成长系数
  growthPotential: GrowthPotential  // 成长潜力
  workSuitability: WorkSuitability  // 工作适应性
  currentWork?: WorkType | null   // 当前工作（可为空闲）
  partnerSkillId?: string         // 伙伴技能 ID
  activeSkillIds?: string[]       // 主动技能 ID 列表
  passiveSkillIds?: string[]      // 被动技能 ID 列表
  notes?: string                  // 备注
}