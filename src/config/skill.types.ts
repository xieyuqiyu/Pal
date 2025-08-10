// 技能类型定义

/** 被动技能数值效果 */
export interface PassiveEffect {
  attackPct?: number       // 攻击提升百分比（0.2 = +20%）
  defensePct?: number      // 防御提升百分比
  hpMaxPct?: number        // 生命上限提升百分比
  moveSpeedPct?: number    // 移动速度提升百分比
  workSpeedPct?: number    // 工作速度提升百分比
  elementDamageBonusPct?: Partial<Record<string, number>> // 元素增伤
  elementDamageReductionPct?: Partial<Record<string, number>> // 元素减伤
  specials?: string[]      // 特殊效果关键字
}

/** 被动技能定义 */
export interface PassiveSkill {
  id: string               // 英文唯一 ID
  name: string             // 中文技能名
  description?: string     // 技能描述
  effect: PassiveEffect    // 技能效果
  tags?: string[]          // 分类标签
}
