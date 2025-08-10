import type { PassiveSkill } from './skill.types'

export const PASSIVE_SKILLS: Record<string, PassiveSkill> = {
  legendary: {
    id: 'legendary',
    name: '传说',
    description: '攻击+20%，防御+20%，移动速度+15%',
    effect: { attackPct: 0.2, defensePct: 0.2, moveSpeedPct: 0.15 },
    tags: ['rarity', 'buff']
  },
  rare: {
    id: 'rare',
    name: '稀有',
    description: '攻击+15%，工作速度+15%',
    effect: { attackPct: 0.15, workSpeedPct: 0.15 },
    tags: ['rarity', 'buff']
  }
}
