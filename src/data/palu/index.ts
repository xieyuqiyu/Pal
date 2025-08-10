// src/data/palu/index.ts

import type { PaluSpecies, PaluInstance, Palu, Sex, GrowthPotential, BattleStats, WorkType } from "../../config/palu.types";

/**
 * 帕鲁物种模板数组
 * 包含所有帕鲁物种的基础属性模板
 */
export const PALU_SPECIES_LIST: PaluSpecies[] = [
  {
    code: 1, // 图鉴编号
    name: "绵悠悠", // 物种名称
    elements: ["normal"], // 元素属性
    
    /** 1级基础属性 */
    baseStats: {
      attack: 70,   // 1级基础攻击
      defense: 60,  // 1级基础防御
      hp: 300,      // 1级基础生命值
      speed: 5,     // 基础移动速度
    },
    
    /** 成长系数（不同物种有不同系数） */
    growthFactors: {
      attack: 1.2,  // 攻击成长系数
      defense: 1.1, // 防御成长系数
      hp: 1,      // 生命值成长系数
    },
    
    /** 工作适应性（等级越高，工作速度越快） */
    workSuitability: {
      handiwork: 1, // 手工 Lv1（1x 速度）
      transport: 1, // 搬运 Lv1（1x 速度）
      ranch: 1,     // 牧场 Lv1（1x 速度）
    },
    
    /** 技能 */
    partnerSkillId: "fluffy-shield", // 伙伴技能 ID（示例：茸茸盾牌）
    activeSkillIds: [], // 主动技能（暂为空）
    passiveSkillIds: [], // 被动技能（暂为空）
    
    notes: "主要产出羊毛，也可作为战斗辅助单位。",
  },
  // 后续可添加更多物种模板...
];

/**
 * 根据物种编号获取物种模板
 * @param speciesCode 物种编号
 * @returns 物种模板或undefined
 */
export function getPaluSpecies(speciesCode: number): PaluSpecies | undefined {
  return PALU_SPECIES_LIST.find(species => species.code === speciesCode);
}

/**
 * 生成随机成长潜力
 * @returns 随机的成长潜力对象
 */
function generateRandomPotential(): GrowthPotential {
  return {
    attack: Math.floor(Math.random() * 101),  // 0-100
    defense: Math.floor(Math.random() * 101), // 0-100
    hp: Math.floor(Math.random() * 101),      // 0-100
  };
}

/**
 * 根据基础属性、等级和潜力计算当前战斗属性
 * @param baseStats 1级基础属性
 * @param growthFactors 成长系数
 * @param level 当前等级
 * @param potential 成长潜力
 * @returns 计算后的战斗属性
 */
function calculateBattleStats(
  baseStats: { attack: number; defense: number; hp: number; speed: number },
  growthFactors: { attack: number; defense: number; hp: number },
  level: number,
  potential: GrowthPotential
): BattleStats {
  return {
    attack: Math.floor(baseStats.attack + (level - 1) * (potential.attack / 100) * growthFactors.attack),
    defense: Math.floor(baseStats.defense + (level - 1) * (potential.defense / 100) * growthFactors.defense),
    hp: Math.floor(baseStats.hp + (level - 1) * (potential.hp / 100) * growthFactors.hp),
    speed: baseStats.speed,
  };
}

/**
 * 创建帕鲁个体实例的选项
 */
export interface CreatePaluInstanceOptions {
  sex?: Sex;
  level?: number;
  exp?: number;
  growthPotential?: GrowthPotential;
  currentWork?: WorkType | null;
}

/**
 * 根据物种模板创建帕鲁个体实例
 * @param speciesCode 物种编号
 * @param options 可选配置
 * @returns 帕鲁个体实例或null（如果物种不存在）
 */
export function createPaluInstance(
  speciesCode: number,
  options: CreatePaluInstanceOptions = {}
): PaluInstance | null {
  const species = getPaluSpecies(speciesCode);
  if (!species) {
    console.error(`物种编号 ${speciesCode} 不存在`);
    return null;
  }
  
  const {
    sex = Math.random() > 0.5 ? 'male' : 'female',
    level = 1,
    exp = 0,
    growthPotential = generateRandomPotential(),
    currentWork = null
  } = options;
  
  const currentBattleStats = calculateBattleStats(
    species.baseStats,
    species.growthFactors,
    level,
    growthPotential
  );
  
  return {
    id: `${speciesCode}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    speciesCode,
    sex,
    level,
    exp,
    growthPotential,
    currentBattleStats,
    currentWork
  };
}

/**
 * 兼容性：保持原有的PALU_LIST格式
 * 将物种模板转换为旧格式的Palu对象
 */
export const PALU_LIST: Palu[] = PALU_SPECIES_LIST.map(species => ({
  code: species.code,
  name: species.name,
  sex: 'male' as Sex,
  level: 1,
  exp: 0,
  elements: species.elements,
  battleStats: {
    attack: species.baseStats.attack,
    defense: species.baseStats.defense,
    hp: species.baseStats.hp,
    speed: species.baseStats.speed,
  },
  growthFactors: species.growthFactors,
  growthPotential: {
    attack: 50,
    defense: 50,
    hp: 50,
  },
  workSuitability: species.workSuitability,
  currentWork: null,
  partnerSkillId: species.partnerSkillId,
  activeSkillIds: species.activeSkillIds || [],
  passiveSkillIds: species.passiveSkillIds || [],
  notes: species.notes,
}));
