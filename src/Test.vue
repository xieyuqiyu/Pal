<template>
  <div class="test-container">
    <h1>帕鲁配置测试</h1>
    
    <!-- 控制按钮 -->
    <div class="control-section">
      <button class="random-btn" @click="generateRandomLamball">
        🎲 随机生成绵悠悠
      </button>
    </div>
    
    <!-- 帕鲁卡片 -->
    <div class="palu-card" v-if="lamball">
      <div class="card-header">
        <h2 class="palu-name">{{ lamball.name }}</h2>
        <span class="palu-code">#{{ String(lamball.code).padStart(3, '0') }}</span>
      </div>
      
      <!-- 左右对比布局 -->
      <div class="comparison-layout">
        <!-- 左侧：基本信息 -->
        <div class="left-panel">
          <div class="panel-header">
            <h3>基本信息</h3>
          </div>
          
          <!-- 基本信息 -->
          <div class="info-section">
            <div class="info-grid">
              <div class="info-item">
                <span class="label">性别:</span>
                <span class="value">{{ sexLabel }}</span>
              </div>
              <div class="info-item">
                <span class="label">等级:</span>
                <span class="value">{{ lamball.level }}</span>
              </div>
              <div class="info-item">
                <span class="label">经验:</span>
                <span class="value">{{ lamball.exp }}</span>
              </div>
              <div class="info-item">
                <span class="label">元素:</span>
                <span class="value">{{ elementsLabel }}</span>
              </div>
            </div>
          </div>
          
          <!-- 当前战斗属性 -->
          <div class="info-section">
            <h4>当前战斗属性 <span class="calculation-note">(等级 {{ lamball.level }})</span></h4>
            <div class="stats-grid">
              <div class="stat-item">
                <div class="stat-main">
                  <span class="stat-label">攻击力</span>
                  <span class="stat-value">{{ lamball.battleStats.attack }}</span>
                </div>
                <span class="stat-detail">基础{{ LAMBALL_BASE_STATS.attack }} + 成长{{ lamball.battleStats.attack - LAMBALL_BASE_STATS.attack }}</span>
              </div>
              <div class="stat-item">
                <div class="stat-main">
                  <span class="stat-label">防御力</span>
                  <span class="stat-value">{{ lamball.battleStats.defense }}</span>
                </div>
                <span class="stat-detail">基础{{ LAMBALL_BASE_STATS.defense }} + 成长{{ lamball.battleStats.defense - LAMBALL_BASE_STATS.defense }}</span>
              </div>
              <div class="stat-item">
                <div class="stat-main">
                  <span class="stat-label">生命值</span>
                  <span class="stat-value">{{ lamball.battleStats.hp }}</span>
                </div>
                <span class="stat-detail">基础{{ LAMBALL_BASE_STATS.hp }} + 成长{{ lamball.battleStats.hp - LAMBALL_BASE_STATS.hp }}</span>
              </div>
            </div>
          </div>
          
          <!-- 成长潜力 -->
          <div class="info-section">
            <h4>成长潜力</h4>
            <div class="potential-grid">
              <div class="potential-item">
                <span class="potential-label">攻击潜力</span>
                <div class="potential-bar">
                  <div class="potential-fill" :style="{ width: lamball.growthPotential.attack + '%' }"></div>
                  <span class="potential-text">{{ lamball.growthPotential.attack }}</span>
                </div>
              </div>
              <div class="potential-item">
                <span class="potential-label">防御潜力</span>
                <div class="potential-bar">
                  <div class="potential-fill" :style="{ width: lamball.growthPotential.defense + '%' }"></div>
                  <span class="potential-text">{{ lamball.growthPotential.defense }}</span>
                </div>
              </div>
              <div class="potential-item">
                <span class="potential-label">生命潜力</span>
                <div class="potential-bar">
                  <div class="potential-fill" :style="{ width: lamball.growthPotential.hp + '%' }"></div>
                  <span class="potential-text">{{ lamball.growthPotential.hp }}</span>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 工作适应性 -->
          <div class="info-section">
            <h4>工作适应性</h4>
            <div class="work-grid">
              <div v-for="(level, workType) in lamball.workSuitability" :key="workType" class="work-item">
                <span class="work-label">{{ getWorkTypeLabel(workType) }}</span>
                <span class="work-level">Lv.{{ level }}</span>
              </div>
            </div>
          </div>
          
          <!-- 备注 -->
          <div class="info-section" v-if="lamball.notes">
            <h4>备注</h4>
            <p class="notes">{{ lamball.notes }}</p>
          </div>
        </div>
        
        <!-- 右侧：满级属性 -->
        <div class="right-panel">
          <div class="panel-header">
            <h3>满级属性预览</h3>
            <span class="level-badge">50级</span>
          </div>
          
          <!-- 满级战斗属性 -->
          <div class="info-section">
            <h4>满级战斗属性</h4>
            <div class="max-stats-grid">
              <div class="max-stat-item">
                <div class="max-stat-main">
                  <span class="max-stat-label">最大攻击力</span>
                  <span class="max-stat-value">{{ maxLevelStats.attack }}</span>
                </div>
                <div class="max-stat-comparison">
                  <span class="current-vs-max">当前: {{ lamball.battleStats.attack }}</span>
                  <span class="growth-potential">+{{ maxLevelStats.attack - lamball.battleStats.attack }}</span>
                </div>
              </div>
              <div class="max-stat-item">
                <div class="max-stat-main">
                  <span class="max-stat-label">最大防御力</span>
                  <span class="max-stat-value">{{ maxLevelStats.defense }}</span>
                </div>
                <div class="max-stat-comparison">
                  <span class="current-vs-max">当前: {{ lamball.battleStats.defense }}</span>
                  <span class="growth-potential">+{{ maxLevelStats.defense - lamball.battleStats.defense }}</span>
                </div>
              </div>
              <div class="max-stat-item">
                <div class="max-stat-main">
                  <span class="max-stat-label">最大生命值</span>
                  <span class="max-stat-value">{{ maxLevelStats.hp }}</span>
                </div>
                <div class="max-stat-comparison">
                  <span class="current-vs-max">当前: {{ lamball.battleStats.hp }}</span>
                  <span class="growth-potential">+{{ maxLevelStats.hp - lamball.battleStats.hp }}</span>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 成长分析 -->
          <div class="info-section">
            <h4>成长分析</h4>
            <div class="growth-analysis">
              <div class="analysis-item">
                <span class="analysis-label">攻击成长系数:</span>
                <span class="analysis-value">{{ LAMBALL_GROWTH_FACTORS.attack }}</span>
              </div>
              <div class="analysis-item">
                <span class="analysis-label">防御成长系数:</span>
                <span class="analysis-value">{{ LAMBALL_GROWTH_FACTORS.defense }}</span>
              </div>
              <div class="analysis-item">
                <span class="analysis-label">生命成长系数:</span>
                <span class="analysis-value">{{ LAMBALL_GROWTH_FACTORS.hp }}</span>
              </div>
            </div>
          </div>
          
          <!-- 潜力影响说明 -->
          <div class="info-section">
            <h4>潜力影响</h4>
            <div class="potential-impact">
              <p class="impact-note">当前潜力值将影响最终属性：</p>
              <div class="impact-list">
                <div class="impact-item">
                  <span class="impact-stat">攻击潜力 {{ lamball.growthPotential.attack }}%</span>
                  <span class="impact-effect">影响最大攻击力</span>
                </div>
                <div class="impact-item">
                  <span class="impact-stat">防御潜力 {{ lamball.growthPotential.defense }}%</span>
                  <span class="impact-effect">影响最大防御力</span>
                </div>
                <div class="impact-item">
                  <span class="impact-stat">生命潜力 {{ lamball.growthPotential.hp }}%</span>
                  <span class="impact-effect">影响最大生命值</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { createPaluInstance, getPaluSpecies } from './data/palu/index'
import { ELEMENT_LABELS } from './config/palu.types'
import type { WorkType, Palu, PaluInstance } from './config/palu.types'
import { calculateMaxStats, type BaseStats, type GrowthFactors, type Potential } from './utils/stat-calculator'
import { WORK_TYPE_LABELS as WORK_TYPE_LABELS_CONFIG, getWorkTypeLabel } from './config/work.config'



/**
 * 生成指定范围内的随机整数
 * @param min 最小值
 * @param max 最大值
 * @returns 随机整数
 */
const randomInt = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * 生成随机性别
 * @returns 随机性别
 */
const randomSex = (): 'male' | 'female' => {
  return Math.random() > 0.5 ? 'male' : 'female'
}

/**
 * 获取绵悠悠物种模板
 */
const lambballSpecies = getPaluSpecies(1)
if (!lambballSpecies) {
  throw new Error('绵悠悠物种模板未找到')
}

/**
 * 绵悠悠基础属性配置（从物种模板获取）
 */
const LAMBALL_BASE_STATS: BaseStats = {
  attack: lambballSpecies.baseStats.attack,   // 基础攻击力
  defense: lambballSpecies.baseStats.defense, // 基础防御力
  hp: lambballSpecies.baseStats.hp            // 基础生命值
}

/**
 * 绵悠悠成长系数配置（从物种模板获取）
 */
const LAMBALL_GROWTH_FACTORS: GrowthFactors = {
  attack: lambballSpecies.growthFactors.attack,   // 攻击成长系数
  defense: lambballSpecies.growthFactors.defense, // 防御成长系数
  hp: lambballSpecies.growthFactors.hp            // 生命成长系数
}





/**
 * 当前显示的帕鲁实例
 */
const currentPaluInstance = ref<PaluInstance | null>(null)

/**
 * 初始化帕鲁数据（使用新的工厂函数）
 */
const initializePalu = (): void => {
  const instance = createPaluInstance(1) // 创建绵悠悠实例
  if (instance) {
    currentPaluInstance.value = instance
  }
}

// 初始化
initializePalu()

/**
 * 获取当前帕鲁数据（转换为兼容格式）
 */
const lamball = computed(() => {
  if (!currentPaluInstance.value) return null
  
  const instance = currentPaluInstance.value
  const species = getPaluSpecies(instance.speciesCode)
  
  if (!species) return null
  
  // 转换为兼容的Palu格式
  return {
    code: species.code,
    name: species.name,
    sex: instance.sex,
    level: instance.level,
    exp: instance.exp,
    elements: species.elements,
    battleStats: instance.currentBattleStats,
    growthFactors: species.growthFactors,
    growthPotential: {
       attack: instance.growthPotential.attack,
       defense: instance.growthPotential.defense,
       hp: instance.growthPotential.hp
     },
    workSuitability: species.workSuitability,
    currentWork: instance.currentWork,
    partnerSkillId: species.partnerSkillId,
    activeSkillIds: species.activeSkillIds || [],
    passiveSkillIds: species.passiveSkillIds || [],
    notes: species.notes
  } as Palu
})

/**
 * 随机生成一个新的绵悠悠
 */
const generateRandomLamball = (): void => {
  // 生成随机等级和经验
  const level = randomInt(1, 50)
  const maxExp = level * 100 // 简单的经验计算
  const exp = randomInt(0, maxExp - 1)
  
  // 生成随机成长潜力（60-100之间）
  const growthPotential = {
    attack: randomInt(60, 100),
    defense: randomInt(60, 100),
    hp: randomInt(60, 100)
  }
  
  // 使用工厂函数创建新实例
  const newInstance = createPaluInstance(1, {
    sex: randomSex(),
    level: level,
    exp: exp,
    growthPotential: growthPotential
  })
  
  if (newInstance) {
    currentPaluInstance.value = newInstance
  }
}

/**
 * 性别标签转换
 */
const sexLabel = computed(() => {
  if (!lamball.value) return ''
  return lamball.value.sex === 'male' ? '雄性' : '雌性'
})

/**
 * 元素标签转换
 */
const elementsLabel = computed(() => {
  if (!lamball.value) return ''
  return lamball.value.elements.map(element => ELEMENT_LABELS[element]).join('、')
})

/**
 * 工作类型标签映射
 */
-const WORK_TYPE_LABELS: Record<WorkType, string> = {
-  kindle: '生火',
-  water: '浇水',
-  planting: '播种',
-  generating: '发电',
-  handiwork: '手工',
-  gather: '采集',
-  lumber: '伐木',
-  mining: '采矿',
-  medicine: '制药',
-  cooling: '冷却',
-  transport: '搬运',
-  ranch: '牧场'
-}
+const WORK_TYPE_LABELS = WORK_TYPE_LABELS_CONFIG

/**
 * 获取工作类型中文标签
 * @param workType 工作类型
 * @returns 中文标签
 */
-const getWorkTypeLabel = (workType: WorkType): string => {
-  return WORK_TYPE_LABELS[workType] || workType
-}
+// 使用统一方法 getWorkTypeLabel



/**
 * 计算满级（50级）属性
 */
const maxLevelStats = computed(() => {
  if (!lamball.value) return { attack: 0, defense: 0, hp: 0 }
  
  const potential: Potential = {
    attack: lamball.value.growthPotential.attack,
    defense: lamball.value.growthPotential.defense,
    hp: lamball.value.growthPotential.hp
  }
  
  const stats = calculateMaxStats(
    LAMBALL_BASE_STATS,
    LAMBALL_GROWTH_FACTORS,
    potential,
    50
  )
  
  return {
    attack: stats.attack,
    defense: stats.defense,
    hp: stats.hp
  }
})
</script>

<style scoped>
.test-container {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.palu-card {
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin-top: 20px;
  max-width: 1200px;
}

.card-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.palu-name {
  margin: 0;
  font-size: 24px;
  font-weight: 600;
}

.palu-code {
  background: rgba(255, 255, 255, 0.2);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
}

/* 左右对比布局 */
.comparison-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  padding: 20px;
}

.left-panel,
.right-panel {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 16px;
  height: fit-content;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid #e0e0e0;
}

.panel-header h3 {
  margin: 0;
  color: #333;
  font-size: 20px;
  font-weight: 600;
}

.level-badge {
  background: #667eea;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: normal;
}

.info-section {
  margin-bottom: 16px;
  background: white;
  border-radius: 6px;
  padding: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.info-section:last-child {
  margin-bottom: 0;
}

.info-section h3 {
  margin: 0 0 12px 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 8px;
}

.info-section h4 {
  margin: 0 0 12px 0;
  color: #333;
  font-size: 14px;
  font-weight: 600;
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 6px;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 10px;
  background: #f8f9fa;
  border-radius: 4px;
}

.label {
  font-weight: 500;
  color: #555;
  font-size: 14px;
}

.value {
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

.stat-item {
  background: #f8f9fa;
  border-radius: 6px;
  padding: 12px;
  border-left: 3px solid #667eea;
}

.stat-main {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.stat-label {
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.stat-value {
  font-size: 18px;
  font-weight: bold;
  color: #667eea;
}

.stat-detail {
  font-size: 11px;
  color: #666;
  font-style: italic;
}

.calculation-note {
  font-size: 0.8em;
  color: #666;
  font-weight: normal;
  font-style: italic;
}

.potential-grid {
  display: grid;
  gap: 10px;
}

.potential-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.potential-label {
  min-width: 70px;
  font-weight: 500;
  color: #555;
  font-size: 13px;
}

.potential-bar {
  flex: 1;
  height: 20px;
  background: #e0e0e0;
  border-radius: 10px;
  position: relative;
  overflow: hidden;
}

.potential-fill {
  height: 100%;
  background: linear-gradient(90deg, #4CAF50, #8BC34A);
  border-radius: 10px;
  transition: width 0.3s ease;
}

.potential-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 11px;
  font-weight: bold;
  color: #333;
}

.work-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 6px;
}

.work-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 8px;
  background: #f0f0f0;
  border-radius: 3px;
  font-size: 13px;
}

.work-label {
  color: #555;
}

.work-level {
  font-weight: bold;
  color: #667eea;
}

.notes {
  margin: 0;
  padding: 10px;
  background: #fff3cd;
  border: 1px solid #ffeaa7;
  border-radius: 4px;
  color: #856404;
  font-style: italic;
  font-size: 13px;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 20px;
  font-size: 28px;
  font-weight: 700;
}

.control-section {
  text-align: center;
  margin-bottom: 20px;
}

.random-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.random-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
}

.random-btn:active {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}



/* 满级属性样式 */
.max-stats-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

.max-stat-item {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 6px;
  padding: 12px;
  border-left: 3px solid #28a745;
}

.max-stat-main {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.max-stat-label {
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.max-stat-value {
  font-size: 20px;
  font-weight: bold;
  color: #28a745;
}

.max-stat-comparison {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
}

.current-vs-max {
  color: #666;
}

.growth-potential {
  color: #28a745;
  font-weight: bold;
}

/* 成长分析样式 */
.growth-analysis {
  display: grid;
  gap: 8px;
}

.analysis-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 10px;
  background: #f8f9fa;
  border-radius: 4px;
}

.analysis-label {
  font-weight: 500;
  color: #555;
  font-size: 13px;
}

.analysis-value {
  font-weight: bold;
  color: #667eea;
  font-size: 13px;
}

/* 潜力影响样式 */
.potential-impact {
  font-size: 13px;
}

.impact-note {
  margin: 0 0 10px 0;
  color: #666;
  font-style: italic;
}

.impact-list {
  display: grid;
  gap: 6px;
}

.impact-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 8px;
  background: #f0f8ff;
  border-radius: 3px;
}

.impact-stat {
  font-weight: 500;
  color: #333;
}

.impact-effect {
  color: #666;
  font-size: 12px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .comparison-layout {
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 16px;
  }
  
  .palu-card {
    margin: 10px;
  }
  
  .panel-header h3 {
    font-size: 18px;
  }
  
  .left-panel,
  .right-panel {
    padding: 12px;
  }
}

@media (max-width: 480px) {
  .comparison-layout {
    padding: 12px;
  }
  
  .card-header {
    padding: 16px;
  }
  
  .palu-name {
    font-size: 20px;
  }
}
</style>