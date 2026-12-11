<template>
  <div class="page-container">
    <div class="page-header">
      <div>
        <h2 class="page-title">档期与摊位</h2>
        <p class="page-subtitle">发布古玩城档期、维护摊位，按区域查看当期摊位占用情况</p>
      </div>
      <div class="header-actions">
        <el-button :type="batchMode ? 'warning' : 'default'" plain @click="toggleBatchMode">
          {{ batchMode ? '退出批量编辑' : '批量编辑租用' }}
        </el-button>
        <el-button @click="openSessionForm()">新建档期</el-button>
        <el-button type="primary" @click="openUnitForm()">新增摊位</el-button>
      </div>
    </div>

    <div class="stats-row">
      <div class="stat-card"><div class="stat-num">{{ booth.sessions.length }}</div><div class="stat-label">档期总数</div></div>
      <div class="stat-card"><div class="stat-num">{{ booth.units.length }}</div><div class="stat-label">摊位总数</div></div>
      <div class="stat-card"><div class="stat-num">{{ occupiedCount }}</div><div class="stat-label">当期已租/占用</div></div>
      <div class="stat-card"><div class="stat-num">{{ occupancyRate }}%</div><div class="stat-label">当期出租率</div></div>
    </div>

    <el-card shadow="never" class="main-card">
      <template #header>
        <div class="card-header">
          <span>档期列表</span>
          <span class="sub-text">点击行可切换下方摊位视图</span>
        </div>
      </template>
      <el-table
        :data="booth.sessions"
        border
        highlight-current-row
        :current-row-key="selectedSessionId"
        row-key="id"
        @current-change="onSessionChange"
      >
        <el-table-column prop="code" label="档期编码" width="130" />
        <el-table-column prop="name" label="档期名称" min-width="160" />
        <el-table-column label="起止日期" width="210">
          <template #default="{ row }">{{ row.startDate }} 至 {{ row.endDate }}</template>
        </el-table-column>
        <el-table-column prop="applyDeadline" label="报名截止" width="120" />
        <el-table-column prop="rentAmount" label="租金(元)" width="100" align="right" />
        <el-table-column prop="depositAmount" label="押金(元)" width="100" align="right" />
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="sessionTag(row.status)" size="small" effect="dark">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" min-width="140" show-overflow-tooltip />
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click.stop="openSessionForm(row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-card shadow="never" class="main-card grid-card">
      <template #header>
        <div class="card-header">
          <span>
            摊位视图
            <el-tag v-if="selectedSession" size="small" type="info" class="session-tag">{{ selectedSession.name }}</el-tag>
          </span>
          <span class="sub-text">红色为已租（锁定不可租），黄色为当期已占用，浅灰为停用；同一摊位同档期仅可出租一次</span>
        </div>
      </template>

      <div v-if="batchMode" class="batch-bar">
        <el-checkbox :model-value="zoneAllSelected" @change="toggleZoneAll">全选「{{ activeZone }}」</el-checkbox>
        <span class="batch-count">已选 {{ selectedUnits.length }} 个摊位</span>
        <el-button size="small" type="danger" :disabled="!selectedUnits.length" @click="batchSetRented(true)">设为已租</el-button>
        <el-button size="small" type="success" :disabled="!selectedUnits.length" @click="batchSetRented(false)">设为可租</el-button>
        <el-button size="small" text @click="selectedUnits = []">清空选择</el-button>
        <span class="batch-tip">已租 = 商户端不可购买（可制造火爆场景）；设为可租即恢复可选</span>
      </div>
      <el-tabs v-model="activeZone">
        <el-tab-pane v-for="zone in BOOTH_ZONES" :key="zone" :label="zone" :name="zone">
          <div class="unit-grid">
            <div
              v-for="unit in unitsOfZone(zone)"
              :key="unit.id"
              class="unit-card"
              :class="[unitStateClass(unit), { 'is-selected': batchMode && selectedUnits.includes(unit.id), 'is-batch': batchMode }]"
              @click="batchMode && toggleSelect(unit)"
            >
              <div class="unit-top">
                <span class="unit-code">{{ unit.code }}</span>
                <el-tag size="small" :type="unitStateTag(unit)" effect="plain">{{ unitStateText(unit) }}</el-tag>
              </div>
              <div class="unit-meta">{{ unit.area }}㎡ · {{ unit.size }}</div>
              <div class="unit-meta">{{ unit.position }}</div>
              <div class="unit-occupant">{{ occupantText(unit) }}</div>
              <div class="unit-actions">
                <el-button link type="primary" size="small" @click="openUnitForm(unit)">编辑</el-button>
                <el-button link :type="unit.enabled ? 'danger' : 'success'" size="small" @click="toggleUnit(unit)">
                  {{ unit.enabled ? '停用' : '启用' }}
                </el-button>
              </div>
            </div>
            <div v-if="unitsOfZone(zone).length === 0" class="empty-zone">该区域暂无摊位</div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 档期表单 -->
    <el-dialog v-model="sessionVisible" :title="sessionForm.id ? '编辑档期' : '新建档期'" width="620px">
      <el-form ref="sessionFormRef" :model="sessionForm" :rules="sessionRules" label-width="100px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="档期名称" prop="name">
              <el-input v-model="sessionForm.name" placeholder="如：十二月迎新年大集" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="档期编码">
              <el-input v-model="sessionForm.code" placeholder="留空自动生成" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="开始日期" prop="startDate">
              <el-date-picker v-model="sessionForm.startDate" type="date" value-format="YYYY-MM-DD" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结束日期" prop="endDate">
              <el-date-picker v-model="sessionForm.endDate" type="date" value-format="YYYY-MM-DD" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="报名截止" prop="applyDeadline">
              <el-date-picker v-model="sessionForm.applyDeadline" type="date" value-format="YYYY-MM-DD" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="发布状态" prop="status">
              <el-select v-model="sessionForm.status" style="width:100%">
                <el-option v-for="s in SESSION_STATUSES" :key="s" :label="s" :value="s" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="租金(元)" prop="rentAmount">
              <el-input-number v-model="sessionForm.rentAmount" :min="0" :step="100" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="押金(元)" prop="depositAmount">
              <el-input-number v-model="sessionForm.depositAmount" :min="0" :step="100" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注">
              <el-input v-model="sessionForm.remark" type="textarea" :rows="2" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="sessionVisible = false">取消</el-button>
        <el-button type="primary" @click="submitSession">保存</el-button>
      </template>
    </el-dialog>

    <!-- 摊位表单 -->
    <el-dialog v-model="unitVisible" :title="unitForm.id ? '编辑摊位' : '新增摊位'" width="560px">
      <el-form ref="unitFormRef" :model="unitForm" :rules="unitRules" label-width="90px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="摊位编号" prop="code">
              <el-input v-model="unitForm.code" placeholder="如：A09" :disabled="!!unitForm.id" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属区域" prop="zone">
              <el-select v-model="unitForm.zone" style="width:100%">
                <el-option v-for="z in BOOTH_ZONES" :key="z" :label="z" :value="z" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="面积(㎡)" prop="area">
              <el-input-number v-model="unitForm.area" :min="1" :max="200" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="规格">
              <el-input v-model="unitForm.size" placeholder="如：3m×4m" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="位置描述">
              <el-input v-model="unitForm.position" placeholder="如：A区第1排" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="启用状态">
              <el-switch v-model="unitForm.enabled" active-text="启用" inactive-text="停用" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="unitVisible = false">取消</el-button>
        <el-button type="primary" @click="submitUnit">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { useBoothStore } from '@/stores/booth'
import {
  BOOTH_ZONES,
  SESSION_STATUSES,
  OCCUPIED_STATUSES,
  type BoothSession,
  type BoothUnit,
  type SessionStatus,
} from './data/boothData'

const booth = useBoothStore()

const selectedSessionId = ref<string>(booth.currentSession?.id || booth.sessions[0]?.id || '')
const selectedSession = computed(() => booth.sessions.find(s => s.id === selectedSessionId.value) || null)
const activeZone = ref(BOOTH_ZONES[0])

watch(() => booth.sessions.length, () => {
  if (!booth.sessions.some(s => s.id === selectedSessionId.value)) {
    selectedSessionId.value = booth.sessions[0]?.id || ''
  }
})

function onSessionChange(row: BoothSession | null) {
  if (row) selectedSessionId.value = row.id
}

const unitsOfZone = (zone: string) => booth.units.filter(u => u.zone === zone)

const sessionOrders = computed(() =>
  booth.orders.filter(o => o.sessionId === selectedSessionId.value),
)

const occupiedCount = computed(() => {
  // 出租率口径：已租(rented 锁定) 或 当期存在占用态订单 的启用摊位
  const orderOccupied = new Set(
    sessionOrders.value.filter(o => OCCUPIED_STATUSES.includes(o.status)).map(o => o.boothId),
  )
  return booth.units.filter(u => u.enabled && (u.rented || orderOccupied.has(u.id))).length
})

const occupancyRate = computed(() => {
  const enabled = booth.units.filter(u => u.enabled).length
  if (!enabled) return 0
  return Math.round((occupiedCount.value / enabled) * 100)
})

function occupantOf(unit: BoothUnit) {
  return sessionOrders.value.find(o => o.boothId === unit.id && OCCUPIED_STATUSES.includes(o.status))
}

function occupantText(unit: BoothUnit) {
  const o = occupantOf(unit)
  if (unit.rented) return o ? `${o.tenantName} · ${o.status}` : '已租（运营锁定）'
  return o ? `${o.tenantName} · ${o.status}` : '可租'
}

function unitStateClass(unit: BoothUnit) {
  if (!unit.enabled) return 'is-disabled'
  if (unit.rented) return 'is-rented'
  return occupantOf(unit) ? 'is-occupied' : 'is-free'
}

function unitStateText(unit: BoothUnit) {
  if (!unit.enabled) return '停用'
  if (unit.rented) return '已租'
  return occupantOf(unit) ? '已占用' : '可租'
}

function unitStateTag(unit: BoothUnit): 'success' | 'warning' | 'info' | 'danger' {
  if (!unit.enabled) return 'info'
  if (unit.rented) return 'danger'
  return occupantOf(unit) ? 'warning' : 'success'
}

function sessionTag(status: SessionStatus): 'success' | 'warning' | 'info' | 'danger' {
  return ({ '未开放': 'info', '报名中': 'success', '已截止': 'warning', '已结束': 'danger' } as const)[status]
}

/* ============ 档期表单 ============ */

const sessionVisible = ref(false)
const sessionFormRef = ref<FormInstance>()
const sessionForm = reactive({
  id: '',
  name: '',
  code: '',
  startDate: '',
  endDate: '',
  applyDeadline: '',
  status: '未开放' as SessionStatus,
  rentAmount: 800,
  depositAmount: 500,
  remark: '',
})

const validateDateRange = (_: unknown, __: unknown, cb: (e?: Error) => void) => {
  if (sessionForm.startDate && sessionForm.endDate && sessionForm.endDate < sessionForm.startDate) {
    cb(new Error('结束日期不能早于开始日期'))
    return
  }
  cb()
}

const sessionRules: FormRules = {
  name: [{ required: true, message: '请输入档期名称', trigger: 'blur' }],
  startDate: [{ required: true, message: '请选择开始日期', trigger: 'change' }],
  endDate: [
    { required: true, message: '请选择结束日期', trigger: 'change' },
    { validator: validateDateRange, trigger: 'change' },
  ],
  applyDeadline: [{ required: true, message: '请选择报名截止日期', trigger: 'change' }],
  status: [{ required: true, message: '请选择发布状态', trigger: 'change' }],
}

function openSessionForm(row?: BoothSession) {
  Object.assign(sessionForm, {
    id: '', name: '', code: '', startDate: '', endDate: '', applyDeadline: '',
    status: '未开放' as SessionStatus, rentAmount: 800, depositAmount: 500, remark: '',
  })
  if (row) Object.assign(sessionForm, row)
  sessionVisible.value = true
}

function submitSession() {
  sessionFormRef.value?.validate(valid => {
    if (!valid) return
    try {
      booth.saveSession({ ...sessionForm, id: sessionForm.id || undefined })
      ElMessage.success(sessionForm.id ? '档期已更新' : '档期已创建')
      sessionVisible.value = false
    } catch (e) {
      ElMessage.error(e instanceof Error ? e.message : '保存失败')
    }
  })
}

/* ============ 摊位表单 ============ */

const unitVisible = ref(false)
const unitFormRef = ref<FormInstance>()
const unitForm = reactive({
  id: '',
  code: '',
  zone: BOOTH_ZONES[0] as BoothUnit['zone'],
  area: 12,
  size: '3m×4m',
  position: '',
  enabled: true,
})

const unitRules: FormRules = {
  code: [{ required: true, message: '请输入摊位编号', trigger: 'blur' }],
  zone: [{ required: true, message: '请选择所属区域', trigger: 'change' }],
  area: [{ required: true, message: '请输入面积', trigger: 'blur' }],
}

function openUnitForm(row?: BoothUnit) {
  Object.assign(unitForm, {
    id: '', code: '', zone: activeZone.value as BoothUnit['zone'], area: 12, size: '3m×4m', position: '', enabled: true,
  })
  if (row) Object.assign(unitForm, row)
  unitVisible.value = true
}

function submitUnit() {
  unitFormRef.value?.validate(valid => {
    if (!valid) return
    try {
      const saved = booth.saveUnit({ ...unitForm, id: unitForm.id || undefined })
      activeZone.value = saved.zone
      ElMessage.success(unitForm.id ? '摊位已更新' : '摊位已新增')
      unitVisible.value = false
    } catch (e) {
      ElMessage.error(e instanceof Error ? e.message : '保存失败')
    }
  })
}

function toggleUnit(unit: BoothUnit) {
  booth.toggleUnit(unit.id)
  ElMessage.success(unit.enabled ? '摊位已停用' : '摊位已启用')
}

/* ============ 批量编辑租用状态（制造火爆场景 / 释放摊位） ============ */

const batchMode = ref(false)
const selectedUnits = ref<string[]>([])

function toggleBatchMode() {
  batchMode.value = !batchMode.value
  selectedUnits.value = []
}

function toggleSelect(unit: BoothUnit) {
  const idx = selectedUnits.value.indexOf(unit.id)
  if (idx === -1) selectedUnits.value.push(unit.id)
  else selectedUnits.value.splice(idx, 1)
}

const zoneAllSelected = computed(() => {
  const list = unitsOfZone(activeZone.value)
  return list.length > 0 && list.every(u => selectedUnits.value.includes(u.id))
})

function toggleZoneAll(checked: boolean | string | number) {
  const ids = unitsOfZone(activeZone.value).map(u => u.id)
  if (checked) {
    ids.forEach(id => { if (!selectedUnits.value.includes(id)) selectedUnits.value.push(id) })
  } else {
    selectedUnits.value = selectedUnits.value.filter(id => !ids.includes(id))
  }
}

function batchSetRented(rented: boolean) {
  const count = selectedUnits.value.length
  ElMessageBox.confirm(
    `确认将选中的 ${count} 个摊位设置为「${rented ? '已租' : '可租'}」？`,
    '批量编辑',
    { type: 'warning', confirmButtonText: '确认', cancelButtonText: '取消' },
  ).then(() => {
    const updated = booth.setUnitsRented(selectedUnits.value, rented)
    ElMessage.success(`已将 ${updated} 个摊位设为${rented ? '已租' : '可租'}`)
    selectedUnits.value = []
  }).catch(() => {})
}
</script>

<style scoped>
.page-container { padding: 16px; background: #f5f7fa; min-height: 100% }
.page-header { display: flex; justify-content: space-between; align-items: flex-start; }
.page-title { font-size: 18px; font-weight: 600; color: #303133; margin: 0 0 4px }
.page-subtitle { font-size: 12px; color: #909399; margin: 0 0 16px }
.header-actions { display: flex; gap: 8px }
.stats-row { display: flex; gap: 12px; margin-bottom: 12px }
.stat-card { flex: 1; padding: 16px; border-radius: 8px; background: #fff; border: 1px solid #eef0f3; text-align: center }
.stat-num { font-size: 26px; font-weight: 700; color: #409eff }
.stat-label { font-size: 13px; color: #909399; margin-top: 4px }
.main-card { border-radius: 8px; margin-bottom: 12px }
.card-header { display: flex; justify-content: space-between; align-items: center; font-size: 14px; font-weight: 600 }
.sub-text { font-size: 12px; color: #909399; font-weight: 400 }
.session-tag { margin-left: 8px }
.grid-card { margin-bottom: 0 }
.unit-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 12px }
.unit-card { border-radius: 8px; border: 1px solid #e4e7ed; padding: 12px; background: #fff; transition: all .2s }
.unit-card:hover { box-shadow: 0 4px 12px rgba(0, 0, 0, .08); transform: translateY(-1px) }
.unit-card.is-free { border-color: #b3e19d; background: #f0f9eb }
.unit-card.is-occupied { border-color: #e6a23c; background: #fdf6ec }
.unit-card.is-rented { border-color: #f56c6c; background: #fef0f0 }
.unit-card.is-disabled { border-color: #e4e7ed; background: #f4f4f5; opacity: .75 }
.unit-card.is-batch { cursor: pointer }
.unit-card.is-selected { outline: 2px solid #409eff; outline-offset: -2px }
.batch-bar {
  display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
  padding: 10px 12px; margin-bottom: 12px; border-radius: 8px;
  background: #fdf6ec; border: 1px dashed #e6a23c;
}
.batch-count { font-size: 13px; color: #606266 }
.batch-tip { font-size: 12px; color: #909399 }
.unit-top { display: flex; align-items: center; justify-content: space-between }
.unit-code { font-size: 16px; font-weight: 700; color: #303133 }
.unit-meta { font-size: 12px; color: #909399; margin-top: 6px }
.unit-occupant { font-size: 12px; color: #606266; margin-top: 8px; min-height: 18px }
.unit-actions { margin-top: 6px; display: flex; justify-content: flex-end }
.empty-zone { grid-column: 1 / -1; text-align: center; color: #909399; padding: 30px 0 }
</style>
