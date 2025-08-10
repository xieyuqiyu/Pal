// 物品类型表
// src/types/item.types.ts

/** 物品唯一 ID（你后续自定义，如 'wood', 'iron_ingot' 等） */
export type ItemId = string

/** 物品稀有度（可按需扩展/精简） */
export type ItemRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' // 物品稀有度中文映射
export const ITEM_RARITY_LABELS: Record<ItemRarity, string> = {
  common: '普通',
  uncommon: '稀有',
  rare: '史诗',
  epic: '传说',
  legendary: '传奇'
}



/** 物品分类（按你的菜单） */
export type ItemCategory =
  | 'weapon'            // 武器
  | 'pal_sphere'        // 帕鲁球
  | 'pal_sphere_module' // 帕鲁球模块
  | 'armor'             // 防具
  | 'accessory'         // 装饰
  | 'material'          // 素材
  | 'consumable'        // 消耗品
  | 'ammo'              // 弹药
  | 'ingredient'        // 食材
  | 'key_item'          // 重要物品
  | 'glider'            // 滑翔伞
  | 'blueprint'         // 设计图

/** 分类中文映射（仅用于 UI 显示） */
export const ITEM_CATEGORY_LABELS: Record<ItemCategory, string> = {
  weapon: '武器',
  pal_sphere: '帕鲁球',
  pal_sphere_module: '帕鲁球模块',
  armor: '防具',
  accessory: '装饰',
  material: '素材',
  consumable: '消耗品',
  ammo: '弹药',
  ingredient: '食材',
  key_item: '重要物品',
  glider: '滑翔伞',
  blueprint: '设计图',
}

/** 通用物品基础结构（所有类别共享的最小字段） */
export interface ItemBase {
  id: ItemId            // 唯一标识
  name: string          // 名称（中文/多语言由你控制）
  category: ItemCategory
  rarity?: ItemRarity
  stack?: number        // 堆叠上限（不填表示不限或由系统默认）
  desc?: string         // 简介
  icon?: string         // 图标资源路径/键（可选）
  tags?: string[]       // 自定义标签（过滤/搜索用）
}

/** 各分类可选的详情结构（先留空位，后续你需要再补字段） */
export interface WeaponDetail {}     // 例：attack, durability, element…
export interface ArmorDetail {}      // 例：defense, slot…
export interface AccessoryDetail {}  // 例：bonus stats…
export interface PalSphereDetail {}  // 例：captureRate, tier…
export interface PalSphereModuleDetail {} // 例：moduleEffect…
export interface MaterialDetail {}   // 例：grade…
export interface ConsumableDetail {} // 例：heal, buffDuration…
export interface AmmoDetail {}       // 例：damageType…
export interface IngredientDetail {} // 例：nutrition…
export interface KeyItemDetail {}    // 例：questId…
export interface GliderDetail {}     // 例：staminaUse, speedBonus…
export interface BlueprintDetail {}  // 例：unlocksRecipeId…

/** 分类→详情的映射（用于把 Item 做成“区分联合类型”） */
export type ItemDetailMap = {
  weapon: WeaponDetail
  pal_sphere: PalSphereDetail
  pal_sphere_module: PalSphereModuleDetail
  armor: ArmorDetail
  accessory: AccessoryDetail
  material: MaterialDetail
  consumable: ConsumableDetail
  ammo: AmmoDetail
  ingredient: IngredientDetail
  key_item: KeyItemDetail
  glider: GliderDetail
  blueprint: BlueprintDetail
}

/** 区分联合：不同分类可以带不同的 detail（可选） */
export type Item =
  | (ItemBase & { category: 'weapon'; detail?: WeaponDetail })
  | (ItemBase & { category: 'pal_sphere'; detail?: PalSphereDetail })
  | (ItemBase & { category: 'pal_sphere_module'; detail?: PalSphereModuleDetail })
  | (ItemBase & { category: 'armor'; detail?: ArmorDetail })
  | (ItemBase & { category: 'accessory'; detail?: AccessoryDetail })
  | (ItemBase & { category: 'material'; detail?: MaterialDetail })
  | (ItemBase & { category: 'consumable'; detail?: ConsumableDetail })
  | (ItemBase & { category: 'ammo'; detail?: AmmoDetail })
  | (ItemBase & { category: 'ingredient'; detail?: IngredientDetail })
  | (ItemBase & { category: 'key_item'; detail?: KeyItemDetail })
  | (ItemBase & { category: 'glider'; detail?: GliderDetail })
  | (ItemBase & { category: 'blueprint'; detail?: BlueprintDetail })
