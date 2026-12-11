<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="创建时间">
          <el-date-picker v-model="filterForm.createDateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 240px" />
        </el-form-item>
        <el-form-item label="发送时间">
          <el-date-picker v-model="filterForm.sendDateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 240px" />
        </el-form-item>
        <el-form-item label="批次号">
          <el-input v-model="filterForm.batchNo" placeholder="请输入批次号" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="消息标题">
          <el-input v-model="filterForm.title" placeholder="请输入消息标题" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="发送手机号">
          <el-input v-model="filterForm.phone" placeholder="请输入手机号" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="短信类型">
          <el-select v-model="filterForm.smsType" placeholder="请选择类型" clearable style="width: 160px">
            <el-option label="验证码" value="验证码" />
            <el-option label="通知" value="通知" />
            <el-option label="营销" value="营销" />
            <el-option label="会员" value="会员" />
            <el-option label="会员短信" value="会员短信" />
            <el-option label="短信群发" value="短信群发" />
          </el-select>
        </el-form-item>
        <el-form-item label="发送状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
            <el-option label="待发送" value="待发送" />
            <el-option label="发送中" value="发送中" />
            <el-option label="发送失败" value="发送失败" />
            <el-option label="发送成功" value="发送成功" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-container">
      <div class="action-bar">
        <el-button type="success" @click="handleExport">
          <el-icon><component :is="'Download'" /></el-icon>导出
        </el-button>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="batchNo" label="批次号" width="160" />
        <el-table-column prop="phone" label="发送手机号" width="140" />
        <el-table-column prop="smsType" label="短信类型" width="120" align="center">
          <template #default="{ row }"><el-tag size="small" type="info">{{ row.smsType }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="title" label="消息标题" width="160" />
        <el-table-column prop="content" label="短信内容" min-width="280" show-overflow-tooltip />
        <el-table-column prop="costCount" label="占用条数" width="100" align="center" />
        <el-table-column prop="status" label="发送状态" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
            <el-tooltip v-if="row.status === '发送失败'" :content="row.failReason || '发送失败'" placement="top">
              <el-icon style="margin-left: 4px; color: #f56c6c; cursor: pointer;"><component :is="'WarningFilled'" /></el-icon>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column prop="sendTime" label="发送时间" width="170" />
      </el-table>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          background
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'

const filterForm = reactive({
  createDateRange: [] as string[],
  sendDateRange: [] as string[],
  batchNo: '',
  title: '',
  phone: '',
  smsType: '',
  status: ''
})

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(10)

interface SmsRecordItem {
  batchNo: string
  phone: string
  smsType: string
  title: string
  content: string
  costCount: number
  status: string
  createTime: string
  sendTime: string
  failReason?: string
}

const tableData = ref<SmsRecordItem[]>([
  { batchNo: 'BX20260724001', phone: '13900139001', smsType: '会员', title: '会员注册成功通知', content: '【泓盈】尊敬的林小姐，您已成功注册泓盈会员，会员卡号TH00001，欢迎光临！', costCount: 1, status: '发送成功', createTime: '2026-07-24 10:25:00', sendTime: '2026-07-24 10:25:30' },
  { batchNo: 'BX20260724002', phone: '13900139002', smsType: '验证码', title: '验证码短信', content: '【泓盈】您的验证码为826451，5分钟内有效，请勿泄露给他人。', costCount: 1, status: '发送成功', createTime: '2026-07-24 10:20:00', sendTime: '2026-07-24 10:20:15' },
  { batchNo: 'BX20260723003', phone: '13900139003', smsType: '营销', title: '会员日提醒', content: '【泓盈】尊敬的陈先生，本月会员日为7月25日，可享双倍积分及专属折扣，敬请光临！', costCount: 1, status: '发送成功', createTime: '2026-07-23 18:45:00', sendTime: '2026-07-23 18:45:22' },
  { batchNo: 'BX20260723004', phone: '13900139004', smsType: '通知', title: '积分到期提醒', content: '【泓盈】尊敬的黄女士，您的500积分将于2026-12-31过期，请尽快兑换。', costCount: 1, status: '发送失败', createTime: '2026-07-23 14:30:00', sendTime: '2026-07-23 14:30:18', failReason: '手机号已停机' },
  { batchNo: 'BX20260722005', phone: '13900139005', smsType: '通知', title: '优惠券到账通知', content: '【泓盈】您获得一张50元优惠券，有效期至2026-08-15，请尽快使用。', costCount: 1, status: '发送成功', createTime: '2026-07-22 16:20:00', sendTime: '2026-07-22 16:20:08' },
  { batchNo: 'BX20260722006', phone: '13900139006', smsType: '营销', title: '生日祝福短信', content: '【泓盈】尊敬的王先生，祝您生日快乐！泓盈为您准备精美礼品，请到店领取。', costCount: 1, status: '发送成功', createTime: '2026-07-22 09:15:00', sendTime: '2026-07-22 09:15:45' },
  { batchNo: 'BX20260721007', phone: '13900139007', smsType: '验证码', title: '验证码短信', content: '【泓盈】您的验证码为392847，5分钟内有效，请勿泄露给他人。', costCount: 1, status: '发送中', createTime: '2026-07-21 20:30:00', sendTime: '2026-07-21 20:30:55' },
  { batchNo: 'BX20260721008', phone: '13900139008', smsType: '通知', title: '订单支付通知', content: '【泓盈】尊敬的赵女士，您的订单TH20260721001已支付成功，金额328元。', costCount: 1, status: '发送成功', createTime: '2026-07-21 15:40:00', sendTime: '2026-07-21 15:40:30' },
  { batchNo: 'BX20260720009', phone: '13900139009', smsType: '会员短信', title: '预约活动退款通知', content: '【泓盈】您预约的核酸检测服务已退款，金额30元将在3个工作日内原路退回。', costCount: 1, status: '发送失败', createTime: '2026-07-20 11:25:00', sendTime: '2026-07-20 11:25:18', failReason: '号码空号' },
  { batchNo: 'BX20260720010', phone: '13900139010', smsType: '通知', title: '发货通知', content: '【泓盈】尊敬的周先生，您的积分商城兑换商品已发货，请留意查收。物流公司：顺丰速运，物流单号：SF1234567890。', costCount: 2, status: '发送成功', createTime: '2026-07-20 09:30:00', sendTime: '2026-07-20 09:30:42' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.batchNo) list = list.filter(i => i.batchNo.includes(filterForm.batchNo))
  if (filterForm.title) list = list.filter(i => i.title.includes(filterForm.title))
  if (filterForm.phone) list = list.filter(i => i.phone.includes(filterForm.phone))
  if (filterForm.smsType) list = list.filter(i => i.smsType === filterForm.smsType)
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

function statusType(status: string) {
  if (status === '发送成功') return 'success'
  if (status === '发送失败') return 'danger'
  if (status === '发送中') return 'warning'
  return 'info'
}

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() {
  filterForm.createDateRange = []
  filterForm.sendDateRange = []
  filterForm.batchNo = ''
  filterForm.title = ''
  filterForm.phone = ''
  filterForm.smsType = ''
  filterForm.status = ''
}
function handleExport() { ElMessage.success('正在导出已发送短信记录') }
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 4px;
}
.action-bar {
  padding: 12px 0;
  display: flex;
  gap: 10px;
}
.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>
