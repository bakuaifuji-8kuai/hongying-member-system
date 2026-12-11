<template>
  <BaseListPage
    ref="listRef"
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :fetch-data="fetchData"
    show-index
    show-action
    :action-width="160"
  >
    <template #type="{ row }">
      <el-tag :type="row.type === '获取' ? 'success' : 'danger'">{{ row.type }}</el-tag>
    </template>
    <template #amount="{ row }">
      <span :style="{ color: row.type === '获取' ? '#67C23A' : '#F56C6C' }">
        {{ row.type === '获取' ? '+' : '-' }}{{ row.amount }}
      </span>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleRemark(row)">备注</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="积分明细详情" width="560px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="时间">{{ currentRow?.time }}</el-descriptions-item>
      <el-descriptions-item label="会员卡号">{{ currentRow?.cardNo }}</el-descriptions-item>
      <el-descriptions-item label="会员姓名">{{ currentRow?.name }}</el-descriptions-item>
      <el-descriptions-item label="手机号">{{ currentRow?.phone }}</el-descriptions-item>
      <el-descriptions-item label="积分类型">
        <el-tag :type="currentRow?.type === '获取' ? 'success' : 'danger'">{{ currentRow?.type }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="积分数量">
        <span :style="{ color: currentRow?.type === '获取' ? '#67C23A' : '#F56C6C', fontWeight: 600 }">
          {{ currentRow?.type === '获取' ? '+' : '-' }}{{ currentRow?.amount }}
        </span>
      </el-descriptions-item>
      <el-descriptions-item label="来源分类">{{ currentRow?.source }}</el-descriptions-item>
      <el-descriptions-item label="具体动作">{{ currentRow?.action || '—' }}</el-descriptions-item>
      <el-descriptions-item label="来源门店">
        <el-tag v-if="currentRow?.commercialId || currentRow?.storeId" size="small" type="primary">
          {{ renderSource(currentRow!) }}
        </el-tag>
        <span v-else style="color: #c0c4cc;">系统自动</span>
      </el-descriptions-item>
      <el-descriptions-item label="操作人">{{ currentRow?.operator }}</el-descriptions-item>
      <el-descriptions-item label="关联订单" :span="2">{{ currentRow?.orderNo || '—' }}</el-descriptions-item>
      <el-descriptions-item label="备注" :span="2">{{ currentRow?.remark || '—' }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="remarkVisible" title="编辑备注" width="500px">
    <el-form :model="remarkForm" label-width="100px">
      <el-form-item label="会员姓名">
        <span>{{ remarkForm.name }} - {{ remarkForm.time }}</span>
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="remarkForm.remark" type="textarea" :rows="4" placeholder="请输入备注内容" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="remarkVisible = false">取消</el-button>
      <el-button type="primary" @click="handleRemarkSave">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import api from '@/utils/api'
import { useOrgStore } from '@/stores/org'
import { formatSourceText, shortNodeLabel } from '@/utils/formatSource'

const route = useRoute()
const orgStore = useOrgStore()

function renderSource(row: { commercialId?: string; storeId?: string }): string {
  if (!row.commercialId && !row.storeId) return '-'
  const c = row.commercialId ? orgStore.getById(row.commercialId) : undefined
  const s = row.storeId ? orgStore.getById(row.storeId) : undefined
  return formatSourceText(
    { commercialName: c ? shortNodeLabel(c.label, 'commercial') : undefined,
      storeName: s ? shortNodeLabel(s.label, 'store') : undefined }
  )
}

const listRef = ref()

const filters = [
  { prop: 'dateRange', label: '时间范围', type: 'daterange' as const },
  { prop: 'cardNo', label: '会员卡号', type: 'input' as const },
  { prop: 'phone', label: '手机号', type: 'input' as const },
  { prop: 'commercialId', label: '来源商业体', type: 'select' as const, options: orgStore.commercialList.value.map(c => ({ label: c.name, value: c.fullId })) },
  { prop: 'type', label: '积分类型', type: 'select' as const, options: [
    { label: '获取', value: '获取' },
    { label: '消耗', value: '消耗' },
  ] },
  { prop: 'source', label: '来源', type: 'select' as const, options: [
    { label: '消费获取', value: '消费获取' },
    { label: '活动获取', value: '活动获取' },
    { label: '签到获取', value: '签到获取' },
    { label: '积分调整', value: '积分调整' },
    { label: '抵现消耗', value: '抵现消耗' },
    { label: '兑换消耗', value: '兑换消耗' },
    { label: '过期清零', value: '过期清零' },
  ] },
]

const columns = [
  { prop: 'time', label: '时间', minWidth: '160' },
  { prop: 'cardNo', label: '会员卡号', width: 100 },
  { prop: 'name', label: '会员姓名', width: 80 },
  { prop: 'phone', label: '手机号', width: 120 },
  { prop: 'type', label: '积分类型', width: 100, align: 'center' as const, slot: 'type' },
  { prop: 'amount', label: '积分数量', width: 110, align: 'center' as const, slot: 'amount' },
  { prop: 'source', label: '来源分类', width: 120 },
  { prop: 'action', label: '具体动作', minWidth: 220 },
  { label: '来源门店', width: 170, render: (row: any) => renderSource(row) },
  { prop: 'orderNo', label: '关联单号', width: 160 },
  { prop: 'operator', label: '操作人', width: 100 },
  { prop: 'remark', label: '备注', minWidth: 180 },
]

// actions - 操作按钮
const actions = [
  { label: 'v2版本重置', type: 'warning' as const, onClick: () => handleV2Reset() },
  { label: '导出数据', type: 'primary' as const, onClick: () => ElMessage.success('正在导出积分明细...') },
]

// 当前积分版本（v1=原始滚动累积, v2=清零重置周期）
const integralVersion = ref<'v1' | 'v2'>('v2')
const lastResetDate = ref('2026-01-01 00:00:00')
const versionInfo = computed(() => `当前积分版本 ${integralVersion.value.toUpperCase()} ｜ 上次重置 ${lastResetDate.value}`)

function handleV2Reset() {
  ElMessageBox.confirm(
    `确认执行积分版本重置吗？\n\n版本切换至 V2 后：\n• 所有会员积分将清零并保留历史明细\n• 开启新的积分获取周期\n• 成长值等级不受影响\n\n此操作不可逆，请谨慎操作。`,
    '积分版本重置确认',
    { type: 'warning', confirmButtonText: '确认重置', cancelButtonText: '取消' }
  ).then(() => {
    integralVersion.value = 'v2'
    lastResetDate.value = new Date().toLocaleString('zh-CN')
    ElMessage.success('积分版本已切换至 V2，所有会员积分已清零开启新周期')
  }).catch(() => {})
}

interface IntegralItem {
  id: number
  time: string
  cardNo: string
  name: string
  phone: string
  type: string
  amount: number
  /** 来源分类：消费获取/签到获取/活动获取/兑换消耗/抵现消耗/过期清零/积分调整 */
  source: string
  /** 具体动作描述：参与XXX活动获取、兑换XXX优惠券消耗、在洋湖水街-瑞幸咖啡消费获取... */
  action?: string
  /** 来源商业体ID（可选，签到/活动等无门店归属的积分可空） */
  commercialId?: string
  /** 来源门店ID（可选） */
  storeId?: string
  orderNo: string
  remark: string
  operator: string
}

// Mock数据 - 与IntegralAdjust的会员数据关联
const MOCK_DATA: IntegralItem[] = [
  // M001 张三
  { id: 1, time: '2026-08-10 15:20:30', cardNo: 'M001', name: '张三', phone: '138****8888', type: '获取', amount: 500, source: '活动获取', action: '参与会员活动，系统自动发放', commercialId: 'org-bixiang', orderNo: 'HD20260810001', remark: '会员活动参与奖励', operator: '运营-张伟' },
  { id: 2, time: '2026-08-10 12:30:00', cardNo: 'M001', name: '张三', phone: '138****8888', type: '获取', amount: 128, source: '消费获取', action: '在洋湖水街-屈臣氏消费积分', commercialId: 'org-kaide', storeId: 'org-kaide-b-f1-01', orderNo: 'SO20260810001', remark: '商场购物', operator: '系统' },
  { id: 3, time: '2026-08-10 08:00:00', cardNo: 'M001', name: '张三', phone: '138****8888', type: '获取', amount: 5, source: '签到获取', action: '每日签到自动发放5积分', orderNo: 'QD20260810', remark: '每日签到', operator: '系统' },
  { id: 4, time: '2026-08-09 19:15:22', cardNo: 'M001', name: '张三', phone: '138****8888', type: '消耗', amount: 200, source: '兑换消耗', action: '兑换满100减20优惠券', commercialId: 'org-kaide', storeId: 'org-kaide-b-f1-01', orderNo: 'PO20260809001', remark: '兑换优惠券', operator: '系统' },
  { id: 5, time: '2026-08-09 14:30:10', cardNo: 'M001', name: '张三', phone: '138****8888', type: '获取', amount: 356, source: '消费获取', action: '在洋湖水街-喜茶消费积分', commercialId: 'org-kaide', storeId: 'org-kaide-a-f1-02', orderNo: 'SO20260809002', remark: '超市购物', operator: '系统' },
  { id: 6, time: '2026-08-08 20:45:33', cardNo: 'M001', name: '张三', phone: '138****8888', type: '消耗', amount: 500, source: '抵现消耗', action: '洋湖水街-海底捞火锅积分抵扣现金', commercialId: 'org-kaide', storeId: 'org-kaide-a-f2-01', orderNo: 'DX20260808001', remark: '积分抵现', operator: '系统' },
  { id: 7, time: '2026-08-08 12:00:00', cardNo: 'M001', name: '张三', phone: '138****8888', type: '获取', amount: 5, source: '签到获取', action: '每日签到自动发放5积分', orderNo: 'QD20260808', remark: '每日签到', operator: '系统' },
  { id: 8, time: '2026-08-07 16:30:00', cardNo: 'M001', name: '张三', phone: '138****8888', type: '获取', amount: 280, source: '活动获取', action: '参与洋湖水街中秋限时积分活动', commercialId: 'org-kaide', orderNo: 'HD20260807001', remark: '限时积分活动', operator: '系统' },
  { id: 9, time: '2026-08-07 10:15:45', cardNo: 'M001', name: '张三', phone: '138****8888', type: '获取', amount: 680, source: '消费获取', action: '在洋湖水街-优衣库服装消费积分', commercialId: 'org-kaide', storeId: 'org-kaide-b-f1-02', orderNo: 'SO20260807003', remark: '服装消费', operator: '系统' },
  { id: 10, time: '2026-08-06 11:15:40', cardNo: 'M001', name: '张三', phone: '138****8888', type: '获取', amount: 1000, source: '积分调整', action: '运营补偿：多倍积分漏发补发', orderNo: 'TZ20260806001', remark: '多倍积分补偿', operator: '运营-陈静' },
  { id: 11, time: '2026-08-05 18:20:30', cardNo: 'M001', name: '张三', phone: '138****8888', type: '消耗', amount: 1000, source: '兑换消耗', action: '兑换蓝牙耳机', commercialId: 'org-kaide', orderNo: 'PO20260805002', remark: '兑换蓝牙耳机', operator: '系统' },
  { id: 12, time: '2026-08-05 08:00:00', cardNo: 'M001', name: '张三', phone: '138****8888', type: '获取', amount: 5, source: '签到获取', action: '每日签到自动发放5积分', orderNo: 'QD20260805', remark: '每日签到', operator: '系统' },

  // M002 李四
  { id: 13, time: '2026-08-10 11:30:08', cardNo: 'M002', name: '李四', phone: '139****6666', type: '获取', amount: 300, source: '积分调整', action: '运营补偿：满额积分活动漏发补发', orderNo: 'TZ20260810002', remark: '满额积分补偿', operator: '运营-张伟' },
  { id: 14, time: '2026-08-09 16:45:12', cardNo: 'M002', name: '李四', phone: '139****6666', type: '获取', amount: 156, source: '消费获取', action: '在天心阁古玩城-吉野家餐饮消费积分', commercialId: 'org-bixiang', storeId: 'org-bixiang-a-f1-01', orderNo: 'SO20260809004', remark: '餐饮消费', operator: '系统' },
  { id: 15, time: '2026-08-09 09:00:00', cardNo: 'M002', name: '李四', phone: '139****6666', type: '获取', amount: 5, source: '签到获取', action: '每日签到自动发放5积分', orderNo: 'QD20260809', remark: '每日签到', operator: '系统' },
  { id: 16, time: '2026-08-08 14:20:30', cardNo: 'M002', name: '李四', phone: '139****6666', type: '消耗', amount: 500, source: '兑换消耗', action: '兑换洋湖水街停车券', commercialId: 'org-kaide', orderNo: 'PO20260808003', remark: '兑换停车券', operator: '系统' },
  { id: 17, time: '2026-08-08 08:00:00', cardNo: 'M002', name: '李四', phone: '139****6666', type: '获取', amount: 5, source: '签到获取', action: '每日签到自动发放5积分', orderNo: 'QD20260808', remark: '每日签到', operator: '系统' },
  { id: 18, time: '2026-08-07 15:30:00', cardNo: 'M002', name: '李四', phone: '139****6666', type: '获取', amount: 200, source: '活动获取', action: '参与天心阁古玩城会员日活动', commercialId: 'org-bixiang', orderNo: 'HD20260807002', remark: '会员日活动', operator: '系统' },
  { id: 19, time: '2026-08-07 11:45:00', cardNo: 'M002', name: '李四', phone: '139****6666', type: '消耗', amount: 150, source: '积分调整', action: '运营扣回：违规积分清零', orderNo: 'TZ20260807001', remark: '违规积分扣回', operator: '运营-李娜' },
  { id: 20, time: '2026-08-06 20:10:25', cardNo: 'M002', name: '李四', phone: '139****6666', type: '获取', amount: 89, source: '消费获取', action: '天心阁古玩城-吉野家零售消费积分', commercialId: 'org-bixiang', storeId: 'org-bixiang-a-f1-01', orderNo: 'SO20260806005', remark: '零售消费', operator: '系统' },

  // M003 王五
  { id: 21, time: '2026-08-10 14:30:25', cardNo: 'M003', name: '王五', phone: '137****2222', type: '获取', amount: 1000, source: '积分调整', action: '运营补偿：社区活动奖励', commercialId: 'org-bixiang', orderNo: 'TZ20260810003', remark: '活动奖励', operator: '运营-李娜' },
  { id: 22, time: '2026-08-10 10:00:00', cardNo: 'M003', name: '王五', phone: '137****2222', type: '获取', amount: 500, source: '活动获取', action: '参与天心阁古玩城会员活动系统发放', commercialId: 'org-bixiang', orderNo: 'DC20260810001', remark: '社区活动', operator: '系统' },
  { id: 23, time: '2026-08-09 18:30:40', cardNo: 'M003', name: '王五', phone: '137****2222', type: '消耗', amount: 2000, source: '兑换消耗', action: '兑换蓝牙音箱', commercialId: 'org-kaide', orderNo: 'PO20260809005', remark: '兑换蓝牙音箱', operator: '系统' },
  { id: 24, time: '2026-08-09 12:15:00', cardNo: 'M003', name: '王五', phone: '137****2222', type: '获取', amount: 320, source: '消费获取', action: '洋湖水街-海底捞火锅消费积分', commercialId: 'org-kaide', storeId: 'org-kaide-a-f2-01', orderNo: 'SO20260809006', remark: '家电消费', operator: '系统' },
  { id: 25, time: '2026-08-08 16:40:00', cardNo: 'M003', name: '王五', phone: '137****2222', type: '消耗', amount: 300, source: '积分调整', action: '运营扣回：到期过期积分清零', orderNo: 'TZ20260808002', remark: '过期积分扣回', operator: '运营-张伟' },
  { id: 26, time: '2026-08-08 09:00:00', cardNo: 'M003', name: '王五', phone: '137****2222', type: '获取', amount: 5, source: '签到获取', action: '每日签到自动发放5积分', orderNo: 'QD20260808', remark: '每日签到', operator: '系统' },
  { id: 27, time: '2026-08-07 17:20:35', cardNo: 'M003', name: '王五', phone: '137****2222', type: '获取', amount: 1580, source: '消费获取', action: '洋湖水街-屈臣氏大额消费积分', commercialId: 'org-kaide', storeId: 'org-kaide-b-f1-01', orderNo: 'SO20260807007', remark: '大额消费', operator: '系统' },
  { id: 28, time: '2026-08-07 11:00:00', cardNo: 'M003', name: '王五', phone: '137****2222', type: '获取', amount: 1000, source: '活动获取', action: '参与钻石会员专属活动', commercialId: 'org-kaide', orderNo: 'HD20260807003', remark: '钻石会员活动', operator: '系统' },

  // M004 赵六
  { id: 29, time: '2026-08-10 09:30:15', cardNo: 'M004', name: '赵六', phone: '136****3333', type: '获取', amount: 86, source: '消费获取', action: '天心阁古玩城-CoCo茶饮消费积分', commercialId: 'org-bixiang', storeId: 'org-bixiang-a-f1-02', orderNo: 'SO20260810008', remark: '超市消费', operator: '系统' },
  { id: 30, time: '2026-08-09 16:45:18', cardNo: 'M004', name: '赵六', phone: '136****3333', type: '消耗', amount: 500, source: '积分调整', action: '运营扣回：员工误操作冲正', orderNo: 'TZ20260809001', remark: '误操作扣回', operator: '运营-陈静' },
  { id: 31, time: '2026-08-09 12:00:00', cardNo: 'M004', name: '赵六', phone: '136****3333', type: '获取', amount: 5, source: '签到获取', action: '每日签到自动发放5积分', orderNo: 'QD20260809', remark: '每日签到', operator: '系统' },
  { id: 32, time: '2026-08-08 15:20:30', cardNo: 'M004', name: '赵六', phone: '136****3333', type: '获取', amount: 200, source: '活动获取', action: '参与洋湖水街满额积分活动', commercialId: 'org-kaide', orderNo: 'HD20260808001', remark: '满额活动', operator: '系统' },
  { id: 33, time: '2026-08-07 20:00:00', cardNo: 'M004', name: '赵六', phone: '136****3333', type: '获取', amount: 2000, source: '积分调整', action: '运营补偿：满额赠送积分奖励', orderNo: 'TZ20260807002', remark: '满额赠送', operator: '运营-刘强' },
  { id: 34, time: '2026-08-07 10:30:45', cardNo: 'M004', name: '赵六', phone: '136****3333', type: '获取', amount: 268, source: '消费获取', action: '洋湖水街-瑞幸咖啡消费积分', commercialId: 'org-kaide', storeId: 'org-kaide-a-f1-01', orderNo: 'SO20260807009', remark: '生活用品消费', operator: '系统' },
  { id: 35, time: '2026-08-06 14:25:00', cardNo: 'M004', name: '赵六', phone: '136****3333', type: '消耗', amount: 1000, source: '兑换消耗', action: '兑换保温杯', commercialId: 'org-kaide', orderNo: 'PO20260806004', remark: '兑换保温杯', operator: '系统' },

  // M005 孙七
  { id: 36, time: '2026-08-10 08:00:00', cardNo: 'M005', name: '孙七', phone: '135****5555', type: '获取', amount: 5, source: '签到获取', action: '每日签到自动发放5积分', orderNo: 'QD20260810', remark: '每日签到', operator: '系统' },
  { id: 37, time: '2026-08-09 16:45:12', cardNo: 'M005', name: '孙七', phone: '135****5555', type: '消耗', amount: 200, source: '积分调整', action: '运营扣回：异常交易冲正', orderNo: 'TZ20260809002', remark: '异常扣回', operator: '运营-王芳' },
]

async function fetchData(params: any): Promise<{ list: IntegralItem[]; total: number }> {
  // 先尝试API
  try {
    const query: Record<string, string> = {
      page: String(params.page || 1),
      pageSize: String(params.pageSize || 20),
    }
    const effectiveCommercialId = params.commercialId || (route.query.commercialId as string) || ''
    if (params.cardNo) query.cardNo = params.cardNo
    if (params.phone) query.phone = params.phone
    if (params.type) query.type = params.type
    if (params.source) query.source = params.source
    if (effectiveCommercialId) query.commercialId = effectiveCommercialId
    const qs = new URLSearchParams(query).toString()
    const data = await api.get<{ list: any[]; total: number }>(`/v1/points/logs?${qs}`)
    if (data?.list?.length) {
      return {
        list: data.list.map((item: any) => ({
          id: item.id,
          time: item.time || item.createdAt || '',
          cardNo: item.cardNo || '',
          name: item.name || item.member || '',
          phone: item.phone || '',
          type: item.type || '',
          amount: Number(item.amount ?? item.points ?? 0),
          source: item.source || '',
          orderNo: item.orderNo || item.order_sn || '',
          remark: item.remark || '',
          operator: item.operator || '系统',
        })),
        total: data.total || 0,
      }
    }
  } catch {
    // API失败时使用mock数据
  }

  // Mock数据逻辑
  const effectiveCommercialId = params.commercialId || (route.query.commercialId as string) || ''
  let filtered = [...MOCK_DATA]
  if (params.cardNo) filtered = filtered.filter(i => i.cardNo.includes(params.cardNo))
  if (params.phone) filtered = filtered.filter(i => i.phone.includes(params.phone))
  if (params.type) filtered = filtered.filter(i => i.type === params.type)
  if (params.source) filtered = filtered.filter(i => i.source === params.source)
  if (effectiveCommercialId) filtered = filtered.filter(i => i.commercialId === effectiveCommercialId)
  if (params.dateRange?.length === 2) {
    const [start, end] = params.dateRange
    filtered = filtered.filter(i => {
      const date = i.time.split(' ')[0]
      return date >= start && date <= end
    })
  }

  const total = filtered.length
  const page = params.page || 1
  const pageSize = params.pageSize || 20
  const list = filtered.slice((page - 1) * pageSize, page * pageSize)

  return { list, total }
}

const detailVisible = ref(false)
const currentRow = ref<IntegralItem>()

const remarkVisible = ref(false)
const remarkForm = reactive({
  name: '',
  time: '',
  remark: '',
})

function handleView(row: IntegralItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleRemark(row: IntegralItem) {
  remarkForm.name = row.name
  remarkForm.time = row.time
  remarkForm.remark = row.remark
  currentRow.value = row
  remarkVisible.value = true
}

async function handleRemarkSave() {
  if (currentRow.value) {
    try {
      await api.put(`/v1/points/logs/${currentRow.value.id}`, { remark: remarkForm.remark })
      ElMessage.success('备注保存成功')
      listRef.value?.loadData()
    } catch (err) {
      ElMessage.error(err instanceof Error ? err.message : '保存失败')
    }
  }
  remarkVisible.value = false
}

function handleExport() {
  ElMessage.success('正在导出积分明细数据')
}
</script>
