<template>
  <div class="game-container">
    <h1>基本游戏流程</h1>
    
    <!-- 主游戏区域 -->
    <div class="game-layout">
      <!-- 左侧：建筑区域 -->
      <div class="buildings-section">
        <h2>🏭 建筑区域</h2>
        
        <!-- 手工台 -->
        <div class="building-card">
          <div class="building-header">
            <h3>🔨 手工台</h3>
            <span class="building-status">{{ getWorkingStatus('handiwork') }}</span>
          </div>
          <div class="building-content">
            <!-- 放置的帕鲁 -->
            <div class="assigned-palu">
              <div v-if="buildings.handcraftStation.assignedPalu" class="palu-slot occupied">
                <div class="palu-info">
                  <span class="palu-name">{{ buildings.handcraftStation.assignedPalu.name }}</span>
                  <span class="work-level">Lv.{{ buildings.handcraftStation.assignedPalu.workLevel }}</span>
                </div>
                <button @click="removePalu('handcraftStation')" class="remove-btn">移除</button>
              </div>
              <div v-else class="palu-slot empty" @click="showPaluSelector('handcraftStation')">
                点击放置帕鲁
              </div>
            </div>
            
            <!-- 当前生产 -->
            <div class="production-info" v-if="buildings.handcraftStation.currentProduction">
              <div class="production-item">
                <span>制作中：{{ getItemName(buildings.handcraftStation.currentProduction.itemId) }}</span>
                <div class="progress-bar">
                  <div class="progress-fill" :style="{ width: buildings.handcraftStation.currentProduction.progress + '%' }"></div>
                </div>
                <span class="progress-text">{{ Math.floor(buildings.handcraftStation.currentProduction.progress) }}%</span>
              </div>
            </div>
            
            <!-- 可制作配方 -->
            <div class="recipes">
              <h4>可制作配方</h4>
              <div class="recipe-list">
                <button v-for="recipe in handcraftRecipes" :key="recipe.itemId" 
                        @click="startProduction('handcraftStation', recipe)"
                        :disabled="!canCraft(recipe) || buildings.handcraftStation.currentProduction"
                        class="recipe-btn">
                  {{ getItemName(recipe.itemId) }} ({{ recipe.workload }}工作量)
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 伐木场 -->
        <div class="building-card">
          <div class="building-header">
            <h3>🪵 伐木场</h3>
            <span class="building-status">{{ getWorkingStatus('lumber') }}</span>
          </div>
          <div class="building-content">
            <!-- 放置的帕鲁 -->
            <div class="assigned-palu">
              <div v-if="buildings.lumberMill.assignedPalu" class="palu-slot occupied">
                <div class="palu-info">
                  <span class="palu-name">{{ buildings.lumberMill.assignedPalu.name }}</span>
                  <span class="work-level">Lv.{{ buildings.lumberMill.assignedPalu.workLevel }}</span>
                </div>
                <button @click="removePalu('lumberMill')" class="remove-btn">移除</button>
              </div>
              <div v-else class="palu-slot empty" @click="showPaluSelector('lumberMill')">
                点击放置帕鲁
              </div>
            </div>
            
            <!-- 当前生产 -->
            <div class="production-info" v-if="buildings.lumberMill.currentProduction">
              <div class="production-item">
                <span>采集中：{{ getItemName(buildings.lumberMill.currentProduction.itemId) }}</span>
                <div class="progress-bar">
                  <div class="progress-fill" :style="{ width: buildings.lumberMill.currentProduction.progress + '%' }"></div>
                </div>
                <span class="progress-text">{{ Math.floor(buildings.lumberMill.currentProduction.progress) }}%</span>
              </div>
            </div>
            
            <!-- 可采集资源 -->
            <div class="recipes">
              <h4>可采集资源</h4>
              <div class="recipe-list">
                <button v-for="recipe in lumberRecipes" :key="recipe.itemId" 
                        @click="startProduction('lumberMill', recipe)"
                        :disabled="buildings.lumberMill.currentProduction"
                        class="recipe-btn">
                  {{ getItemName(recipe.itemId) }} ({{ recipe.workload }}工作量)
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 矿场 -->
        <div class="building-card">
          <div class="building-header">
            <h3>⛏️ 矿场</h3>
            <span class="building-status">{{ getWorkingStatus('mining') }}</span>
          </div>
          <div class="building-content">
            <!-- 放置的帕鲁 -->
            <div class="assigned-palu">
              <div v-if="buildings.mine.assignedPalu" class="palu-slot occupied">
                <div class="palu-info">
                  <span class="palu-name">{{ buildings.mine.assignedPalu.name }}</span>
                  <span class="work-level">Lv.{{ buildings.mine.assignedPalu.workLevel }}</span>
                </div>
                <button @click="removePalu('mine')" class="remove-btn">移除</button>
              </div>
              <div v-else class="palu-slot empty" @click="showPaluSelector('mine')">
                点击放置帕鲁
              </div>
            </div>
            
            <!-- 当前生产 -->
            <div class="production-info" v-if="buildings.mine.currentProduction">
              <div class="production-item">
                <span>挖掘中：{{ getItemName(buildings.mine.currentProduction.itemId) }}</span>
                <div class="progress-bar">
                  <div class="progress-fill" :style="{ width: buildings.mine.currentProduction.progress + '%' }"></div>
                </div>
                <span class="progress-text">{{ Math.floor(buildings.mine.currentProduction.progress) }}%</span>
              </div>
            </div>
            
            <!-- 可挖掘资源 -->
            <div class="recipes">
              <h4>可挖掘资源</h4>
              <div class="recipe-list">
                <button v-for="recipe in miningRecipes" :key="recipe.itemId" 
                        @click="startProduction('mine', recipe)"
                        :disabled="buildings.mine.currentProduction"
                        class="recipe-btn">
                  {{ getItemName(recipe.itemId) }} ({{ recipe.workload }}工作量)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 右侧：仓库与帕鲁管理 -->
      <div class="storage-section">
        <!-- 仓库 -->
        <div class="storage-card">
          <h2>📦 仓库</h2>
          <div class="storage-grid">
            <div v-for="(item, index) in storageItems" :key="index" class="storage-slot">
              <div v-if="item" class="item-display">
                <span class="item-name">{{ item.name }}</span>
                <span class="item-count">{{ item.count }}</span>
              </div>
              <div v-else class="empty-slot">空</div>
            </div>
          </div>
        </div>
        
        <!-- 帕鲁管理 -->
        <div class="palu-management">
          <h2>🐾 帕鲁管理</h2>
          <div class="available-palu">
            <h3>可用帕鲁</h3>
            <div class="palu-grid">
              <div v-for="palu in availablePalu" :key="palu.id" class="palu-item">
                <div class="palu-info">
                  <span class="palu-name">{{ palu.name }}</span>
                  <span class="palu-level">Lv.{{ palu.level }}</span>
                </div>
                <div class="work-suitability">
                  <span v-for="(level, workType) in palu.workSuitability" :key="workType" class="work-tag">
                    {{ getWorkTypeLabel(workType) }}:{{ level }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 帕鲁选择弹窗 -->
    <div v-if="showSelector" class="modal-overlay" @click="hideSelector">
      <div class="selector-modal" @click.stop>
        <h3>选择帕鲁</h3>
        <div class="selector-grid">
          <div v-for="palu in getAvailablePaluForWork(selectedBuildingType)" :key="palu.id" 
               class="selector-item" @click="assignPalu(palu)">
            <span class="palu-name">{{ palu.name }}</span>
            <span class="work-level">{{ getWorkTypeLabel(selectedBuildingType) }}:{{ palu.workSuitability[selectedBuildingType] || 0 }}</span>
          </div>
        </div>
        <button @click="hideSelector" class="close-btn">关闭</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { createPaluInstance, getPaluSpecies } from './data/palu/index'
import { getMaterialById } from './data/items/materials'
import type { WorkType, WorkSuitability, PaluInstance } from './config/palu.types'

/**
 * 工作类型标签映射
 */
import { WORK_TYPE_LABELS, WORK_LEVEL_MULTIPLIERS, BASE_WORK_SPEEDS, getWorkTypeLabel, getWorkLevelMultiplier, getBaseWorkSpeed } from './config/work.config'

// 工作相关常量已统一导入自 config/work.config.ts

/**
 * 生产配方定义
 */
interface Recipe {
  itemId: string
  amount: number
  workload: number
  workType: WorkType
}

/**
 * 建筑生产状态
 */
interface ProductionState {
  itemId: string
  amount: number
  progress: number
  workload: number
  startTime: number
}

/**
 * 建筑定义
 */
interface Building {
  assignedPalu: (PaluInstance & { workLevel: number }) | null
  currentProduction: ProductionState | null
  workType: WorkType
}

/**
 * 仓库物品
 */
interface StorageItem {
  id: string
  name: string
  count: number
}

/**
 * 扩展的帕鲁实例接口，包含物种信息
 */
interface ExtendedPaluInstance extends PaluInstance {
  name: string
  workSuitability: WorkSuitability
}

// 响应式数据
const availablePalu = ref<ExtendedPaluInstance[]>([])
const buildings = ref<{
  handcraftStation: Building
  lumberMill: Building
  mine: Building
}>({
  handcraftStation: {
    assignedPalu: null,
    currentProduction: null,
    workType: 'handiwork'
  },
  lumberMill: {
    assignedPalu: null,
    currentProduction: null,
    workType: 'lumber'
  },
  mine: {
    assignedPalu: null,
    currentProduction: null,
    workType: 'mining'
  }
})

const storage = ref<Map<string, number>>(new Map())
const showSelector = ref(false)
const selectedBuildingKey = ref<string>('')
const selectedBuildingType = ref<WorkType>('handiwork')

// 生产配方
const handcraftRecipes: Recipe[] = [
  { itemId: 'fiber', amount: 3, workload: 50, workType: 'handiwork' },
  { itemId: 'cloth', amount: 1, workload: 100, workType: 'handiwork' }
]

const lumberRecipes: Recipe[] = [
  { itemId: 'wood', amount: 5, workload: 80, workType: 'lumber' },
  { itemId: 'fiber', amount: 2, workload: 60, workType: 'lumber' }
]

const miningRecipes: Recipe[] = [
  { itemId: 'stone', amount: 4, workload: 90, workType: 'mining' },
  { itemId: 'ore', amount: 2, workload: 120, workType: 'mining' },
  { itemId: 'coal', amount: 1, workload: 150, workType: 'mining' }
]

/**
 * 计算仓库显示物品
 */
const storageItems = computed(() => {
  const items: (StorageItem | null)[] = []
  const storageMap = storage.value
  
  // 显示前12个槽位
  for (let i = 0; i < 12; i++) {
    const entries = Array.from(storageMap.entries())
    if (i < entries.length) {
      const [id, count] = entries[i]
      const item = getMaterialById(id)
      if (item && count > 0) {
        items.push({
          id,
          name: item.name,
          count
        })
      } else {
        items.push(null)
      }
    } else {
      items.push(null)
    }
  }
  
  return items
})

/**
 * 初始化帕鲁数据
 */
const initializePalu = (): void => {
  // 创建几个测试帕鲁
  for (let i = 0; i < 5; i++) {
    const instance = createPaluInstance(1, {
      level: Math.floor(Math.random() * 10) + 1,
      growthPotential: {
        attack: Math.floor(Math.random() * 40) + 60,
        defense: Math.floor(Math.random() * 40) + 60,
        hp: Math.floor(Math.random() * 40) + 60
      }
    })
    if (instance) {
      const species = getPaluSpecies(instance.speciesCode)
      if (species) {
        const extendedInstance: ExtendedPaluInstance = {
          ...instance,
          name: species.name,
          workSuitability: species.workSuitability
        }
        availablePalu.value.push(extendedInstance)
      }
    }
  }
  
  // 添加一些初始物品到仓库
  storage.value.set('wood', 10)
  storage.value.set('stone', 5)
  storage.value.set('fiber', 3)
}

// 使用统一的 getWorkTypeLabel（来自 config/work.config.ts）

/**
 * 获取物品名称
 */
const getItemName = (itemId: string): string => {
  const item = getMaterialById(itemId)
  return item ? item.name : itemId
}

/**
 * 获取建筑工作状态
 */
const getWorkingStatus = (workType: WorkType): string => {
  const building = Object.values(buildings.value).find(b => b.workType === workType)
  if (!building) return '未激活'
  if (!building.assignedPalu) return '无帕鲁'
  if (building.currentProduction) return '工作中'
  return '等待指令'
}

/**
 * 显示帕鲁选择器
 */
const showPaluSelector = (buildingKey: string): void => {
  const building = buildings.value[buildingKey as keyof typeof buildings.value]
  selectedBuildingKey.value = buildingKey
  selectedBuildingType.value = building.workType
  showSelector.value = true
}

/**
 * 隐藏帕鲁选择器
 */
const hideSelector = (): void => {
  showSelector.value = false
  selectedBuildingKey.value = ''
}

/**
 * 获取可用于特定工作的帕鲁
 */
const getAvailablePaluForWork = (workType: WorkType) => {
  return availablePalu.value.filter(palu => {
    // 检查帕鲁是否有这项工作能力
    return palu.workSuitability[workType] !== undefined &&
           // 确保帕鲁未被分配到其他建筑
           !Object.values(buildings.value).some(building => 
             building.assignedPalu?.id === palu.id
           )
  })
}

/**
 * 分配帕鲁到建筑
 */
const assignPalu = (palu: ExtendedPaluInstance): void => {
  const buildingKey = selectedBuildingKey.value as keyof typeof buildings.value
  const building = buildings.value[buildingKey]
  
  if (palu.workSuitability[building.workType]) {
    building.assignedPalu = {
      ...palu,
      workLevel: palu.workSuitability[building.workType]!
    }
  }
  
  hideSelector()
}

/**
 * 移除帕鲁
 */
const removePalu = (buildingKey: string): void => {
  const building = buildings.value[buildingKey as keyof typeof buildings.value]
  building.assignedPalu = null
  building.currentProduction = null
}

/**
 * 检查是否可以制作
 */
const canCraft = (recipe: Recipe): boolean => {
  // 对于手工制作，暂时不检查材料需求
  return true
}

/**
 * 开始生产
 */
const startProduction = (buildingKey: string, recipe: Recipe): void => {
  const building = buildings.value[buildingKey as keyof typeof buildings.value]
  
  if (!building.assignedPalu || building.currentProduction) return
  
  building.currentProduction = {
    itemId: recipe.itemId,
    amount: recipe.amount,
    progress: 0,
    workload: recipe.workload,
    startTime: Date.now()
  }
}

/**
 * 计算生产进度
 */
const updateProduction = (): void => {
  Object.values(buildings.value).forEach(building => {
    if (building.currentProduction && building.assignedPalu) {
      const production = building.currentProduction
      const palu = building.assignedPalu
      
      // 计算工作速度：基础速度 × 工作等级倍率
      const baseSpeed = BASE_WORK_SPEEDS[building.workType] || 1
      const levelMultiplier = WORK_LEVEL_MULTIPLIERS[palu.workLevel as keyof typeof WORK_LEVEL_MULTIPLIERS] || 1
      const workSpeed = baseSpeed * levelMultiplier
      
      // 计算已用时间（秒）
      const elapsedTime = (Date.now() - production.startTime) / 1000
      const completedWork = elapsedTime * workSpeed
      
      // 更新进度
      production.progress = Math.min((completedWork / production.workload) * 100, 100)
      
      // 检查是否完成
      if (production.progress >= 100) {
        // 添加到仓库
        const currentCount = storage.value.get(production.itemId) || 0
        storage.value.set(production.itemId, currentCount + production.amount)
        
        // 清除生产状态
        building.currentProduction = null
      }
    }
  })
}

// 生产更新定时器
let productionTimer: number | null = null

onMounted(() => {
  initializePalu()
  
  // 启动生产更新定时器
  productionTimer = window.setInterval(updateProduction, 100) // 每100ms更新一次
})

onUnmounted(() => {
  if (productionTimer) {
    clearInterval(productionTimer)
  }
})
</script>

<style scoped>
.game-container {
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

.game-layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  margin-top: 20px;
}

/* 建筑区域 */
.buildings-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.building-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 20px;
  border: 2px solid #e5e7eb;
}

.building-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e5e7eb;
}

.building-header h3 {
  margin: 0;
  color: #374151;
}

.building-status {
  padding: 4px 12px;
  background: #f3f4f6;
  border-radius: 6px;
  font-size: 12px;
  color: #6b7280;
}

/* 帕鲁放置区域 */
.assigned-palu {
  margin-bottom: 20px;
}

.palu-slot {
  padding: 15px;
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.palu-slot.empty {
  color: #9ca3af;
}

.palu-slot.empty:hover {
  border-color: #6366f1;
  background: #f8faff;
}

.palu-slot.occupied {
  border: 2px solid #10b981;
  background: #ecfdf5;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.palu-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.palu-name {
  font-weight: bold;
  color: #065f46;
}

.work-level {
  font-size: 12px;
  color: #047857;
}

.remove-btn {
  background: #ef4444;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.remove-btn:hover {
  background: #dc2626;
}

/* 生产信息 */
.production-info {
  margin-bottom: 20px;
  padding: 15px;
  background: #fffbeb;
  border-radius: 8px;
  border: 1px solid #fbbf24;
}

.production-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #10b981;
  transition: width 0.2s;
}

.progress-text {
  font-size: 12px;
  color: #6b7280;
  text-align: center;
}

/* 配方区域 */
.recipes h4 {
  margin: 0 0 10px 0;
  color: #374151;
}

.recipe-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.recipe-btn {
  padding: 8px 12px;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.2s;
}

.recipe-btn:hover:not(:disabled) {
  background: #4f46e5;
}

.recipe-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

/* 仓库区域 */
.storage-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.storage-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 20px;
  border: 2px solid #e5e7eb;
}

.storage-card h2 {
  margin: 0 0 15px 0;
  color: #374151;
}

.storage-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.storage-slot {
  aspect-ratio: 1;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px;
  font-size: 12px;
}

.item-display {
  text-align: center;
}

.item-name {
  display: block;
  font-weight: bold;
  color: #374151;
  margin-bottom: 4px;
}

.item-count {
  color: #6b7280;
}

.empty-slot {
  color: #9ca3af;
}

/* 帕鲁管理 */
.palu-management {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 20px;
  border: 2px solid #e5e7eb;
}

.palu-management h2,
.palu-management h3 {
  margin: 0 0 15px 0;
  color: #374151;
}

.palu-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.palu-item {
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #f9fafb;
}

.palu-item .palu-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.palu-item .palu-name {
  font-weight: bold;
  color: #374151;
}

.palu-item .palu-level {
  color: #6b7280;
  font-size: 12px;
}

.work-suitability {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.work-tag {
  background: #e0e7ff;
  color: #3730a3;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 10px;
}

/* 模态框 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.selector-modal {
  background: white;
  border-radius: 12px;
  padding: 20px;
  max-width: 400px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
}

.selector-modal h3 {
  margin: 0 0 15px 0;
  color: #374151;
}

.selector-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 300px;
  overflow-y: auto;
  margin-bottom: 15px;
}

.selector-item {
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.selector-item:hover {
  border-color: #6366f1;
  background: #f8faff;
}

.close-btn {
  width: 100%;
  padding: 10px;
  background: #6b7280;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.close-btn:hover {
  background: #4b5563;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .game-layout {
    grid-template-columns: 1fr;
  }
  
  .storage-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 768px) {
  .game-container {
    padding: 10px;
  }
  
  .storage-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .recipe-list {
    flex-direction: column;
  }
  
  .recipe-btn {
    width: 100%;
  }
}
</style>