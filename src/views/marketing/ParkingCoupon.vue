<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :data="tableData"
    show-index
    show-action
    :action-width="240"
  >
    <template #status="{ row }">
      <el-tag :type="getStatusType(row.status)">{{ getStatusText(row.status) }}</el-tag>
    </template>
    <template #pointsLimit="{ row }">
      <el-tag :type="row.pointsLimit === 'exclusive' ? 'danger' : 'success'" size="small" effect="dark">
        {{ row.pointsLimit === 'exclusive' ? '不可同时使用' : '可同时使用' }}
      </el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
      <el-button type="success" link size="small" @click="handleListToPointMall(row as any)">上架积分商城</el-button>
      <el-button v-if="row.status === 'online'" type="danger" link size="small" @click="handleOffline(row as any)">下架</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="停车券详情" width="720px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="停车券名称" :span="2">{{ currentItem.couponName }}</el-descriptions-item>
      <el-descriptions-item label="免费时长">{{ currentItem.freeHours }}小时</el-descriptions-item>
      <el-descriptions-item label="使用条件">{{ currentItem.condition || '无门槛' }}</el-descriptions-item>
      <el-descriptions-item label="发放总量">{{ currentItem.totalCount }}</el-descriptions-item>
      <el-descriptions-item label="已领取">{{ currentItem.receiveCount }}</el-descriptions-item>
      <el-descriptions-item label="已使用">{{ currentItem.useCount }}</el-descriptions-item>
      <el-descriptions-item label="积分使用限制">
        <el-tag :type="currentItem.pointsLimit === 'exclusive' ? 'danger' : 'success'" size="small" effect="dark">
          {{ currentItem.pointsLimit === 'exclusive' ? '不可与积分同时使用' : '可与积分同时使用' }}
        </el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="getStatusType(currentItem.status)">{{ getStatusText(currentItem.status) }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="适用商业体">
        {{ buildBusinessText(currentItem.business || []) }}
      </el-descriptions-item>
      <el-descriptions-item label="创建时间" :span="2">{{ currentItem.createTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑停车券' : '新增停车券'" width="600px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="* 停车券名称" required>
        <el-input v-model="form.couponName" placeholder="请输入停车券名称" maxlength="50" show-word-limit />
      </el-form-item>
      <el-form-item label="* 免费时长" required>
        <el-input-number v-model="form.freeHours" :min="1" :max="24" style="width: 200px" />
        <span style="margin-left: 8px">小时</span>
      </el-form-item>
      <el-form-item label="使用条件">
        <el-input v-model="form.condition" placeholder="如：消费满100元" maxlength="50" show-word-limit />
      </el-form-item>
      <el-form-item label="发放总量">
        <el-input-number v-model="form.totalCount" :min="1" :max="999999" style="width: 200px" />
      </el-form-item>
      <el-form-item label="每人限领">
        <el-input-number v-model="form.perPersonLimit" :min="1" :max="10" style="width: 200px" />
      </el-form-item>
      <el-form-item label="积分使用限制">
        <el-radio-group v-model="form.pointsLimit">
          <el-radio value="coexist">可与积分同时使用</el-radio>
          <el-radio value="exclusive">不可与积分同时使用</el-radio>
        </el-radio-group>
        <div class="form-tip" style="width: 100%; color: #909399; font-size: 12px; line-height: 1.6">开启「不可与积分同时使用」后，会员使用该停车券时不能同时使用积分抵扣停车费</div>
      </el-form-item>
      <el-form-item label="有效期开始">
        <el-date-picker v-model="form.startDate" type="date" placeholder="选择开始日期" style="width: 100%" />
      </el-form-item>
      <el-form-item label="有效期结束">
        <el-date-picker v-model="form.endDate" type="date" placeholder="选择结束日期" style="width: 100%" />
      </el-form-item>
      <el-form-item label="适用商业体">
        <el-select v-model="form.business" multiple placeholder="请选择适用商业体" style="width: 100%">
          <el-option label="洋湖水街" value="洋湖水街" />
          <el-option label="天心阁古玩城" value="天心阁古玩城" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="listDialogVisible" title="上架到积分商城" width="550px">
    <div v-if="listTarget" class="list-dialog-content">
      <div class="dialog-info">
        <span class="label">停车券名称：</span>{{ listTarget.couponName }}
      </div>
      <el-form :model="listForm" label-width="110px" style="margin-top: 16px">
        <el-form-item label="兑换模式">
          <el-radio-group v-model="listForm.exchangeMode">
            <el-radio-button label="纯积分" />
            <el-radio-button label="积分+现金" />
          </el-radio-group>
        </el-form-item>
        <el-form-item label="所需积分" required>
          <el-input-number v-model="listForm.points" :min="1" :max="999999" :controls="false" style="width: 200px" />
          <span class="unit">积分</span>
        </el-form-item>
        <el-form-item v-if="listForm.exchangeMode === '积分+现金'" label="应付现金" required>
          <el-input-number v-model="listForm.cashAmount" :min="0.01" :max="99999" :precision="2" :controls="false" style="width: 200px" />
          <span class="unit">元</span>
        </el-form-item>
        <el-form-item label="积分库存" required>
          <el-input-number v-model="listForm.stock" :min="1" :max="9999999" :controls="false" style="width: 200px" />
          <span class="unit">件</span>
        </el-form-item>
        <el-form-item label="每人限购">
          <el-input-number v-model="listForm.perLimit" :min="0" :max="99" :controls="false" style="width: 200px" />
          <span class="unit">件（0表示不限）</span>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <el-button @click="listDialogVisible = false">取消</el-button>
      <el-button type="primary" @click="confirmListToPointMall">确认上架</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'couponName', label: '停车券名称', type: 'input' as const },
  { prop: 'business', label: '商业体', type: 'select' as const, options: [
    { label: '洋湖水街', value: '洋湖水街' },
    { label: '天心阁古玩城', value: '天心阁古玩城' },
  ]},
  { prop: 'status', label: '状态', type: 'select' as const, options: [{ label: '未开始', value: 'pending' }, { label: '进行中', value: 'online' }, { label: '已结束', value: 'ended' }] },
]

const columns = [
  { prop: 'couponName', label: '停车券名称', minWidth: 200 },
  { prop: 'businessText', label: '适用商业体', width: 150 },
  { prop: 'freeHours', label: '免费时长(小时)', width: 120, align: 'center' as const },
  { prop: 'condition', label: '使用条件', width: 120, align: 'center' as const },
  { prop: 'totalCount', label: '发放总量', width: 100, align: 'center' as const },
  { prop: 'receiveCount', label: '已领取', width: 100, align: 'center' as const },
  { prop: 'useCount', label: '已使用', width: 100, align: 'center' as const },
  { prop: 'pointsLimit', label: '积分使用限制', width: 130, align: 'center' as const, slot: 'pointsLimit' },
  { prop: 'status', label: '状态', width: 90, align: 'center' as const, slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

const formVisible = ref(false)
const isEdit = ref(false)

const form = reactive({
  couponName: '',
  freeHours: 2,
  condition: '',
  totalCount: 100,
  perPersonLimit: 1,
  pointsLimit: 'coexist',
  startDate: '',
  endDate: '',
  business: [] as string[],
})

const actions = [
  { label: '新增停车券', type: 'primary' as const, onClick: () => {
    isEdit.value = false
    form.couponName = ''
    form.freeHours = 2
    form.condition = ''
    form.totalCount = 100
    form.perPersonLimit = 1
    form.pointsLimit = 'coexist'
    form.startDate = ''
    form.endDate = ''
    form.business = []
    formVisible.value = true
  }},
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出停车券数据') },
]

interface ParkingCouponItem {
  couponName: string
  freeHours: number
  condition: string
  totalCount: number
  receiveCount: number
  useCount: number
  pointsLimit: string
  status: string
  createTime: string
  business: string[]
  businessText?: string
}

function buildBusinessText(business: string[]) {
  if (!business?.length) return '全商业体通用'
  return business.join('、')
}

const tableData = ref<ParkingCouponItem[]>([
  { couponName: '免费停车2小时', freeHours: 2, condition: '消费满100元', totalCount: 500, receiveCount: 345, useCount: 234, pointsLimit: 'coexist', status: 'online', createTime: '2026-07-10 09:00:00', business: ['洋湖水街'], businessText: '洋湖水街' },
  { couponName: '免费停车3小时', freeHours: 3, condition: '消费满200元', totalCount: 300, receiveCount: 189, useCount: 123, pointsLimit: 'exclusive', status: 'online', createTime: '2026-07-05 14:30:00', business: ['洋湖水街', '天心阁古玩城'], businessText: '洋湖水街、天心阁古玩城' },
  { couponName: '会员专属免费停车', freeHours: 4, condition: '会员专享', totalCount: 200, receiveCount: 89, useCount: 56, pointsLimit: 'coexist', status: 'pending', createTime: '2026-07-18 11:20:00', business: [], businessText: '全商业体通用' },
])

function getStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  const types: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = {
    pending: 'info',
    online: 'success',
    ended: 'danger',
  }
  return types[status] || 'info'
}

function getStatusText(status: string) {
  const texts: Record<string, string> = {
    pending: '未开始',
    online: '进行中',
    ended: '已结束',
  }
  return texts[status] || status
}

const detailVisible = ref(false)
const currentItem = ref<ParkingCouponItem | null>(null)
function handleView(row: ParkingCouponItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: ParkingCouponItem) {
  isEdit.value = true
  form.couponName = row.couponName
  form.freeHours = row.freeHours
  form.condition = row.condition
  form.totalCount = row.totalCount
  form.pointsLimit = row.pointsLimit || 'coexist'
  form.business = row.business ? [...row.business] : []
  formVisible.value = true
}

function handleOffline(row: ParkingCouponItem) {
  ElMessageBox.confirm(`确认下架停车券【${row.couponName}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      const index = tableData.value.findIndex(item => item.couponName === row.couponName)
      if (index !== -1) {
        tableData.value[index].status = 'ended'
        ElMessage.success('下架成功')
      }
    })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.couponName) {
    ElMessage.warning('请输入停车券名称')
    return
  }
  tableData.value.unshift({
    couponName: form.couponName,
    freeHours: form.freeHours,
    condition: form.condition || '无门槛',
    totalCount: form.totalCount,
    receiveCount: 0,
    useCount: 0,
    pointsLimit: form.pointsLimit,
    status: 'pending',
    createTime: new Date().toLocaleString('zh-CN'),
    business: [...form.business],
    businessText: buildBusinessText(form.business),
  })
  formVisible.value = false
  ElMessage.success('新增成功')
}

const listDialogVisible = ref(false)
const listTarget = ref<ParkingCouponItem | null>(null)
const listForm = ref({
  exchangeMode: '纯积分',
  points: 300,
  cashAmount: 0,
  stock: 100,
  perLimit: 0,
})

function handleListToPointMall(row: ParkingCouponItem) {
  listTarget.value = row
  listForm.value = { exchangeMode: '纯积分', points: 300, cashAmount: 0, stock: 100, perLimit: 0 }
  listDialogVisible.value = true
}

function confirmListToPointMall() {
  if (!listForm.value.points || listForm.value.points < 1) {
    ElMessage.warning('请设置所需积分')
    return
  }
  ElMessage.success(`已将【${listTarget.value?.couponName}】上架到积分商城`)
  listDialogVisible.value = false
}
</script>
