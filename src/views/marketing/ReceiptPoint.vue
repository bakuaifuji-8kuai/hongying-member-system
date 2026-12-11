<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :tabs="tabs"
    :data="filteredData"
    show-index
    show-action
    :action-width="240"
    @tab-change="onTabChange"
  >
    <template #image="{ row }">
      <el-image :src="row.imageUrl" style="width: 60px; height: 60px; border-radius: 4px" fit="cover" @click="handleViewImage(row as any)" />
    </template>
    <template #giftStatus="{ row }">
      <el-tag :type="row.giftStatus === '成功' ? 'success' : 'danger'" size="small">{{ row.giftStatus }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="getStatusType(row.status)" size="small" effect="dark">{{ row.status }}</el-tag>
    </template>
    <template #aiResult="{ row }">
      <el-tag v-if="row.aiResult" :type="row.aiResult.includes('成功') ? 'success' : 'warning'" size="small">{{ row.aiResult }}</el-tag>
      <span v-else>-</span>
    </template>
    <template #action="{ row }">
      <el-button v-if="row.status === '待审核'" type="primary" link size="small" @click="handleAudit(row as any)">审核</el-button>
      <el-button v-else type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button v-if="row.status !== '待审核'" type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
    </template>
  </BaseListPage>

  <!-- 查看详情对话框 -->
  <el-dialog v-model="detailVisible" title="小票详情" width="700px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="小票单号">{{ currentItem.orderNo || '-' }}</el-descriptions-item>
      <el-descriptions-item label="交易支付号">{{ currentItem.tradeNo || '-' }}</el-descriptions-item>
      <el-descriptions-item label="支付方式">{{ currentItem.payType || '-' }}</el-descriptions-item>
      <el-descriptions-item label="会员手机号">{{ currentItem.memberPhone }}</el-descriptions-item>
      <el-descriptions-item label="会员卡号">{{ currentItem.memberCardNo }}</el-descriptions-item>
      <el-descriptions-item label="门店">{{ currentItem.store }}</el-descriptions-item>
      <el-descriptions-item label="消费店铺">{{ currentItem.shop }}</el-descriptions-item>
      <el-descriptions-item label="小票店铺名称">{{ currentItem.shopReceiptName || '-' }}</el-descriptions-item>
      <el-descriptions-item label="消费时间">{{ currentItem.consumeTime }}</el-descriptions-item>
      <el-descriptions-item label="消费金额">{{ currentItem.amount }}元</el-descriptions-item>
      <el-descriptions-item label="赠送积分">{{ currentItem.pointsAmount }}积分</el-descriptions-item>
      <el-descriptions-item label="积分倍数">{{ currentItem.pointMultiple }}倍</el-descriptions-item>
      <el-descriptions-item label="积分赠送状态">
        <el-tag :type="currentItem.giftStatus === '成功' ? 'success' : 'danger'" size="small">{{ currentItem.giftStatus }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="AI识别结果">
        <el-tag v-if="currentItem.aiResult" :type="currentItem.aiResult.includes('成功') ? 'success' : 'warning'" size="small">{{ currentItem.aiResult }}</el-tag>
        <span v-else>-</span>
      </el-descriptions-item>
      <el-descriptions-item label="审核状态">
        <el-tag :type="getStatusType(currentItem.status)" size="small" effect="dark">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="审核时间">{{ currentItem.auditTime || '-' }}</el-descriptions-item>
      <el-descriptions-item label="驳回原因" :span="2">{{ currentItem.rejectReason || '-' }}</el-descriptions-item>
      <el-descriptions-item label="小票图片" :span="2">
        <el-image :src="currentItem.imageUrl" style="width: 200px; height: 200px; border-radius: 4px" fit="cover" />
      </el-descriptions-item>
      <el-descriptions-item label="上传时间" :span="2">{{ currentItem.createTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <!-- 图片预览 -->
  <el-dialog v-model="imageVisible" title="小票图片预览" width="500px">
    <el-image v-if="previewImageUrl" :src="previewImageUrl" style="width: 100%" fit="contain" />
    <template #footer>
      <el-button @click="imageVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <!-- 审核对话框 -->
  <el-dialog v-model="auditVisible" title="审核拍小票积分" width="750px">
    <div v-if="auditItem" class="audit-container">
      <div class="audit-image-section">
        <div class="audit-label">小票图片：</div>
        <el-image :src="auditItem.imageUrl" style="width: 240px; height: 240px; border-radius: 4px" fit="cover" @click="handleViewImage(auditItem)" />
      </div>
      <div v-if="auditItem.aiResult" class="ai-result-section">
        <div class="ai-result-title">AI识别结果：{{ auditItem.aiResult }}</div>
        <div class="ai-result-tip">AI已自动提取小票信息并填充到下方输入框，支持手动修改</div>
      </div>
      <el-form :model="auditForm" label-width="120px" class="audit-form">
        <el-form-item label="小票单号">
          <el-input v-model="auditForm.orderNo" placeholder="请输入小票单号（非必填）" style="width: 280px" />
        </el-form-item>
        <el-form-item label="交易支付号">
          <el-input v-model="auditForm.tradeNo" placeholder="请输入交易支付号（非必填）" style="width: 280px" />
        </el-form-item>
        <el-form-item label="支付方式">
          <el-select v-model="auditForm.payType" placeholder="请选择支付方式" style="width: 200px" clearable>
            <el-option label="微信" value="微信" />
            <el-option label="支付宝" value="支付宝" />
            <el-option label="银联" value="银联" />
            <el-option label="数字人民币" value="数字人民币" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-form-item>
        <el-form-item label="* 消费店铺" required>
          <el-select v-model="auditForm.shop" placeholder="请选择消费店铺" style="width: 240px">
            <el-option label="超市" value="超市" />
            <el-option label="餐饮" value="餐饮" />
            <el-option label="服装" value="服装" />
            <el-option label="珠宝" value="珠宝" />
            <el-option label="数码" value="数码" />
          </el-select>
        </el-form-item>
        <el-form-item label="* 消费时间" required>
          <el-date-picker v-model="auditForm.consumeTime" type="datetime" placeholder="请选择消费时间" value-format="YYYY-MM-DD HH:mm:ss" style="width: 240px" />
        </el-form-item>
        <el-form-item label="* 消费金额" required>
          <el-input-number v-model="auditForm.amount" :min="0" :precision="2" :max="999999" style="width: 200px" />
          <span class="unit">元</span>
        </el-form-item>
        <el-form-item label="赠送积分">
          <el-input-number v-model="auditForm.pointsAmount" :min="0" :max="99999" style="width: 200px" disabled />
          <span class="unit">积分（系统根据积分规则自动计算）</span>
        </el-form-item>
        <el-form-item label="积分倍数">
          <el-input-number v-model="auditForm.pointMultiple" :min="1" :max="99" :precision="1" style="width: 200px" disabled />
          <span class="unit">倍（系统自动匹配最优活动）</span>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <el-button @click="auditVisible = false">取消</el-button>
      <el-button type="danger" @click="handleReject">审核不通过</el-button>
      <el-button type="success" @click="handleApprove">审核通过</el-button>
    </template>
  </el-dialog>

  <!-- 驳回原因对话框 -->
  <el-dialog v-model="rejectVisible" title="审核不通过" width="500px">
    <div class="reject-tip">请选择不通过原因：</div>
    <el-checkbox-group v-model="rejectReasons" class="reject-checkbox-group">
      <el-checkbox v-for="r in rejectReasonList" :key="r" :label="r" :value="r" class="reject-checkbox">{{ r }}</el-checkbox>
    </el-checkbox-group>
    <template #footer>
      <el-button @click="rejectVisible = false">取消</el-button>
      <el-button type="danger" @click="confirmReject">确认驳回</el-button>
    </template>
  </el-dialog>

  <!-- 新建积分记录对话框 -->
  <el-dialog v-model="formVisible" title="新建积分记录" width="600px">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="* 订单号" prop="orderNo">
        <el-input v-model="form.orderNo" placeholder="请输入订单号" style="width: 350px" />
      </el-form-item>
      <el-form-item label="* 积分金额" prop="pointsAmount">
        <el-input-number v-model="form.pointsAmount" :min="1" :max="99999" style="width: 200px" />
        <span class="unit">积分</span>
      </el-form-item>
      <el-form-item label="小票图片">
        <el-upload
          action="#"
          :show-file-list="false"
          :auto-upload="false"
          @change="handleImageUpload"
        >
          <el-button type="primary" plain>上传小票图片</el-button>
        </el-upload>
        <el-image v-if="form.imageUrl" :src="form.imageUrl" style="width: 100px; height: 100px; margin-top: 12px; border-radius: 4px" fit="cover" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注" maxlength="200" show-word-limit />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const router = useRouter()

interface ReceiptPointItem {
  orderNo: string
  tradeNo: string
  payType: string
  memberPhone: string
  memberCardNo: string
  store: string
  shop: string
  shopReceiptName: string
  imageUrl: string
  consumeTime: string
  amount: number
  pointsAmount: number
  pointMultiple: number
  giftStatus: string
  status: string
  rejectReason: string
  auditTime: string
  createTime: string
  aiResult: string
}

const filters = [
  { prop: 'orderNo', label: '小票单号', type: 'input' as const },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' as const },
  { prop: 'memberCardNo', label: '会员卡号', type: 'input' as const },
  { prop: 'store', label: '门店', type: 'select' as const, options: [
    { label: '洋湖水街-瑞幸咖啡', value: '洋湖水街-瑞幸咖啡' },
    { label: '洋湖水街-麦当劳', value: '洋湖水街-麦当劳' },
    { label: '洋湖水街-罗森', value: '洋湖水街-罗森' },
  ]},
  { prop: 'shop', label: '店铺', type: 'select' as const, options: [
    { label: '超市', value: '超市' },
    { label: '餐饮', value: '餐饮' },
    { label: '服装', value: '服装' },
    { label: '珠宝', value: '珠宝' },
    { label: '数码', value: '数码' },
  ]},
  { prop: 'shopReceiptName', label: '小票店铺名称', type: 'input' as const },
  { prop: 'consumeTime', label: '消费时间', type: 'daterange' as const },
  { prop: 'dateRange', label: '上传时间', type: 'daterange' as const },
  { prop: 'giftStatus', label: '积分赠送状态', type: 'select' as const, options: [
    { label: '成功', value: '成功' },
    { label: '失败', value: '失败' },
  ]},
]

const tabs = [
  { name: 'all', label: '全部' },
  { name: '待审核', label: '待审核' },
  { name: '审核通过', label: '审核通过' },
  { name: '审核不通过', label: '审核不通过' },
  { name: '已取消', label: '已取消' },
]

const columns = [
  { prop: 'orderNo', label: '小票单号', minWidth: 160 },
  { prop: 'memberPhone', label: '会员手机号', width: 130 },
  { prop: 'memberCardNo', label: '会员卡号', width: 130 },
  { prop: 'store', label: '门店', minWidth: 160 },
  { prop: 'shop', label: '店铺', width: 100, align: 'center' as const },
  { prop: 'shopReceiptName', label: '小票店铺名称', minWidth: 140 },
  { prop: 'imageUrl', label: '小票图片', width: 80, align: 'center' as const, slot: 'image' },
  { prop: 'consumeTime', label: '消费时间', width: 170 },
  { prop: 'amount', label: '消费金额', width: 110, align: 'right' as const },
  { prop: 'pointsAmount', label: '赠送积分', width: 100, align: 'center' as const },
  { prop: 'pointMultiple', label: '积分倍数', width: 100, align: 'center' as const },
  { prop: 'giftStatus', label: '积分赠送状态', width: 120, align: 'center' as const, slot: 'giftStatus' },
  { prop: 'aiResult', label: 'AI识别结果', width: 140, align: 'center' as const, slot: 'aiResult' },
  { prop: 'status', label: '审核状态', width: 110, align: 'center' as const, slot: 'status' },
  { prop: 'auditTime', label: '审核时间', width: 170 },
  { prop: 'createTime', label: '上传时间', width: 170 },
]

const actions = [
  { label: '新建积分记录', type: 'primary' as const, onClick: () => handleCreate() },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出数据，单次最多可导出2万条') },
]

const tableData = ref<ReceiptPointItem[]>([
  { orderNo: 'RP20260724001', tradeNo: 'WX240724001', payType: '微信', memberPhone: '138****8888', memberCardNo: 'LW20260001', store: '洋湖水街-瑞幸咖啡', shop: '超市', shopReceiptName: '常兴超市', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=receipt%20shopping%20ticket%20receipt%20paper%20document&image_size=square', consumeTime: '2026-07-24 10:20:00', amount: 156.50, pointsAmount: 78, pointMultiple: 1, giftStatus: '成功', status: '审核通过', rejectReason: '', auditTime: '2026-07-24 10:30:00', createTime: '2026-07-24 10:25:30', aiResult: '识别成功-已自动积分' },
  { orderNo: 'RP20260724002', tradeNo: '', payType: '', memberPhone: '139****6666', memberCardNo: 'LW20260002', store: '洋湖水街-瑞幸咖啡', shop: '餐饮', shopReceiptName: '常兴美食广场', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shopping%20receipt%20paper%20invoice&image_size=square', consumeTime: '2026-07-24 09:25:00', amount: 88.00, pointsAmount: 0, pointMultiple: 1, giftStatus: '失败', status: '待审核', rejectReason: '', auditTime: '', createTime: '2026-07-24 09:30:15', aiResult: '识别成功-未自动积分' },
  { orderNo: 'RP20260723001', tradeNo: 'ZFB230724001', payType: '支付宝', memberPhone: '137****5555', memberCardNo: 'LW20260003', store: '洋湖水街-麦当劳', shop: '服装', shopReceiptName: '购物公园服装', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=retail%20store%20receipt%20paper&image_size=square', consumeTime: '2026-07-23 18:40:00', amount: 599.00, pointsAmount: 299, pointMultiple: 1, giftStatus: '成功', status: '审核通过', rejectReason: '', auditTime: '2026-07-23 19:00:00', createTime: '2026-07-23 18:45:22', aiResult: '识别成功-已自动积分' },
  { orderNo: 'RP20260723002', tradeNo: '', payType: '', memberPhone: '135****3333', memberCardNo: 'LW20260004', store: '洋湖水街-罗森', shop: '珠宝', shopReceiptName: '中心珠宝专柜', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mall%20shopping%20receipt&image_size=square', consumeTime: '2026-07-23 14:25:00', amount: 3200.00, pointsAmount: 0, pointMultiple: 1, giftStatus: '失败', status: '审核不通过', rejectReason: '该小票无效', auditTime: '2026-07-23 15:00:00', createTime: '2026-07-23 14:30:18', aiResult: '识别不成功' },
  { orderNo: 'RP20260722001', tradeNo: 'YL220724001', payType: '银联', memberPhone: '136****2222', memberCardNo: 'LW20260005', store: '洋湖水街-瑞幸咖啡', shop: '数码', shopReceiptName: '常兴数码', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=supermarket%20receipt%20paper&image_size=square', consumeTime: '2026-07-22 16:15:00', amount: 268.00, pointsAmount: 134, pointMultiple: 1, giftStatus: '成功', status: '审核通过', rejectReason: '', auditTime: '2026-07-22 16:30:00', createTime: '2026-07-22 16:20:08', aiResult: '识别成功-已自动积分' },
  { orderNo: 'RP20260721001', tradeNo: '', payType: '', memberPhone: '138****1111', memberCardNo: 'LW20260006', store: '洋湖水街-麦当劳', shop: '超市', shopReceiptName: '购物公园超市', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=department%20store%20receipt&image_size=square', consumeTime: '2026-07-21 09:25:00', amount: 45.50, pointsAmount: 0, pointMultiple: 1, giftStatus: '失败', status: '待审核', rejectReason: '', auditTime: '', createTime: '2026-07-21 09:30:42', aiResult: '识别成功-未自动积分' },
  { orderNo: 'RP20260720001', tradeNo: '', payType: '', memberPhone: '139****7777', memberCardNo: 'LW20260007', store: '洋湖水街-罗森', shop: '服装', shopReceiptName: '中心服装', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=clothing%20store%20receipt&image_size=square', consumeTime: '2026-07-20 13:10:00', amount: 0, pointsAmount: 0, pointMultiple: 1, giftStatus: '失败', status: '已取消', rejectReason: '', auditTime: '', createTime: '2026-07-20 13:15:30', aiResult: '' },
])

const activeTab = ref('all')
const filteredData = computed(() => {
  if (activeTab.value === 'all') return tableData.value
  return tableData.value.filter(i => i.status === activeTab.value)
})

function onTabChange(name: any) { activeTab.value = name }
function getStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '审核通过') return 'success'
  if (status === '待审核') return 'warning'
  if (status === '已取消') return 'info'
  return 'danger'
}

const detailVisible = ref(false)
const imageVisible = ref(false)
const auditVisible = ref(false)
const rejectVisible = ref(false)
const currentItem = ref<ReceiptPointItem | null>(null)
const auditItem = ref<ReceiptPointItem | null>(null)
const previewImageUrl = ref('')

const auditForm = reactive({
  orderNo: '',
  tradeNo: '',
  payType: '',
  shop: '',
  consumeTime: '',
  amount: 0,
  pointsAmount: 0,
  pointMultiple: 1,
})

const rejectReasons = ref<string[]>([])
const rejectReasonList = [
  '该店铺不参与积分',
  '该小票无效',
  '小票信息不完整',
  '该图片无效（非小票照片）',
  '该小票需到服务台补积分',
  '上传小票商户与选择积分商户不符',
  '该小票已积分',
  '该小票已过期（7天内有效）',
  '客服已手动为您补积分',
  '无消费商铺名称，请重新上传小票！',
  '抱歉，重打小票无法积分！',
  '抱歉，该消费门店无法积分！',
  '抱歉，充值卡后期消费不积分！',
  '其他',
]

function handleView(row: any) { currentItem.value = row; detailVisible.value = true }
function handleViewImage(row: any) { previewImageUrl.value = row.imageUrl; imageVisible.value = true }

function handleAudit(row: any) {
  // 跳转到独立全屏审核页，携带小票单号
  router.push({ path: '/marketing/receipt-point-audit', query: { orderNo: row.orderNo } })
}

function handleApprove() {
  if (!auditForm.shop) { ElMessage.warning('请选择消费店铺'); return }
  if (!auditForm.consumeTime) { ElMessage.warning('请选择消费时间'); return }
  if (!auditForm.amount) { ElMessage.warning('请输入消费金额'); return }
  ElMessageBox.confirm(`确认审核通过吗？审核通过后将赠送${auditForm.pointsAmount}积分。`, '提示', { type: 'warning' })
    .then(() => {
      if (auditItem.value) {
        const i = tableData.value.findIndex(x => x.orderNo === auditItem.value?.orderNo)
        if (i !== -1) {
          tableData.value[i].status = '审核通过'
          tableData.value[i].auditTime = new Date().toLocaleString('zh-CN')
          tableData.value[i].giftStatus = '成功'
          tableData.value[i].pointsAmount = auditForm.pointsAmount
          tableData.value[i].orderNo = auditForm.orderNo || tableData.value[i].orderNo
          tableData.value[i].tradeNo = auditForm.tradeNo
          tableData.value[i].payType = auditForm.payType
          tableData.value[i].consumeTime = auditForm.consumeTime
          tableData.value[i].amount = auditForm.amount
          ElMessage.success('审核通过，积分赠送成功')
        }
      }
      auditVisible.value = false
    }).catch(() => {})
}

function handleReject() {
  rejectReasons.value = []
  rejectVisible.value = true
}

function confirmReject() {
  if (rejectReasons.value.length === 0) { ElMessage.warning('请选择不通过原因'); return }
  if (auditItem.value) {
    const i = tableData.value.findIndex(x => x.orderNo === auditItem.value?.orderNo)
    if (i !== -1) {
      tableData.value[i].status = '审核不通过'
      tableData.value[i].auditTime = new Date().toLocaleString('zh-CN')
      tableData.value[i].giftStatus = '失败'
      tableData.value[i].rejectReason = rejectReasons.value.join('；')
      ElMessage.success('已驳回')
    }
  }
  rejectVisible.value = false
  auditVisible.value = false
}

function handleDelete(row: any) {
  ElMessageBox.confirm(`确认删除订单【${row.orderNo}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(i => i.orderNo !== row.orderNo)
      ElMessage.success('删除成功')
    }).catch(() => {})
}

// 新建积分记录
const formVisible = ref(false)
const formRef = ref<FormInstance>()
const form = reactive({
  orderNo: '',
  pointsAmount: 0,
  imageUrl: '',
  remark: '',
})

const rules: FormRules = {
  orderNo: [{ required: true, message: '请输入订单号', trigger: 'blur' }],
  pointsAmount: [{ required: true, message: '请输入积分金额', trigger: 'blur' }],
}

function handleCreate() {
  form.orderNo = ''
  form.pointsAmount = 0
  form.imageUrl = ''
  form.remark = ''
  formVisible.value = true
}

function handleImageUpload(file: any) {
  form.imageUrl = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=receipt%20shopping%20ticket&image_size=square'
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (!valid) { ElMessage.warning('请完善必填项'); return }
    tableData.value.unshift({
      orderNo: form.orderNo || 'RP' + Date.now().toString().slice(-10),
      tradeNo: '',
      payType: '',
      memberPhone: '138****0000',
      memberCardNo: 'LW' + Date.now().toString().slice(-8),
      store: '洋湖水街-瑞幸咖啡',
      shop: '',
      shopReceiptName: '',
      imageUrl: form.imageUrl || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=receipt%20shopping%20ticket&image_size=square',
      consumeTime: '',
      amount: 0,
      pointsAmount: form.pointsAmount,
      pointMultiple: 1,
      giftStatus: '失败',
      status: '待审核',
      rejectReason: '',
      auditTime: '',
      createTime: new Date().toLocaleString('zh-CN'),
      aiResult: '',
    })
    ElMessage.success('创建成功')
    formVisible.value = false
  })
}
</script>

<style scoped lang="scss">
.unit {
  margin-left: 8px;
  color: #909399;
  font-size: 13px;
}

.audit-container {
  .audit-image-section {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 16px;
  }

  .audit-label {
    font-size: 14px;
    color: #606266;
    line-height: 32px;
    white-space: nowrap;
  }

  .ai-result-section {
    background: #ecf5ff;
    border: 1px solid #d9ecff;
    border-radius: 4px;
    padding: 12px;
    margin-bottom: 16px;
  }

  .ai-result-title {
    font-size: 14px;
    color: #409eff;
    font-weight: 600;
    margin-bottom: 4px;
  }

  .ai-result-tip {
    font-size: 12px;
    color: #909399;
  }

  .audit-form {
    border-top: 1px solid #ebeef5;
    padding-top: 16px;
  }
}

.reject-tip {
  font-size: 14px;
  color: #303133;
  margin-bottom: 12px;
}

.reject-checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.reject-checkbox {
  margin-right: 0;
}
</style>
