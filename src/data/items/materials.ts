// src/data/items/materials.ts

import type { Item } from '../../config/item.types'

/**
 * 基础素材 - 木头
 */
export const WOOD: Item = {
  id: 'wood',
  name: '木头',
  category: 'material',
  rarity: 'common',
  stack: 999,
  desc: '制造建筑物及物品的材料。主要通过伐木获得。',
  icon: '/assets/items/wood.png',
  tags: ['资源', '建材', '基础素材'],
  detail: {}
}

/**
 * 货币 - 金币
 */
export const GOLD_COIN: Item = {
  id: 'gold_coin',
  name: '金币',
  category: 'material',
  rarity: 'common',
  stack: 999999,
  desc: '可在帕洛斯群岛交易的货币。交给商人可兑换物品或帕鲁。',
  icon: '/assets/items/gold_coin.png',
  tags: ['货币', '交易'],
  detail: {}
}

/**
 * 基础素材 - 石头
 */
export const STONE: Item = {
  id: 'stone',
  name: '石头',
  category: 'material',
  rarity: 'common',
  stack: 999,
  desc: '建筑物及物品的材料。可通过开采石头获得。',
  icon: '/assets/items/stone.png',
  tags: ['资源', '建材', '基础素材'],
  detail: {}
}

/**
 * 基础素材 - 纤维
 */
export const FIBER: Item = {
  id: 'fiber',
  name: '纤维',
  category: 'material',
  rarity: 'common',
  stack: 999,
  desc: '可从树木中采取的纤维。是制作弓等的素材。',
  icon: '/assets/items/fiber.png',
  tags: ['资源', '制作材料'],
  detail: {}
}

/**
 * 动物素材 - 皮革
 */
export const LEATHER: Item = {
  id: 'leather',
  name: '皮革',
  category: 'material',
  rarity: 'common',
  stack: 999,
  desc: '源自帕鲁的皮革，可用来制作防具。可从部分帕鲁身上取得。',
  icon: '/assets/items/leather.png',
  tags: ['动物素材', '防具材料'],
  detail: {}
}

/**
 * 动物素材 - 羊毛
 */
export const WOOL: Item = {
  id: 'wool',
  name: '羊毛',
  category: 'material',
  rarity: 'common',
  stack: 999,
  desc: '从羊型帕鲁身上获取的素材。是制作床及布的必要物品。',
  icon: '/assets/items/wool.png',
  tags: ['动物素材', '纺织材料'],
  detail: {}
}

/**
 * 矿物素材 - 矿石
 */
export const ORE: Item = {
  id: 'ore',
  name: '矿石',
  category: 'material',
  rarity: 'common',
  stack: 999,
  desc: '可用熔炉冶炼成金属锭。可在洞窟等处发现。据说有可探知矿石的帕鲁。',
  icon: '/assets/items/ore.png',
  tags: ['矿物', '冶炼材料'],
  detail: {}
}

/**
 * 矿物素材 - 石炭
 */
export const COAL: Item = {
  id: 'coal',
  name: '石炭',
  category: 'material',
  rarity: 'uncommon',
  stack: 999,
  desc: '可在洞窟中找到的石炭。是制作优质金属时必不可少的。',
  icon: '/assets/items/coal.png',
  tags: ['矿物', '燃料', '冶炼材料'],
  detail: {}
}

/**
 * 金属素材 - 金属锭
 */
export const METAL_INGOT: Item = {
  id: 'metal_ingot',
  name: '金属锭',
  category: 'material',
  rarity: 'uncommon',
  stack: 999,
  desc: '用于制作金属武器或防具的素材。将金属矿石放入熔炉内冶炼制成。',
  icon: '/assets/items/metal_ingot.png',
  tags: ['金属', '武器材料', '防具材料'],
  detail: {}
}

/**
 * 高级金属素材 - 精炼金属锭
 */
export const REFINED_METAL_INGOT: Item = {
  id: 'refined_metal_ingot',
  name: '精炼金属锭',
  category: 'material',
  rarity: 'rare',
  stack: 999,
  desc: '用于制作优质金属武器及防具的素材。将金属矿石与石炭放入炉中即可制作。',
  icon: '/assets/items/refined_metal_ingot.png',
  tags: ['高级金属', '优质武器材料', '优质防具材料'],
  detail: {}
}

/**
 * 纺织素材 - 布料
 */
export const CLOTH: Item = {
  id: 'cloth',
  name: '布料',
  category: 'material',
  rarity: 'uncommon',
  stack: 999,
  desc: '编织大量羊毛制成的优质的布。是制作优质防具时必不可少的。',
  icon: '/assets/items/cloth.png',
  tags: ['纺织品', '优质防具材料'],
  detail: {}
}

/**
 * 工业素材 - 原油
 */
export const CRUDE_OIL: Item = {
  id: 'crude_oil',
  name: '原油',
  category: 'material',
  rarity: 'uncommon',
  stack: 999,
  desc: '能够加工成各种制品的素材。可通过在油田设置原油提炼机来获得。',
  icon: '/assets/items/crude_oil.png',
  tags: ['工业原料', '能源'],
  detail: {}
}

/**
 * 神秘素材 - 世界树能量结晶
 */
export const WORLD_TREE_CRYSTAL: Item = {
  id: 'world_tree_crystal',
  name: '世界树能量结晶',
  category: 'material',
  rarity: 'epic',
  stack: 99,
  desc: '世界树能量的结晶。可用于制作超自然的物品或建筑物。',
  icon: '/assets/items/world_tree_crystal.png',
  tags: ['神秘素材', '超自然材料', '稀有'],
  detail: {}
}

/**
 * 宝石 - 红宝石
 */
export const RUBY: Item = {
  id: 'ruby',
  name: '红宝石',
  category: 'material',
  rarity: 'rare',
  stack: 99,
  desc: '闪耀着红光的宝石。可被商人高价收购。',
  icon: '/assets/items/ruby.png',
  tags: ['宝石', '贵重物品', '交易'],
  detail: {}
}

/**
 * 宝石 - 蓝宝石
 */
export const SAPPHIRE: Item = {
  id: 'sapphire',
  name: '蓝宝石',
  category: 'material',
  rarity: 'rare',
  stack: 99,
  desc: '闪耀着蓝光的宝石。可被商人高价收购。',
  icon: '/assets/items/sapphire.png',
  tags: ['宝石', '贵重物品', '交易'],
  detail: {}
}

/**
 * 宝石 - 绿宝石
 */
export const EMERALD: Item = {
  id: 'emerald',
  name: '绿宝石',
  category: 'material',
  rarity: 'rare',
  stack: 99,
  desc: '闪耀着绿光的宝石。可被商人高价收购。',
  icon: '/assets/items/emerald.png',
  tags: ['宝石', '贵重物品', '交易'],
  detail: {}
}

/**
 * 宝石 - 钻石
 */
export const DIAMOND: Item = {
  id: 'diamond',
  name: '钻石',
  category: 'material',
  rarity: 'epic',
  stack: 99,
  desc: '闪耀着璀璨光芒的稀有宝石。可被商人高价收购。',
  icon: '/assets/items/diamond.png',
  tags: ['宝石', '稀有宝石', '贵重物品', '交易'],
  detail: {}
}

/**
 * 种子 - 番茄种子
 */
export const TOMATO_SEEDS: Item = {
  id: 'tomato_seeds',
  name: '番茄种子',
  category: 'material',
  rarity: 'common',
  stack: 999,
  desc: '可培育出番茄的种子。是建造农园的必要物品。可从商人处购买。',
  icon: '/assets/items/tomato_seeds.png',
  tags: ['种子', '农业', '食材来源'],
  detail: {}
}

/**
 * 种子 - 生菜种子
 */
export const LETTUCE_SEEDS: Item = {
  id: 'lettuce_seeds',
  name: '生菜种子',
  category: 'material',
  rarity: 'common',
  stack: 999,
  desc: '可培育出生菜的种子。是建造农园的必要物品。可从商人处购买。',
  icon: '/assets/items/lettuce_seeds.png',
  tags: ['种子', '农业', '食材来源'],
  detail: {}
}

/**
 * 种子 - 小麦种子
 */
export const WHEAT_SEEDS: Item = {
  id: 'wheat_seeds',
  name: '小麦种子',
  category: 'material',
  rarity: 'common',
  stack: 999,
  desc: '可培育出小麦的种子。是建造农园的必要物品。可从商人处购买。',
  icon: '/assets/items/wheat_seeds.png',
  tags: ['种子', '农业', '食材来源'],
  detail: {}
}

/**
 * 高级金属素材 - 帕鲁金属锭
 */
export const PAL_METAL_INGOT: Item = {
  id: 'pal_metal_ingot',
  name: '帕鲁金属锭',
  category: 'material',
  rarity: 'epic',
  stack: 999,
  desc: '用于制作帕鲁金属制武器或防具的素材。此素材为金属与帕鲁矿之合金，强度更高。',
  icon: '/assets/items/pal_metal_ingot.png',
  tags: ['高级金属', '帕鲁合金', '顶级武器材料', '顶级防具材料'],
  detail: {}
}

/**
 * 特殊物品 - 巨大龙蛋
 */
export const HUGE_DRAGON_EGG: Item = {
  id: 'huge_dragon_egg',
  name: '巨大龙蛋',
  category: 'key_item',
  rarity: 'legendary',
  stack: 1,
  desc: '巨大龙蛋。能感受到庄严灵魂的蓬勃生气，彷彿某种奇特生物即将破壳而出。把它放进帕鲁蛋孵化器裡孵化吧。',
  icon: '/assets/items/huge_dragon_egg.png',
  tags: ['龙蛋', '孵化', '传说级', '稀有帕鲁'],
  detail: {}
}

/**
 * 古代素材 - 古代文明零件
 */
export const ANCIENT_CIVILIZATION_PARTS: Item = {
  id: 'ancient_civilization_parts',
  name: '古代文明零件',
  category: 'material',
  rarity: 'epic',
  stack: 99,
  desc: '从古代遗迹裡挖出的废品。其中蕴藏了许多失传技术的资讯。',
  icon: '/assets/items/ancient_parts.png',
  tags: ['古代遗物', '科技材料', '稀有'],
  detail: {}
}

/**
 * 所有素材的导出数组
 */
export const ALL_MATERIALS: Item[] = [
  WOOD,
  GOLD_COIN,
  STONE,
  FIBER,
  LEATHER,
  WOOL,
  ORE,
  COAL,
  METAL_INGOT,
  REFINED_METAL_INGOT,
  CLOTH,
  CRUDE_OIL,
  WORLD_TREE_CRYSTAL,
  RUBY,
  SAPPHIRE,
  EMERALD,
  DIAMOND,
  TOMATO_SEEDS,
  LETTUCE_SEEDS,
  WHEAT_SEEDS,
  PAL_METAL_INGOT,
  HUGE_DRAGON_EGG,
  ANCIENT_CIVILIZATION_PARTS
]

/**
 * 根据ID获取素材
 * @param id 素材ID
 * @returns 素材对象或undefined
 */
export function getMaterialById(id: string): Item | undefined {
  return ALL_MATERIALS.find(material => material.id === id)
}

/**
 * 根据稀有度筛选素材
 * @param rarity 稀有度
 * @returns 符合条件的素材数组
 */
export function getMaterialsByRarity(rarity: string): Item[] {
  return ALL_MATERIALS.filter(material => material.rarity === rarity)
}

/**
 * 根据标签筛选素材
 * @param tag 标签
 * @returns 符合条件的素材数组
 */
export function getMaterialsByTag(tag: string): Item[] {
  return ALL_MATERIALS.filter(material => material.tags?.includes(tag))
}
