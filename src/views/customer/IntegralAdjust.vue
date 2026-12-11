<template>
  <div class="page-container">
    <div class="table-container">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="积分调整" name="adjust">
          <div class="filter-bar" style="margin-bottom: 12px">
            <el-form :inline="true" :model="searchForm">
              <el-form-item label="会员卡号">
                <el-input v-model="searchForm.cardNo" placeholder="请输入会员卡号" clearable style="width: 200px" @keyup.enter="handleSearch" />
              </el-form-item>
              <el-form-item label="手机号">
                <el-input v-model="searchForm.phone" placeholder="请输入手机号" clearable style="width: 200px" @keyup.enter="handleSearch" />
              </el-form-item>
              <el-form-item label="快捷搜索">
                <el-select v-model="searchForm.quickSelect" placeholder="快速选择会员" clearable style="width: 180px" @change="handleQuickSelect">
                  <el-option v-for="m in memberDatabase" :key="m.cardNo" :label="`${m.name} (${m.cardNo})`" :value="m.cardNo" />
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleSearch">搜索</el-button>
                <el-button @click="handleReset">重置</el-button>
              </el-form-item>
            </el-form>
          </div>

          <el-empty v-if="!searched" description="请先搜索要调整积分的会员" />

          <template v-else>
            <el-card shadow="never" style="margin-bottom: 16px">
              <template #header><span>会员信息</span></template>
              <el-descriptions :column="3" border>
                <el-descriptions-item label="会员卡号">{{ memberInfo.cardNo }}</el-descriptions-item>
                <el-descriptions-item label="会员姓名">{{ memberInfo.name }}</el-descriptions-item>
                <el-descriptions-item label="手机号">{{ memberInfo.phone }}</el-descriptions-item>
                <el-descriptions-item label="会员等级">
                  <el-tag :type="getLevelTagType(memberInfo.level)">{{ memberInfo.level }}</el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="当前可用积分">
                  <span style="color: #E6A23C; font-weight: 600; font-size: 16px">{{ memberInfo.integral.toLocaleString() }}</span>
                </el-descriptions-item>
                <el-descriptions-item label="冻结积分">{{ memberInfo.frozenIntegral.toLocaleString() }}</el-descriptions-item>
              </el-descriptions>
            </el-card>

            <el-card shadow="never">
              <template #header><span>积分调整</span></template>
              <el-form :model="adjustForm" label-width="120px" style="max-width: 640px">
                <el-form-item label="调整类型">
                  <el-radio-group v-model="adjustForm.type">
                    <el-radio value="add">增加</el-radio>
                    <el-radio value="deduct">扣减</el-radio>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="调整积分数量">
                  <el-input-number v-model="adjustForm.amount" :min="1" :max="99999" style="width: 200px" />
                  <span style="margin-left: 10px">积分</span>
                </el-form-item>
                <el-form-item label="调整原因">
                  <el-select v-model="adjustForm.reason" placeholder="请选择调整原因" style="width: 320px">
                    <el-option label="会员投诉补偿" value="会员投诉补偿" />
                    <el-option label="活动补偿" value="活动补偿" />
                    <el-option label="系统异常补偿" value="系统异常补偿" />
                    <el-option label="员工操作失误" value="员工操作失误" />
                    <el-option label="积分过期延期" value="积分过期延期" />
                    <el-option label="违规积分扣回" value="违规积分扣回" />
                    <el-option label="其他" value="其他" />
                  </el-select>
                </el-form-item>
                <el-form-item label="来源商业体（选填）">
                  <el-select v-model="adjustForm.commercialId" placeholder="不选则记录为系统调整" clearable style="width: 320px" filterable>
                    <el-option
                      v-for="c in orgStore.commercialList"
                      :key="c.fullId"
                      :value="c.fullId"
                      :label="c.name"
                    />
                  </el-select>
                </el-form-item>
                <el-form-item label="来源门店（选填）">
                  <el-select
                    v-model="adjustForm.storeId"
                    :placeholder="adjustForm.commercialId ? '不选则只定位到商业体' : '请先选商业体'"
                    clearable
                    style="width: 320px"
                    filterable
                    :disabled="!adjustForm.commercialId"
                  >
                    <el-option
                      v-for="s in orgStore.flatStoreList.filter(st => adjustForm.commercialId ? st.commercial === adjustForm.commercialId.split('-')[1] : false)"
                      :key="s.id"
                      :value="s.id"
                      :label="s.name"
                    />
                  </el-select>
                </el-form-item>
                <el-form-item label="具体动作描述">
                  <el-input v-model="adjustForm.action" placeholder="如：运营补偿-多倍积分漏发补发 / 参与洋湖水街中秋活动发放" maxlength="80" show-word-limit style="width: 320px" />
                </el-form-item>
                <el-form-item label="备注说明">
                  <el-input v-model="adjustForm.remark" type="textarea" :rows="3" placeholder="请输入备注说明" maxlength="200" show-word-limit />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="handleSubmit">提交调整</el-button>
                  <el-button @click="handleResetForm">重置</el-button>
                </el-form-item>
              </el-form>
            </el-card>
          </template>
        </el-tab-pane>

        <el-tab-pane label="操作记录" name="logs">
          <div class="filter-bar" style="margin-bottom: 12px">
            <el-form :inline="true" :model="logFilter">
              <el-form-item label="会员卡号">
                <el-input v-model="logFilter.cardNo" placeholder="请输入会员卡号" clearable style="width: 180px" />
              </el-form-item>
              <el-form-item label="会员姓名">
                <el-input v-model="logFilter.memberName" placeholder="请输入会员姓名" clearable style="width: 180px" />
              </el-form-item>
              <el-form-item label="调整类型">
                <el-select v-model="logFilter.type" placeholder="请选择" clearable style="width: 140px">
                  <el-option label="增加" value="增加" />
                  <el-option label="扣减" value="扣减" />
                </el-select>
              </el-form-item>
              <el-form-item label="调整原因">
                <el-select v-model="logFilter.reason" placeholder="请选择" clearable style="width: 160px">
                  <el-option v-for="r in reasonOptions" :key="r" :label="r" :value="r" />
                </el-select>
              </el-form-item>
              <el-form-item label="操作时间">
                <el-date-picker v-model="logFilter.dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 240px" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleLogSearch">筛选</el-button>
                <el-button @click="handleLogReset">重置</el-button>
              </el-form-item>
            </el-form>
          </div>

          <div class="action-bar">
            <el-button type="success" @click="handleLogExport">
              <el-icon><component :is="'Download'" /></el-icon>导出记录
            </el-button>
          </div>

          <el-table :data="filteredLogData" border stripe style="width: 100%">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="operateTime" label="操作时间" min-width="160" />
            <el-table-column prop="operator" label="操作人" width="100" />
            <el-table-column prop="cardNo" label="会员卡号" width="120" />
            <el-table-column prop="memberName" label="会员姓名" width="100" />
            <el-table-column prop="type" label="调整类型" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="row.type === '增加' ? 'success' : 'danger'">{{ row.type }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="amount" label="调整积分" width="110" align="center">
              <template #default="{ row }">
                <span :style="{ color: row.type === '增加' ? '#67C23A' : '#F56C6C', fontWeight: 600 }">{{ row.type === '增加' ? '+' : '-' }}{{ row.amount }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="afterAmount" label="调整后积分" width="110" align="center" />
            <el-table-column prop="reason" label="调整原因" min-width="130" />
            <el-table-column label="来源商业体·门店" min-width="160">
              <template #default="{ row }">
                <template v-if="row.commercialId">
                  <el-tag size="small" effect="plain" type="primary">{{ (orgStore.commercialList.find(c=>c.fullId===row.commercialId)?.name) || row.commercialId }}</el-tag>
                  <el-tag v-if="row.storeId" size="small" effect="plain" type="info" style="margin-left:4px">{{ (orgStore.flatStoreList.find(s=>s.id===row.storeId)?.name) || row.storeId }}</el-tag>
                </template>
                <span v-else style="color:#C0C4CC">—</span>
              </template>
            </el-table-column>
            <el-table-column prop="action" label="具体动作" min-width="180">
              <template #default="{ row }">
                <span v-if="row.action">{{ row.action }}</span>
                <span v-else style="color:#C0C4CC">—</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="80" align="center" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handleLogView(row)">查看</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>

  <el-dialog v-model="logDetailVisible" title="调整记录详情" width="600px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="操作时间">{{ currentLog?.operateTime }}</el-descriptions-item>
      <el-descriptions-item label="操作人">{{ currentLog?.operator }}</el-descriptions-item>
      <el-descriptions-item label="会员卡号">{{ currentLog?.cardNo }}</el-descriptions-item>
      <el-descriptions-item label="会员姓名">{{ currentLog?.memberName }}</el-descriptions-item>
      <el-descriptions-item label="调整类型">
        <el-tag :type="currentLog?.type === '增加' ? 'success' : 'danger'">{{ currentLog?.type }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="调整积分">
        <span :style="{ color: currentLog?.type === '增加' ? '#67C23A' : '#F56C6C', fontWeight: 600 }">{{ currentLog?.type === '增加' ? '+' : '-' }}{{ currentLog?.amount }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="调整前积分">{{ currentLog?.beforeAmount?.toLocaleString() }}</el-descriptions-item>
      <el-descriptions-item label="调整后积分">{{ currentLog?.afterAmount?.toLocaleString() }}</el-descriptions-item>
      <el-descriptions-item label="调整原因" :span="2">{{ currentLog?.reason }}</el-descriptions-item>
      <el-descriptions-item label="备注说明" :span="2">{{ currentLog?.remark || '-' }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="logDetailVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useOrgStore } from '@/stores/org'

const orgStore = useOrgStore()

const activeTab = ref('adjust')
const searched = ref(false)

const searchForm = reactive({ cardNo: '', phone: '', quickSelect: '' })

// 会员数据库 - 与IntegralList共享
interface MemberInfo {
  cardNo: string
  name: string
  phone: string
  level: string
  integral: number
  frozenIntegral: number
}

const memberDatabase = ref<MemberInfo[]>([
  { cardNo: 'M001', name: '张三', phone: '138****8888', level: '黄金', integral: 48600, frozenIntegral: 4200 },
  { cardNo: 'M002', name: '李四', phone: '139****6666', level: '白银', integral: 21200, frozenIntegral: 2300 },
  { cardNo: 'M003', name: '王五', phone: '137****2222', level: '钻石', integral: 120000, frozenIntegral: 8600 },
  { cardNo: 'M004', name: '赵六', phone: '136****3333', level: '黄金', integral: 42100, frozenIntegral: 3100 },
  { cardNo: 'M005', name: '孙七', phone: '135****5555', level: '普通', integral: 8200, frozenIntegral: 400 },
  { cardNo: 'M006', name: '周八', phone: '134****7777', level: '白银', integral: 17600, frozenIntegral: 1300 },
  { cardNo: 'M007', name: '吴九', phone: '133****9999', level: '黄金', integral: 58900, frozenIntegral: 3400 },
  { cardNo: 'M008', name: '郑十', phone: '132****1111', level: '钻石', integral: 248000, frozenIntegral: 8800 },
])

const memberInfo = reactive<MemberInfo>({
  cardNo: '', name: '', phone: '', level: '', integral: 0, frozenIntegral: 0,
})

const adjustForm = reactive({
  type: 'add' as 'add' | 'deduct',
  amount: 100,
  reason: '',
  action: '',
  commercialId: '',
  storeId: '',
  remark: '',
})

const logFilter = reactive({
  cardNo: '',
  memberName: '',
  type: '',
  reason: '',
  dateRange: [] as string[],
})

const reasonOptions = [
  '会员投诉补偿', '活动补偿', '系统异常补偿', '员工操作失误',
  '积分过期延期', '违规积分扣回', '其他',
]

interface LogItem {
  operateTime: string
  operator: string
  cardNo: string
  memberName: string
  type: string
  amount: number
  beforeAmount: number
  afterAmount: number
  reason: string
  action?: string
  commercialId?: string
  storeId?: string
  remark: string
}

const logData = ref<LogItem[]>([
  { operateTime: '2026-08-10 15:20:30', operator: '运营-张伟', cardNo: 'M001', memberName: '张三', type: '增加', amount: 500, beforeAmount: 48100, afterAmount: 48600, reason: '活动补偿', remark: '会员活动参与奖励积分' },
  { operateTime: '2026-08-10 14:30:25', operator: '运营-李娜', cardNo: 'M003', memberName: '王五', type: '增加', amount: 1000, beforeAmount: 119000, afterAmount: 120000, reason: '活动补偿', remark: '参与社区活动奖励' },
  { operateTime: '2026-08-09 16:45:12', operator: '运营-王芳', cardNo: 'M005', memberName: '孙七', type: '扣减', amount: 200, beforeAmount: 8400, afterAmount: 8200, reason: '违规积分扣回', remark: '异常交易获取积分扣回' },
  { operateTime: '2026-08-09 11:30:08', operator: '运营-张伟', cardNo: 'M002', memberName: '李四', type: '增加', amount: 300, beforeAmount: 20900, afterAmount: 21200, reason: '活动补偿', remark: '满额积分活动补偿' },
  { operateTime: '2026-08-08 17:20:45', operator: '运营-刘强', cardNo: 'M007', memberName: '吴九', type: '增加', amount: 800, beforeAmount: 58100, afterAmount: 58900, reason: '活动补偿', remark: '会员活动参与奖励积分' },
  { operateTime: '2026-08-08 10:15:30', operator: '运营-陈静', cardNo: 'M004', memberName: '赵六', type: '扣减', amount: 500, beforeAmount: 42600, afterAmount: 42100, reason: '员工操作失误', remark: '员工误操作多赠送积分，扣回500积分' },
  { operateTime: '2026-08-07 16:40:20', operator: '运营-李娜', cardNo: 'M008', memberName: '郑十', type: '增加', amount: 2000, beforeAmount: 246000, afterAmount: 248000, reason: '活动补偿', remark: '老带新活动奖励' },
  { operateTime: '2026-08-07 09:25:15', operator: '运营-王芳', cardNo: 'M006', memberName: '周八', type: '增加', amount: 200, beforeAmount: 17400, afterAmount: 17600, reason: '会员投诉补偿', remark: '会员投诉处理补偿积分' },
  { operateTime: '2026-08-06 14:50:10', operator: '运营-张伟', cardNo: 'M003', memberName: '王五', type: '扣减', amount: 300, beforeAmount: 119300, afterAmount: 119000, reason: '积分过期延期', remark: '延期过期积分后扣回' },
  { operateTime: '2026-08-06 11:15:40', operator: '运营-陈静', cardNo: 'M001', memberName: '张三', type: '增加', amount: 1000, beforeAmount: 47100, afterAmount: 48100, reason: '活动补偿', remark: '多倍积分活动补偿' },
  { operateTime: '2026-08-05 15:30:25', operator: '运营-刘强', cardNo: 'M005', memberName: '孙七', type: '增加', amount: 500, beforeAmount: 7900, afterAmount: 8400, reason: '系统异常补偿', remark: '系统积分未到账补偿' },
  { operateTime: '2026-08-05 09:45:18', operator: '运营-李娜', cardNo: 'M002', memberName: '李四', type: '扣减', amount: 150, beforeAmount: 21050, afterAmount: 20900, reason: '违规积分扣回', remark: '违规获取积分扣回' },
  { operateTime: '2026-08-04 16:20:30', operator: '运营-王芳', cardNo: 'M007', memberName: '吴九', type: '增加', amount: 600, beforeAmount: 57500, afterAmount: 58100, reason: '活动补偿', remark: '会员活动奖励' },
  { operateTime: '2026-08-04 10:30:15', operator: '运营-张伟', cardNo: 'M006', memberName: '周八', type: '增加', amount: 800, beforeAmount: 16600, afterAmount: 17400, reason: '活动补偿', remark: '社区活动参与奖励' },
  { operateTime: '2026-08-03 14:15:40', operator: '运营-陈静', cardNo: 'M008', memberName: '郑十', type: '扣减', amount: 500, beforeAmount: 246500, afterAmount: 246000, reason: '其他', remark: '积分结算调整' },
  { operateTime: '2026-08-03 09:50:20', operator: '运营-刘强', cardNo: 'M004', memberName: '赵六', type: '增加', amount: 2000, beforeAmount: 40600, afterAmount: 42600, reason: '满额积分活动', remark: '满额赠送积分奖励' },
  { operateTime: '2026-08-02 17:10:35', operator: '运营-李娜', cardNo: 'M003', memberName: '王五', type: '增加', amount: 500, beforeAmount: 118800, afterAmount: 119300, reason: '活动补偿', remark: '限时活动积分补偿' },
  { operateTime: '2026-08-02 11:25:50', operator: '运营-王芳', cardNo: 'M001', memberName: '张三', type: '扣减', amount: 200, beforeAmount: 47300, afterAmount: 47100, reason: '员工操作失误', remark: '误操作扣回' },
])

const filteredLogData = computed(() => {
  let list = [...logData.value]
  if (logFilter.cardNo) list = list.filter(i => i.cardNo.includes(logFilter.cardNo))
  if (logFilter.memberName) list = list.filter(i => i.memberName.includes(logFilter.memberName))
  if (logFilter.type) list = list.filter(i => i.type === logFilter.type)
  if (logFilter.reason) list = list.filter(i => i.reason === logFilter.reason)
  if (logFilter.dateRange?.length === 2) {
    const [start, end] = logFilter.dateRange
    list = list.filter(i => {
      const date = i.operateTime.split(' ')[0]
      return date >= start && date <= end
    })
  }
  return list
})

const logDetailVisible = ref(false)
const currentLog = ref<LogItem>()

function getLevelTagType(level: string) {
  const map: Record<string, string> = {
    '钻石': 'danger',
    '黄金': 'warning',
    '白银': 'info',
    '普通': '',
  }
  return map[level] || ''
}

function handleQuickSelect(cardNo: string) {
  if (!cardNo) return
  const member = memberDatabase.value.find(m => m.cardNo === cardNo)
  if (member) {
    Object.assign(memberInfo, member)
    searched.value = true
  }
}

function handleSearch() {
  if (!searchForm.cardNo && !searchForm.phone) {
    ElMessage.warning('请输入会员卡号或手机号')
    return
  }
  const member = memberDatabase.value.find(m =>
    (searchForm.cardNo && m.cardNo.includes(searchForm.cardNo)) ||
    (searchForm.phone && m.phone.includes(searchForm.phone))
  )
  if (member) {
    Object.assign(memberInfo, member)
    searched.value = true
    ElMessage.success(`查询到会员：${member.name}`)
  } else {
    ElMessage.warning('未找到匹配的会员，请使用以下测试卡号：M001-M008')
  }
}

function handleReset() {
  searchForm.cardNo = ''
  searchForm.phone = ''
  searchForm.quickSelect = ''
  searched.value = false
  handleResetForm()
}

function handleResetForm() {
  adjustForm.type = 'add'
  adjustForm.amount = 100
  adjustForm.reason = ''
  adjustForm.remark = ''
}

function handleSubmit() {
  if (!adjustForm.amount) {
    ElMessage.warning('请输入调整积分数量')
    return
  }
  if (!adjustForm.reason) {
    ElMessage.warning('请选择调整原因')
    return
  }
  const action = adjustForm.type === 'add' ? '增加' : '扣减'
  ElMessageBox.confirm(`确认${action} ${adjustForm.amount} 积分吗?`, '提示', { type: 'warning' })
    .then(() => {
      const now = new Date()
      const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`
      
      const beforeAmount = memberInfo.integral
      const changeAmount = adjustForm.type === 'add' ? adjustForm.amount : -adjustForm.amount
      const afterAmount = beforeAmount + changeAmount
      
      // 更新会员积分
      memberInfo.integral = afterAmount
      
      // 更新会员数据库
      const memberIdx = memberDatabase.value.findIndex(m => m.cardNo === memberInfo.cardNo)
      if (memberIdx >= 0) {
        memberDatabase.value[memberIdx].integral = afterAmount
      }
      
      // 添加操作记录
      const newLog: LogItem = {
        operateTime: timeStr,
        operator: '管理员',
        cardNo: memberInfo.cardNo,
        memberName: memberInfo.name,
        type: action,
        amount: adjustForm.amount,
        beforeAmount,
        afterAmount,
        reason: adjustForm.reason,
        action: adjustForm.action || `${adjustForm.reason}${action}${adjustForm.amount}积分`,
        commercialId: adjustForm.commercialId || undefined,
        storeId: adjustForm.storeId || undefined,
        remark: adjustForm.remark,
      }
      logData.value.unshift(newLog)
      
      ElMessage.success(`已${action} ${adjustForm.amount} 积分，调整后积分：${afterAmount.toLocaleString()}`)
      handleResetForm()
    })
    .catch(() => {})
}

function handleLogSearch() { ElMessage.success('筛选成功') }
function handleLogReset() {
  logFilter.cardNo = ''
  logFilter.memberName = ''
  logFilter.type = ''
  logFilter.reason = ''
  logFilter.dateRange = []
}
function handleLogExport() { ElMessage.success('正在导出调整记录') }

function handleLogView(row: LogItem) {
  currentLog.value = row
  logDetailVisible.value = true
}
</script>
