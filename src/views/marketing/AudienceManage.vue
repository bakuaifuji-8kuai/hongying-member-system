<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">人群管理</h2>
      <p class="page-subtitle">创建会员分组，支持手动标签组和自动条件组</p>
    </div>

    <!-- 概览卡 -->
    <div class="stats-row">
      <div class="stat-card stat-primary">
        <div class="stat-label">人群总数</div>
        <div class="stat-value">{{ stats.totalAudience }}</div>
      </div>
      <div class="stat-card stat-success">
        <div class="stat-label">手动人群</div>
        <div class="stat-value">{{ stats.manualCount }}</div>
      </div>
      <div class="stat-card stat-warning">
        <div class="stat-label">自动人群</div>
        <div class="stat-value">{{ stats.autoCount }}</div>
      </div>
      <div class="stat-card stat-info">
        <div class="stat-label">覆盖会员</div>
        <div class="stat-value">{{ stats.totalMembers.toLocaleString() }}</div>
      </div>
    </div>

    <!-- Tab 切换 -->
    <el-tabs v-model="activeTab" class="main-tabs">
      <el-tab-pane label="全部人群" name="all">
        <div class="action-bar">
          <div class="filter-left">
            <el-input v-model="searchKey" placeholder="搜索人群名称" clearable style="width: 240px" :prefix-icon="Search" />
            <el-select v-model="filterType" placeholder="全部类型" clearable style="width: 140px">
              <el-option label="全部类型" value="" />
              <el-option label="手动人群" value="manual" />
              <el-option label="自动人群" value="auto" />
            </el-select>
            <el-select v-model="filterStatus" placeholder="全部状态" clearable style="width: 140px">
              <el-option label="全部状态" value="" />
              <el-option label="启用" value="enabled" />
              <el-option label="停用" value="disabled" />
            </el-select>
          </div>
          <div class="filter-right">
            <el-button @click="handleReset">重置</el-button>
            <el-button type="primary" :icon="Plus" @click="handleAdd">新建人群</el-button>
          </div>
        </div>

        <el-table :data="filteredList" border stripe style="width: 100%">
          <el-table-column type="index" label="序号" width="60" align="center" />
          <el-table-column prop="name" label="人群名称" min-width="200">
            <template #default="{ row }">
              <div class="name-cell">
                <el-tag v-if="row.type === 'auto'" type="warning" size="small" class="type-tag">自动</el-tag>
                <el-tag v-else type="success" size="small" class="type-tag">手动</el-tag>
                <span>{{ row.name }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="成员数" width="140" align="center">
            <template #default="{ row }">
              <span class="member-count">{{ row.memberCount.toLocaleString() }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="description" label="描述" min-width="200" show-overflow-tooltip />
          <el-table-column label="状态" width="100" align="center">
            <template #default="{ row }">
              <el-switch
                v-model="row.status"
                active-value="enabled"
                inactive-value="disabled"
                @change="handleToggleStatus(row as any)"
              />
            </template>
          </el-table-column>
          <el-table-column prop="updateTime" label="最近更新" width="170" align="center" />
          <el-table-column label="操作" width="220" align="center" fixed="right">
            <template #default="{ row }">
              <el-button type="primary" link size="small" @click="handleView(row as any)">查看成员</el-button>
              <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
              <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>

      <el-tab-pane label="手动标签" name="manual">
        <el-empty description="手动标签管理已迁移至「会员管理 → 标签管理」" />
      </el-tab-pane>
    </el-tabs>

    <!-- 新建/编辑弹窗 -->
    <el-dialog
      v-model="formVisible"
      :title="formMode === 'add' ? '新建人群' : '编辑人群'"
      width="720px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="人群名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入人群名称，如：近30天活跃会员" />
        </el-form-item>
        <el-form-item label="人群类型" prop="type">
          <el-radio-group v-model="formData.type">
            <el-radio value="auto">自动人群（按条件筛选）</el-radio>
            <el-radio value="manual">手动人群（勾选会员）</el-radio>
          </el-radio-group>
        </el-form-item>

        <!-- 自动人群：筛选条件 -->
        <template v-if="formData.type === 'auto'">
          <el-divider content-position="left">筛选条件（满足任一即为命中）</el-divider>
          <div v-for="(cond, idx) in formData.conditions" :key="idx" class="condition-row">
            <el-select v-model="cond.field" placeholder="选择字段" style="width: 160px">
              <el-option label="会员等级" value="level" />
              <el-option label="注册天数" value="registerDays" />
              <el-option label="消费总额" value="totalSpend" />
              <el-option label="最近消费时间" value="lastSpend" />
              <el-option label="积分余额" value="points" />
              <el-option label="优惠券数量" value="couponCount" />
              <el-option label="所在商业体" value="commercial" />
              <el-option label="性别" value="gender" />
            </el-select>
            <el-select v-model="cond.operator" placeholder="操作符" style="width: 120px">
              <el-option label="等于" value="eq" />
              <el-option label="大于" value="gt" />
              <el-option label="小于" value="lt" />
              <el-option label="包含" value="contains" />
              <el-option label="范围" value="range" />
            </el-select>
            <el-input
              v-if="cond.operator !== 'range'"
              v-model="cond.value"
              placeholder="输入值"
              style="flex: 1"
            />
            <template v-else>
              <el-input v-model="cond.min" placeholder="最小值" style="width: 140px" />
              <span class="range-sep">~</span>
              <el-input v-model="cond.max" placeholder="最大值" style="width: 140px" />
            </template>
            <el-button type="danger" link :icon="Delete" @click="removeCondition(idx)">移除</el-button>
          </div>
          <el-button size="small" plain :icon="Plus" @click="addCondition" style="margin-top: 8px">添加条件</el-button>

          <el-form-item label="预估成员" style="margin-top: 20px">
            <el-tag type="warning">预计命中 {{ estimatedMembers }} 人</el-tag>
            <el-button link type="primary" @click="handleEstimate">点击重新估算</el-button>
          </el-form-item>
        </template>

        <!-- 手动人群：提示 -->
        <template v-else>
          <el-divider content-position="left">添加成员</el-divider>
          <el-alert
            title="手动人群"
            type="info"
            description="请在「会员管理 → 会员列表」中勾选会员后，点击顶部「加入人群」按钮将会员添加到此人群。"
            show-icon
            :closable="false"
          />
        </template>

        <el-form-item label="描述" prop="description" style="margin-top: 16px">
          <el-input v-model="formData.description" type="textarea" :rows="3" placeholder="可选，描述该人群的用途或特征" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleFormSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 查看成员弹窗 -->
    <el-dialog v-model="memberVisible" :title="`${currentAudience?.name || ''} - 成员列表`" width="900px" destroy-on-close>
      <div class="member-toolbar">
        <el-input v-model="memberSearch" placeholder="搜索会员昵称/手机号" clearable style="width: 240px" :prefix-icon="Search" />
        <el-tag type="info">共 {{ currentAudience?.memberCount.toLocaleString() }} 人</el-tag>
      </div>
      <el-table :data="filteredMembers" border stripe size="small" max-height="420">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="nickname" label="昵称" min-width="140" />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column label="等级" width="100" align="center">
          <template #default="{ row }">
            <el-tag size="small" :type="levelTag(row.level)">{{ row.level }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="totalSpend" label="消费总额" width="110" align="center">
          <template #default="{ row }">¥{{ row.totalSpend.toLocaleString() }}</template>
        </el-table-column>
        <el-table-column prop="registerTime" label="注册时间" width="170" align="center" />
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { Search, Plus, Delete } from '@element-plus/icons-vue'

interface Condition { field: string; operator: string; value?: string; min?: string; max?: string }
interface Audience {
  id: string; name: string; type: 'auto' | 'manual'; memberCount: number;
  description: string; status: 'enabled' | 'disabled'; updateTime: string;
  conditions?: Condition[];
}

const now = () => new Date().toLocaleString('zh-CN')

const tableData = ref<Audience[]>([
  { id: 'aud-001', name: '高价值会员（消费前20%）', type: 'auto', memberCount: 1247, description: '消费总额超过5000元的会员', status: 'enabled', updateTime: '2026-08-28 10:30:00',
    conditions: [{ field: 'totalSpend', operator: 'gt', value: '5000' }] },
  { id: 'aud-002', name: '近30天活跃会员', type: 'auto', memberCount: 3856, description: '最近30天内有消费的会员', status: 'enabled', updateTime: '2026-08-30 09:15:00',
    conditions: [{ field: 'lastSpend', operator: 'gt', value: '30' }] },
  { id: 'aud-003', name: '优惠券未使用提醒', type: 'auto', memberCount: 892, description: '持有3张以上未使用优惠券', status: 'enabled', updateTime: '2026-08-29 16:45:00',
    conditions: [{ field: 'couponCount', operator: 'gt', value: '3' }] },
  { id: 'aud-004', name: '新注册会员（7天内）', type: 'auto', memberCount: 156, description: '注册不超过7天的新会员', status: 'enabled', updateTime: '2026-08-31 08:00:00',
    conditions: [{ field: 'registerDays', operator: 'lt', value: '7' }] },
  { id: 'aud-005', name: '洋湖水街专属会员', type: 'auto', memberCount: 5280, description: '最近消费在洋湖水街商业体', status: 'enabled', updateTime: '2026-08-30 14:20:00',
    conditions: [{ field: 'commercial', operator: 'contains', value: '洋湖水街' }] },
  { id: 'aud-006', name: '会员日抽奖参与组', type: 'manual', memberCount: 88, description: '8月会员日活动参与会员', status: 'enabled', updateTime: '2026-08-25 11:00:00' },
  { id: 'aud-007', name: '睡眠会员（90天未活跃）', type: 'auto', memberCount: 2143, description: '最近90天无消费记录', status: 'disabled', updateTime: '2026-08-20 09:00:00',
    conditions: [{ field: 'lastSpend', operator: 'gt', value: '90' }] },
])

const stats = computed(() => ({
  totalAudience: tableData.value.length,
  manualCount: tableData.value.filter(a => a.type === 'manual').length,
  autoCount: tableData.value.filter(a => a.type === 'auto').length,
  totalMembers: tableData.value.reduce((s, a) => s + a.memberCount, 0),
}))

const activeTab = ref('all')
const searchKey = ref('')
const filterType = ref('')
const filterStatus = ref('')

const filteredList = computed(() => {
  let list = [...tableData.value]
  if (searchKey.value) list = list.filter(a => a.name.includes(searchKey.value))
  if (filterType.value) list = list.filter(a => a.type === filterType.value)
  if (filterStatus.value) list = list.filter(a => a.status === filterStatus.value)
  return list
})

function handleReset() { searchKey.value = ''; filterType.value = ''; filterStatus.value = '' }

// ---------- 表单 ----------
const formVisible = ref(false)
const formMode = ref<'add' | 'edit'>('add')
const formRef = ref<FormInstance>()

const defaultFormData = () => ({
  id: '', name: '', type: 'auto' as 'auto' | 'manual',
  description: '', status: 'enabled' as 'enabled' | 'disabled',
  conditions: [{ field: 'level', operator: 'eq', value: '', min: '', max: '' }] as Condition[]
})
const formData = reactive(defaultFormData())
const estimatedMembers = ref(0)

const formRules: FormRules = {
  name: [{ required: true, message: '请输入人群名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择人群类型', trigger: 'change' }],
}

function addCondition() {
  formData.conditions.push({ field: 'level', operator: 'eq', value: '', min: '', max: '' })
}
function removeCondition(idx: number) {
  if (formData.conditions.length <= 1) { ElMessage.warning('至少保留一个条件'); return }
  formData.conditions.splice(idx, 1)
}

function handleAdd() {
  formMode.value = 'add'
  Object.assign(formData, defaultFormData())
  estimatedMembers.value = 0
  formVisible.value = true
}
function handleEdit(row: Audience) {
  formMode.value = 'edit'
  Object.assign(formData, { ...defaultFormData(), ...row, conditions: row.conditions?.length ? JSON.parse(JSON.stringify(row.conditions)) : [{ field: 'level', operator: 'eq', value: '', min: '', max: '' }] })
  estimatedMembers.value = row.memberCount
  formVisible.value = true
}
function handleDelete(row: Audience) {
  ElMessageBox.confirm(`确认删除人群【${row.name}】吗？`, '删除确认', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(a => a.id !== row.id)
      ElMessage.success('删除成功')
    }).catch(() => {})
}
function handleToggleStatus(row: Audience) {
  ElMessage.success(`人群【${row.name}】已${row.status === 'enabled' ? '启用' : '停用'}`)
}
function handleEstimate() {
  // 模拟估算：根据条件数量给出估算
  const baseCount = 10000
  const reduction = formData.conditions.length * 0.3
  estimatedMembers.value = Math.floor(baseCount * (1 - reduction + Math.random() * 0.1))
  ElMessage.success(`估算完成：约 ${estimatedMembers.value} 人`)
}

function handleFormSubmit() {
  formRef.value?.validate((valid) => {
    if (!valid) return
    if (formMode.value === 'add') {
      tableData.value.push({
        id: `aud-${String(Date.now()).slice(-6)}`,
        name: formData.name, type: formData.type, memberCount: estimatedMembers.value || 0,
        description: formData.description, status: formData.status,
        updateTime: now(), conditions: formData.type === 'auto' ? JSON.parse(JSON.stringify(formData.conditions)) : undefined,
      })
      ElMessage.success('新建成功')
    } else {
      const target = tableData.value.find(a => a.id === formData.id)
      if (target) {
        Object.assign(target, {
          name: formData.name, description: formData.description, status: formData.status,
          conditions: formData.type === 'auto' ? JSON.parse(JSON.stringify(formData.conditions)) : undefined,
          memberCount: estimatedMembers.value || target.memberCount,
          updateTime: now(),
        })
      }
      ElMessage.success('编辑成功')
    }
    formVisible.value = false
  })
}

// ---------- 成员查看 ----------
const memberVisible = ref(false)
const currentAudience = ref<Audience | null>(null)
const memberSearch = ref('')
interface Member { id: string; nickname: string; phone: string; level: string; totalSpend: number; registerTime: string }

const mockMembers: Member[] = [
  { id: 'M001', nickname: '咖啡爱好者', phone: '138****1234', level: '金卡', totalSpend: 8650, registerTime: '2025-03-15 10:30:00' },
  { id: 'M002', nickname: '美食达人', phone: '139****5678', level: '钻石', totalSpend: 12300, registerTime: '2025-01-20 14:20:00' },
  { id: 'M003', nickname: '时尚达人', phone: '137****9012', level: '银卡', totalSpend: 3200, registerTime: '2025-06-08 09:15:00' },
  { id: 'M004', nickname: '数码控', phone: '136****3456', level: '普通', totalSpend: 880, registerTime: '2025-09-01 16:45:00' },
  { id: 'M005', nickname: '家庭主妇', phone: '135****7890', level: '金卡', totalSpend: 6520, registerTime: '2025-04-22 11:00:00' },
]

const filteredMembers = computed(() => {
  if (!memberSearch.value) return mockMembers
  return mockMembers.filter(m => m.nickname.includes(memberSearch.value) || m.phone.includes(memberSearch.value))
})

function handleView(row: Audience) {
  currentAudience.value = row
  memberSearch.value = ''
  memberVisible.value = true
}

function levelTag(level: string): string {
  const map: Record<string, string> = { '钻石': 'danger', '金卡': 'warning', '银卡': 'success', '普通': 'info' }
  return map[level] || 'info'
}
</script>

<style scoped>
.page-container { padding: 20px; background: #f5f7fa; min-height: 100%; }
.page-header { margin-bottom: 16px; }
.page-title { font-size: 20px; font-weight: 600; color: #303133; margin: 0 0 4px; }
.page-subtitle { font-size: 13px; color: #909399; margin: 0; }

.stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 16px; }
.stat-card { background: #fff; border-radius: 8px; padding: 16px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
.stat-primary .stat-value { color: #6366f1; }
.stat-success .stat-value { color: #10b981; }
.stat-warning .stat-value { color: #f59e0b; }
.stat-info .stat-value { color: #3b82f6; }
.stat-label { font-size: 13px; color: #909399; margin-bottom: 6px; }
.stat-value { font-size: 28px; font-weight: 700; }

.main-tabs { background: #fff; padding: 0 16px 16px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
.action-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px; }
.filter-left { display: flex; gap: 8px; flex-wrap: wrap; }
.filter-right { display: flex; gap: 8px; }

.name-cell { display: flex; align-items: center; gap: 8px; }
.type-tag { flex-shrink: 0; }
.member-count { font-weight: 600; color: #6366f1; }

.condition-row { display: flex; gap: 8px; align-items: center; margin-bottom: 8px; flex-wrap: wrap; }
.range-sep { color: #909399; }

.member-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
</style>
