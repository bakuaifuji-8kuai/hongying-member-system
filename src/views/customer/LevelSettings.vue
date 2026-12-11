<template>
  <div class="page-container">
    <div class="table-container">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="等级调整" name="adjust">
          <div class="filter-bar" style="margin-bottom: 12px">
            <el-form :inline="true" :model="searchForm">
              <el-form-item label="会员卡号">
                <el-input v-model="searchForm.cardNo" placeholder="请输入会员卡号" clearable style="width: 200px" />
              </el-form-item>
              <el-form-item label="手机号">
                <el-input v-model="searchForm.phone" placeholder="请输入手机号" clearable style="width: 200px" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleSearch">搜索</el-button>
                <el-button @click="handleReset">重置</el-button>
              </el-form-item>
            </el-form>
          </div>

          <el-empty v-if="!searched" description="请先搜索要修改的会员" />

          <template v-else>
            <el-card shadow="never" style="margin-bottom: 16px">
              <template #header><span>会员信息</span></template>
              <el-descriptions :column="3" border>
                <el-descriptions-item label="会员卡号">{{ memberInfo.cardNo }}</el-descriptions-item>
                <el-descriptions-item label="会员姓名">{{ memberInfo.name }}</el-descriptions-item>
                <el-descriptions-item label="手机号">{{ memberInfo.phone }}</el-descriptions-item>
                <el-descriptions-item label="当前等级">
                  <el-tag :style="{ background: currentLevelColor, border: 'none', color: '#fff' }">{{ memberInfo.level }}</el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="累计消费">{{ memberInfo.totalAmount }}</el-descriptions-item>
                <el-descriptions-item label="可用积分">{{ memberInfo.integral }}</el-descriptions-item>
              </el-descriptions>
            </el-card>

            <el-card shadow="never">
              <template #header><span>等级调整</span></template>
              <el-form :model="adjustForm" label-width="120px">
                <el-form-item label="当前等级">
                  <el-tag :style="{ background: currentLevelColor, border: 'none', color: '#fff' }">{{ memberInfo.level }}</el-tag>
                </el-form-item>
                <el-form-item label="目标等级">
                  <el-select v-model="adjustForm.targetLevel" placeholder="请选择目标等级" style="width: 220px">
                    <el-option
                      v-for="lv in levelConfig.sortedLevels"
                      :key="lv.key"
                      :label="lv.name"
                      :value="lv.name"
                    />
                  </el-select>
                </el-form-item>
                <el-form-item label="调整原因">
                  <el-select v-model="adjustForm.reason" placeholder="请选择调整原因" style="width: 220px">
                    <el-option label="会员投诉补偿" value="会员投诉补偿" />
                    <el-option label="特殊贡献奖励" value="特殊贡献奖励" />
                    <el-option label="活动赠送" value="活动赠送" />
                    <el-option label="人工调整" value="人工调整" />
                    <el-option label="其他" value="其他" />
                  </el-select>
                </el-form-item>
                <el-form-item label="备注说明">
                  <el-input v-model="adjustForm.remark" type="textarea" :rows="3" placeholder="请输入备注说明" />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="handleSubmit">提交调整</el-button>
                  <el-button @click="handleReset">重置</el-button>
                </el-form-item>
              </el-form>
            </el-card>
          </template>
        </el-tab-pane>

        <el-tab-pane label="操作记录" name="logs">
          <el-table :data="logData" border stripe style="width: 100%">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="operateTime" label="操作时间" width="180" />
            <el-table-column prop="operator" label="操作人" width="120" />
            <el-table-column prop="cardNo" label="会员卡号" width="140" />
            <el-table-column prop="memberName" label="会员姓名" width="120" />
            <el-table-column prop="fromLevel" label="原等级" width="120" />
            <el-table-column prop="toLevel" label="调整后等级" width="120" />
            <el-table-column prop="reason" label="调整原因" min-width="160" />
          </el-table>
        </el-tab-pane>

        <!-- 升降级规则 新 tab -->
        <el-tab-pane label="升降级规则" name="rules">
          <el-alert
            type="warning"
            :closable="false"
            show-icon
            style="margin-bottom: 16px"
          >
            <template #title>
              <b>提示：</b>修改等级阈值后，所有会员的等级标签会根据「累计消费」字段自动重新计算。
              普通会员默认阈值为 0（不可修改），其他等级阈值请保持 <code>上一级 ≤ 本级 < 下一级</code> 的升序关系。
            </template>
          </el-alert>

          <el-table :data="levelConfig.sortedLevels" border stripe style="width: 100%">
            <el-table-column type="index" label="#" width="60" align="center" />
            <el-table-column label="等级标识" width="180">
              <template #default="{ row }">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span
                    style="width: 14px; height: 14px; border-radius: 4px; display: inline-block;"
                    :style="{ background: row.color }"
                  />
                  <span style="font-weight: 600;">{{ row.name }}</span>
                  <el-tag size="small" effect="plain" :type="row.key === 'common' ? 'info' : row.key === 'diamond' ? 'danger' : ''">
                    {{ row.key }}
                  </el-tag>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="累计消费阈值" width="180" align="center">
              <template #default="{ row }">
                <el-tag v-if="row.key === 'common'" type="info">默认 0（不可改）</el-tag>
                <b v-else>{{ row.minAmount.toLocaleString() }} 元</b>
              </template>
            </el-table-column>
            <el-table-column prop="description" label="等级说明" min-width="240" />
            <el-table-column label="操作" width="240" align="center" fixed="right">
              <template #default="{ row }">
                <el-button
                  type="primary"
                  link
                  size="small"
                  :disabled="row.key === 'common'"
                  @click="openEditDialog(row)"
                >编辑</el-button>
                <el-button
                  type="success"
                  link
                  size="small"
                  @click="openSimDialog(row)"
                >模拟计算</el-button>
              </template>
            </el-table-column>
          </el-table>

          <div style="margin-top: 16px; display: flex; gap: 12px;">
            <el-button @click="levelConfig.reseed()">恢复默认 4 级</el-button>
            <el-tag type="info">数据持久化：localStorage · hw_level_config_v1</el-tag>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>

    <!-- 编辑 弹窗 -->
    <el-dialog
      v-model="editDialogVisible"
      :title="`编辑等级 — ${editForm.name}`"
      width="520px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form :model="editForm" label-width="120px">
        <el-form-item label="等级名称">
          <el-input v-model="editForm.name" disabled />
        </el-form-item>
        <el-form-item label="累计消费阈值">
          <el-input-number
            v-model="editForm.minAmount"
            :min="0"
            :step="1000"
            controls-position="right"
            style="width: 200px"
          />
          <span style="margin-left: 8px; color: #909399; font-size: 12px;">单位：元（达到该值即进入本级）</span>
        </el-form-item>
        <el-form-item label="主题色">
          <el-color-picker v-model="editForm._solidColor" show-alpha />
          <span style="margin-left: 8px; color: #909399; font-size: 12px;">
            已保存为渐变：{{ editForm.color }}
          </span>
        </el-form-item>
        <el-form-item label="说明">
          <el-input v-model="editForm.description" type="textarea" :rows="2" maxlength="80" show-word-limit />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveEdit">保存</el-button>
      </template>
    </el-dialog>

    <!-- 模拟计算 弹窗 -->
    <el-dialog
      v-model="simDialogVisible"
      title="模拟等级计算"
      width="520px"
      destroy-on-close
    >
      <el-form label-width="140px">
        <el-form-item label="输入累计消费金额">
          <el-input-number
            v-model="simAmount"
            :min="0"
            :step="1000"
            controls-position="right"
            style="width: 200px"
          />
          <span style="margin-left: 8px; color: #909399; font-size: 12px;">元</span>
        </el-form-item>
      </el-form>

      <el-divider content-position="left">计算结果</el-divider>

      <div class="sim-result">
        <div class="sim-row">
          <span class="sim-label">当前累计消费</span>
          <b>¥ {{ (simAmount ?? 0).toLocaleString() }}</b>
        </div>
        <div class="sim-row">
          <span class="sim-label">应归属等级</span>
          <el-tag
            :style="{ background: simResult?.level.color || '#409eff', border: 'none', color: '#fff' }"
          >
            {{ simResult?.level.name }}
          </el-tag>
        </div>
        <div class="sim-row">
          <span class="sim-label">本级阈值</span>
          <b>¥ {{ simResult?.currentThreshold.toLocaleString() }}</b>
        </div>
        <template v-if="simResult?.nextLevel">
          <div class="sim-row" style="color: #e6a23c;">
            <span class="sim-label">距下一级（{{ simResult.nextLevel.name }}）</span>
            <b>还差 ¥ {{ simResult.gap.toLocaleString() }}</b>
          </div>
          <div class="sim-row" style="font-size: 12px; color: #909399;">
            <span class="sim-label">下一级阈值</span>
            ¥ {{ simResult.nextThreshold?.toLocaleString() }}
          </div>
        </template>
        <div v-else class="sim-row" style="color: #67c23a;">
          <span class="sim-label">状态</span>
          <b>🎉 已是最高等级，尊享钻石会员权益</b>
        </div>
      </div>

      <template #footer>
        <el-button @click="simDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { useLevelConfigStore, type LevelItem } from '@/stores/levelConfig'

const levelConfig = useLevelConfigStore()

const activeTab = ref('adjust')
const searched = ref(false)

const searchForm = reactive({ cardNo: '', phone: '' })

// 当前会员等级颜色（根据等级配置动态取）
const currentLevelColor = computed(() => {
  const found = levelConfig.getByName(memberInfo.level)
  return found?.color || '#f0a020'
})

const memberInfo = reactive({
  cardNo: 'TH00001',
  name: '林小红',
  phone: '13900139001',
  level: '金卡会员',
  totalAmount: '¥12,580.00',
  integral: '3,580',
})

const adjustForm = reactive({
  targetLevel: '',
  reason: '',
  remark: '',
})

const logData = ref([
  { operateTime: '2026-07-23 10:25:30', operator: '张伟', cardNo: 'TH00001', memberName: '林小红', fromLevel: '银卡会员', toLevel: '金卡会员', reason: '活动赠送' },
  { operateTime: '2026-07-22 15:18:45', operator: '李娜', cardNo: 'TH00005', memberName: '赵敏', fromLevel: '金卡会员', toLevel: '钻石会员', reason: '特殊贡献奖励' },
  { operateTime: '2026-07-20 14:25:18', operator: '王芳', cardNo: 'TH00008', memberName: '郑文斌', fromLevel: '普通会员', toLevel: '银卡会员', reason: '会员投诉补偿' },
  { operateTime: '2026-07-18 09:30:12', operator: '刘强', cardNo: 'TH00003', memberName: '黄丽萍', fromLevel: '银卡会员', toLevel: '普通会员', reason: '人工调整' },
  { operateTime: '2026-07-15 16:45:18', operator: '陈静', cardNo: 'TH00010', memberName: '冯刚', fromLevel: '钻石会员', toLevel: '黑卡会员', reason: '活动赠送' },
])

function handleSearch() {
  if (!searchForm.cardNo && !searchForm.phone) {
    ElMessage.warning('请输入会员卡号或手机号')
    return
  }
  searched.value = true
  ElMessage.success('查询成功')
}

function handleReset() {
  searchForm.cardNo = ''
  searchForm.phone = ''
  searched.value = false
  adjustForm.targetLevel = ''
  adjustForm.reason = ''
  adjustForm.remark = ''
}

function handleSubmit() {
  if (!adjustForm.targetLevel) {
    ElMessage.warning('请选择目标等级')
    return
  }
  if (!adjustForm.reason) {
    ElMessage.warning('请选择调整原因')
    return
  }
  ElMessage.success(`已提交 ${memberInfo.level} → ${adjustForm.targetLevel} 等级调整申请`)
  handleReset()
}

// ========== 编辑弹窗 ==========
const editDialogVisible = ref(false)
const editForm = reactive<LevelItem & { _solidColor: string }>({
  key: '',
  name: '',
  minAmount: 0,
  color: '',
  icon: '',
  description: '',
  _solidColor: '#409eff',
})

function openEditDialog(row: LevelItem) {
  Object.assign(editForm, { ...row, _solidColor: row.color })
  editDialogVisible.value = true
}

function handleSaveEdit() {
  // 阈值合法性校验
  const sorted = levelConfig.sortedLevels
  const key = editForm.key
  const idx = sorted.findIndex(l => l.key === key)
  // 非顶级：本级阈值必须 < 下一级阈值
  if (idx < sorted.length - 1) {
    if (editForm.minAmount >= sorted[idx + 1].minAmount) {
      ElMessage.warning(`本级阈值必须小于【${sorted[idx + 1].name}】的 ${sorted[idx + 1].minAmount} 元`)
      return
    }
  }
  // 非普通会员：本级阈值必须 > 上一级阈值
  if (idx > 0) {
    if (editForm.minAmount <= sorted[idx - 1].minAmount) {
      ElMessage.warning(`本级阈值必须大于【${sorted[idx - 1].name}】的 ${sorted[idx - 1].minAmount} 元`)
      return
    }
  }

  // 更新到 store
  levelConfig.updateLevel(key, {
    minAmount: editForm.minAmount,
    color: editForm._solidColor,
    description: editForm.description,
  })
  editDialogVisible.value = false
  ElMessage.success('等级配置已更新，所有会员等级标签将自动重新计算')
}

// ========== 模拟计算弹窗 ==========
const simDialogVisible = ref(false)
const simAmount = ref<number | null>(null)
const simBaseRow = ref<LevelItem | null>(null)

function openSimDialog(row: LevelItem) {
  simBaseRow.value = row
  simAmount.value = null
  simDialogVisible.value = true
}

const simResult = computed(() => {
  if (simAmount.value == null) return null
  return levelConfig.getLevelByAmount(simAmount.value)
})
</script>

<style scoped lang="scss">
.sim-result {
  background: #f5f7fa;
  border-radius: 6px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sim-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.sim-label {
  color: #606266;
  font-size: 13px;
}
</style>
