<template>
  <BaseListPage
    ref="listRef"
    :filters="filters"
    :columns="columns"
    :fetch-data="fetchData"
    show-index
    show-action
    :action-width="100"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="'Plus'" /></el-icon>开通钱包
      </el-button>
      <el-button type="success" @click="handleExport">
        <el-icon><component :is="'Download'" /></el-icon>导出
      </el-button>
    </template>
    <template #walletStatus="{ row }">
      <el-tag :type="row.walletStatus === '已开通' ? 'success' : row.walletStatus === '已冻结' ? 'danger' : 'info'" size="small">{{ row.walletStatus }}</el-tag>
    </template>
    <template #payStatus="{ row }">
      <el-tag :type="row.payStatus === '已开通' ? 'success' : 'info'" size="small">{{ row.payStatus }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleDetail(row)">详情</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="钱包账户详情" width="720px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="会员手机号">{{ currentItem.mobile }}</el-descriptions-item>
      <el-descriptions-item label="会员卡号">{{ currentItem.memberCardNo }}</el-descriptions-item>
      <el-descriptions-item label="钱包状态">
        <el-tag :type="currentItem.walletStatus === '已开通' ? 'success' : 'info'" size="small">{{ currentItem.walletStatus }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="免密支付状态">
        <el-tag :type="currentItem.payStatus === '已开通' ? 'success' : 'info'" size="small">{{ currentItem.payStatus }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="购物卡卡号" :span="2">{{ currentItem.cardNo || '—' }}</el-descriptions-item>
      <el-descriptions-item label="钱包余额">{{ currentItem.balance }}</el-descriptions-item>
      <el-descriptions-item label="累计充值">{{ currentItem.totalRecharge }}</el-descriptions-item>
      <el-descriptions-item label="累计消费">{{ currentItem.totalConsume }}</el-descriptions-item>
      <el-descriptions-item label="积分余额">{{ currentItem.points }}</el-descriptions-item>
      <el-descriptions-item label="开通时间" :span="2">{{ currentItem.openTime }}</el-descriptions-item>
    </el-descriptions>
  </el-dialog>

  <el-dialog v-model="dialogVisible" title="开通钱包" width="560px">
    <el-form ref="formRef" :model="form" :rules="formRules" label-width="120px">
      <el-form-item label="会员手机号" prop="mobile">
        <el-input v-model="form.mobile" placeholder="请输入会员手机号" />
      </el-form-item>
      <el-form-item label="会员卡号" prop="memberCardNo">
        <el-input v-model="form.memberCardNo" placeholder="请输入会员卡号" />
      </el-form-item>
      <el-form-item label="开通免密支付" prop="payStatus">
        <el-switch v-model="form.payStatus" active-value="已开通" inactive-value="未开通" active-text="已开通" inactive-text="未开通" />
      </el-form-item>
      <el-form-item label="初始充值金额" prop="initialAmount">
        <el-input-number v-model="form.initialAmount" :min="0" :precision="2" controls-position="right" style="width: 100%" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import api from '@/utils/api'

const listRef = ref()

const filters = [
  { prop: 'openTime', label: '钱包开通时间', type: 'daterange' as const },
  { prop: 'mobile', label: '会员手机号', type: 'input' as const },
  { prop: 'memberCardNo', label: '会员卡号', type: 'input' as const },
  { prop: 'walletStatus', label: '钱包状态', type: 'select' as const, options: [
    { label: '已开通', value: '已开通' },
    { label: '未开通', value: '未开通' },
    { label: '已冻结', value: '已冻结' },
  ] },
  { prop: 'payStatus', label: '免密支付状态', type: 'select' as const, options: [
    { label: '已开通', value: '已开通' },
    { label: '未开通', value: '未开通' },
  ] },
  { prop: 'cardNo', label: '购物卡卡号', type: 'input' as const },
]

const columns = [
  { prop: 'mobile', label: '会员手机号', width: 140 },
  { prop: 'memberCardNo', label: '会员卡号', width: 150 },
  { prop: 'walletStatus', label: '钱包状态', width: 110, align: 'center' as const, slot: 'walletStatus' },
  { prop: 'payStatus', label: '免密支付状态', width: 120, align: 'center' as const, slot: 'payStatus' },
  { prop: 'cardNo', label: '购物卡卡号', minWidth: 170 },
]

interface WalletAccountItem {
  id: number
  mobile: string
  memberCardNo: string
  walletStatus: string
  payStatus: string
  cardNo: string
  balance: string
  totalRecharge: string
  totalConsume: string
  points: number
  openTime: string
}

async function fetchData(params: any): Promise<{ list: WalletAccountItem[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.mobile) query.mobile = params.mobile
  if (params.memberCardNo) query.memberCardNo = params.memberCardNo
  if (params.walletStatus) query.walletStatus = params.walletStatus
  if (params.payStatus) query.payStatus = params.payStatus
  if (params.cardNo) query.cardNo = params.cardNo
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/wallet/accounts?${qs}`)
  return {
    list: (data.list || []).map((item: any) => ({
      id: item.id,
      mobile: item.mobile || '',
      memberCardNo: item.memberCardNo || '',
      walletStatus: item.walletStatus || '已开通',
      payStatus: item.payStatus || '未开通',
      cardNo: item.cardNo || '—',
      balance: item.balance || '¥0.00',
      totalRecharge: item.totalRecharge || '¥0.00',
      totalConsume: item.totalConsume || '¥0.00',
      points: item.points || 0,
      openTime: item.openTime || item.createdAt || '',
    })),
    total: data.total || 0,
  }
}

const detailVisible = ref(false)
const dialogVisible = ref(false)
const currentItem = ref<WalletAccountItem | null>(null)
const formRef = ref<FormInstance>()

interface WalletForm {
  mobile: string
  memberCardNo: string
  payStatus: string
  initialAmount: number
}

const form = reactive<WalletForm>({
  mobile: '',
  memberCardNo: '',
  payStatus: '未开通',
  initialAmount: 0,
})

const formRules: FormRules = {
  mobile: [{ required: true, message: '请输入会员手机号', trigger: 'blur' }],
  memberCardNo: [{ required: true, message: '请输入会员卡号', trigger: 'blur' }],
}

function handleDetail(row: WalletAccountItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleAdd() {
  form.mobile = ''
  form.memberCardNo = ''
  form.payStatus = '未开通'
  form.initialAmount = 0
  dialogVisible.value = true
}

async function handleSubmit() {
  formRef.value?.validate(async (valid) => {
    if (valid) {
      try {
        await api.post('/v1/wallet/accounts', {
          mobile: form.mobile,
          memberCardNo: form.memberCardNo,
          walletStatus: '已开通',
          payStatus: form.payStatus,
          cardNo: '—',
          balance: `¥${form.initialAmount.toFixed(2)}`,
          totalRecharge: `¥${form.initialAmount.toFixed(2)}`,
          totalConsume: '¥0.00',
          points: 0,
          openTime: new Date().toISOString().slice(0, 19).replace('T', ' '),
          member: form.memberCardNo,
          status: 'enabled',
        })
        ElMessage.success('钱包开通成功')
        dialogVisible.value = false
        listRef.value?.loadData()
      } catch (err) {
        ElMessage.error(err instanceof Error ? err.message : '开通失败')
      }
    }
  })
}

function handleExport() {
  ElMessage.success('导出成功')
}
</script>