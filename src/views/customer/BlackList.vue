<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :data="tableData"
    show-index
    show-action
    :action-width="200"
  >
    <template #reason="{ row }">
      <el-tag :type="reasonTagType(row.reason)">{{ row.reason }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="row.status === '拉黑中' ? 'danger' : 'info'">{{ row.status }}</el-tag>
    </template>
    <template #source="{ row }">
      <el-tag :type="sourceTagType(row.source)" size="small">{{ row.source }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button type="success" link size="small" @click="handleRemove(row)">移出黑名单</el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="黑名单详情" width="600px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="会员卡号">{{ currentRow?.cardNo }}</el-descriptions-item>
      <el-descriptions-item label="会员姓名">{{ currentRow?.name }}</el-descriptions-item>
      <el-descriptions-item label="手机号">{{ currentRow?.phone }}</el-descriptions-item>
      <el-descriptions-item label="性别">{{ currentRow?.gender }}</el-descriptions-item>
      <el-descriptions-item label="拉黑时间">{{ currentRow?.blackTime }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="currentRow?.status === '拉黑中' ? 'danger' : 'info'">{{ currentRow?.status }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="来源">
        <el-tag :type="currentRow ? sourceTagType(currentRow.source) : undefined">{{ currentRow?.source }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="拉黑原因">
        <el-tag :type="currentRow ? reasonTagType(currentRow.reason) : undefined">{{ currentRow?.reason }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="操作人">{{ currentRow?.operator }}</el-descriptions-item>
      <el-descriptions-item label="原会员等级">{{ currentRow?.level }}</el-descriptions-item>
      <el-descriptions-item label="累计消费">{{ currentRow?.totalConsume }}</el-descriptions-item>
      <el-descriptions-item label="备注" :span="2">{{ currentRow?.remark }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑黑名单' : '添加黑名单'" width="560px">
    <el-form :model="form" label-width="100px">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="* 手机号" required>
            <el-input v-model="form.phone" placeholder="请输入手机号" maxlength="11" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="会员卡号">
            <el-input v-model="form.cardNo" placeholder="请输入会员卡号" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="会员姓名">
            <el-input v-model="form.name" placeholder="请输入会员姓名" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="性别">
            <el-radio-group v-model="form.gender">
              <el-radio value="男">男</el-radio>
              <el-radio value="女">女</el-radio>
              <el-radio value="未知">未知</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="* 拉黑原因" required>
            <el-select v-model="form.reason" style="width: 100%">
              <el-option label="恶意刷单" value="恶意刷单" />
              <el-option label="违规套现" value="违规套现" />
              <el-option label="频繁退换货" value="频繁退换货" />
              <el-option label="虚假交易" value="虚假交易" />
              <el-option label="辱骂工作人员" value="辱骂工作人员" />
              <el-option label="其他" value="其他" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="来源">
            <el-select v-model="form.source" style="width: 100%">
              <el-option label="系统判定" value="系统判定" />
              <el-option label="人工添加" value="人工添加" />
              <el-option label="风控导入" value="风控导入" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item label="操作人">
        <el-input v-model="form.operator" placeholder="请输入操作人" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="form.remark" type="textarea" placeholder="请输入备注信息" :rows="3" maxlength="200" show-word-limit />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="importVisible" title="导入黑名单" width="500px">
    <div class="import-info">
      <p>请下载导入模板，填写数据后上传</p>
      <el-button type="success" @click="downloadTemplate">下载导入模板</el-button>
    </div>
    <div class="upload-area">
      <el-upload
        class="upload-demo"
        action="#"
        :auto-upload="false"
        :on-change="handleFileChange"
        :show-file-list="false"
        accept=".xlsx,.xls,.csv"
      >
        <el-button type="primary">选择文件</el-button>
      </el-upload>
      <div v-if="importFile" class="file-info">
        <el-icon><component :is="'Document'" /></el-icon>
        <span>{{ importFile.name }}</span>
        <el-button type="text" @click="importFile = null">移除</el-button>
      </div>
    </div>
    <el-form :model="importForm" label-width="120px">
      <el-form-item label="导入模式">
        <el-radio-group v-model="importForm.mode">
          <el-radio value="add">追加导入</el-radio>
          <el-radio value="replace">覆盖导入</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="忽略重复数据">
        <el-switch v-model="importForm.skipDuplicate" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="importVisible = false">取消</el-button>
      <el-button type="primary" @click="handleImportSubmit">确定导入</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'cardNo', label: '会员卡号', type: 'input' as const },
  { prop: 'name', label: '姓名', type: 'input' as const },
  { prop: 'phone', label: '手机号', type: 'input' as const },
  { prop: 'reason', label: '拉黑原因', type: 'select' as const, options: [
    { label: '全部', value: '' },
    { label: '恶意刷单', value: '恶意刷单' },
    { label: '违规套现', value: '违规套现' },
    { label: '频繁退换货', value: '频繁退换货' },
    { label: '虚假交易', value: '虚假交易' },
    { label: '辱骂工作人员', value: '辱骂工作人员' },
    { label: '其他', value: '其他' },
  ] },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '全部', value: '' },
    { label: '拉黑中', value: '拉黑中' },
    { label: '已解除', value: '已解除' },
  ] },
  { prop: 'blackDate', label: '拉黑日期', type: 'date' as const },
]

const columns = [
  { prop: 'cardNo', label: '会员卡号', width: 120 },
  { prop: 'name', label: '姓名', width: 100 },
  { prop: 'phone', label: '手机号', width: 130 },
  { prop: 'level', label: '会员等级', width: 110, align: 'center' as const },
  { prop: 'reason', label: '拉黑原因', width: 120, align: 'center' as const, slot: 'reason' },
  { prop: 'blackTime', label: '拉黑时间', width: 170 },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
]

const actions = [
  { label: '添加黑名单', type: 'primary' as const, onClick: handleAdd },
  { label: '导入黑名单', type: 'success' as const, onClick: handleImport },
  { label: '导出', type: 'warning' as const, onClick: () => ElMessage.success('正在导出黑名单数据') },
]

interface BlackItem {
  cardNo: string
  name: string
  phone: string
  gender: string
  level: string
  totalConsume: string
  blackTime: string
  reason: string
  remark: string
  source: string
  operator: string
  status: string
}

const tableData = ref<BlackItem[]>([
  { cardNo: 'TH00031', name: '周涛', phone: '13900131001', gender: '男', level: '金卡会员', totalConsume: '¥12,580', blackTime: '2026-07-23 10:25:30', reason: '恶意刷单', remark: '30天内累计虚假下单28次', source: '系统判定', operator: '系统', status: '拉黑中' },
  { cardNo: 'TH00032', name: '吴军', phone: '13900131002', gender: '男', level: '银卡会员', totalConsume: '¥5,320', blackTime: '2026-07-22 15:18:45', reason: '违规套现', remark: '利用积分活动套现', source: '人工添加', operator: '张伟', status: '拉黑中' },
  { cardNo: 'TH00033', name: '郑华', phone: '13900131003', gender: '女', level: '钻石会员', totalConsume: '¥58,960', blackTime: '2026-07-21 11:30:22', reason: '频繁退换货', remark: '半年内退换货42次，异常', source: '系统判定', operator: '系统', status: '拉黑中' },
  { cardNo: 'TH00034', name: '王磊', phone: '13900131004', gender: '男', level: '普通会员', totalConsume: '¥890', blackTime: '2026-07-20 14:25:18', reason: '虚假交易', remark: '凑单后退货保留赠品', source: '风控导入', operator: '李娜', status: '已解除' },
  { cardNo: 'TH00035', name: '冯丽', phone: '13900131005', gender: '女', level: '金卡会员', totalConsume: '¥18,650', blackTime: '2026-07-19 16:45:18', reason: '辱骂工作人员', remark: '恶意辱骂客服人员', source: '人工添加', operator: '王芳', status: '拉黑中' },
  { cardNo: 'TH00036', name: '陈刚', phone: '13900131006', gender: '男', level: '银卡会员', totalConsume: '¥3,280', blackTime: '2026-07-18 09:30:12', reason: '恶意刷单', remark: '利用新人活动刷积分', source: '系统判定', operator: '系统', status: '拉黑中' },
  { cardNo: 'TH00037', name: '黄勇', phone: '13900131007', gender: '男', level: '金卡会员', totalConsume: '¥22,100', blackTime: '2026-07-17 13:20:33', reason: '违规套现', remark: '利用优惠券套现', source: '风控导入', operator: '刘强', status: '已解除' },
  { cardNo: 'TH00038', name: '李梅', phone: '13900131008', gender: '女', level: '普通会员', totalConsume: '¥1,560', blackTime: '2026-07-16 15:45:08', reason: '频繁退换货', remark: '退货比例超80%', source: '系统判定', operator: '系统', status: '拉黑中' },
])

const detailVisible = ref(false)
const currentRow = ref<BlackItem>()

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  phone: '',
  cardNo: '',
  name: '',
  gender: '未知',
  reason: '',
  source: '人工添加',
  operator: '当前用户',
  remark: '',
})

const importVisible = ref(false)
const importFile = ref<File | null>(null)
const importForm = reactive({
  mode: 'add',
  skipDuplicate: true,
})

function reasonTagType(reason: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  const map: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = {
    '恶意刷单': 'danger',
    '违规套现': 'warning',
    '频繁退换货': 'warning',
    '虚假交易': 'danger',
    '辱骂工作人员': 'danger',
    '其他': 'info',
  }
  return map[reason] || 'info'
}

function sourceTagType(source: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  const map: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = {
    '系统判定': 'danger',
    '人工添加': 'warning',
    '风控导入': 'primary',
  }
  return map[source] || 'info'
}

function handleView(row: BlackItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleAdd() {
  isEdit.value = false
  form.phone = ''
  form.cardNo = ''
  form.name = ''
  form.gender = '未知'
  form.reason = ''
  form.source = '人工添加'
  form.operator = '当前用户'
  form.remark = ''
  formVisible.value = true
}

function handleEdit(row: BlackItem) {
  isEdit.value = true
  currentRow.value = row
  form.phone = row.phone
  form.cardNo = row.cardNo
  form.name = row.name
  form.gender = row.gender
  form.reason = row.reason
  form.source = row.source
  form.operator = row.operator
  form.remark = row.remark
  formVisible.value = true
}

function handleSubmit() {
  if (!form.phone.trim()) { ElMessage.warning('请输入手机号'); return }
  if (!/^1\d{10}$/.test(form.phone)) { ElMessage.warning('手机号格式不正确'); return }
  if (!form.reason) { ElMessage.warning('请选择拉黑原因'); return }

  if (isEdit.value && currentRow.value) {
    const index = tableData.value.findIndex(item => item.cardNo === currentRow.value?.cardNo)
    if (index > -1) {
      tableData.value[index] = { ...tableData.value[index], ...form }
    }
    ElMessage.success('编辑成功')
  } else {
    const exists = tableData.value.some(item => item.phone === form.phone)
    if (exists) { ElMessage.warning('该手机号已在黑名单中'); return }
    tableData.value.unshift({
      cardNo: form.cardNo || 'TH' + (10000 + tableData.value.length + 1),
      name: form.name || '未知',
      phone: form.phone,
      gender: form.gender,
      level: '普通会员',
      totalConsume: '¥0',
      blackTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      reason: form.reason,
      remark: form.remark,
      source: form.source,
      operator: form.operator,
      status: '拉黑中',
    })
    ElMessage.success('添加成功')
  }
  formVisible.value = false
}

function handleRemove(row: BlackItem) {
  ElMessageBox.confirm(`确认将【${row.name}】移出黑名单吗?`, '提示', { type: 'warning' })
    .then(() => {
      const item = tableData.value.find(item => item.cardNo === row.cardNo)
      if (item) item.status = '已解除'
      ElMessage.success('已移出黑名单')
    })
    .catch(() => {})
}

function handleDelete(row: BlackItem) {
  ElMessageBox.confirm(`确认删除黑名单记录【${row.name}】吗?此操作不可恢复`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.cardNo !== row.cardNo)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleImport() {
  importFile.value = null
  importForm.mode = 'add'
  importForm.skipDuplicate = true
  importVisible.value = true
}

function downloadTemplate() {
  ElMessage.success('模板下载成功')
}

function handleFileChange(file: any) {
  importFile.value = file.raw
}

function handleImportSubmit() {
  if (!importFile.value) { ElMessage.warning('请选择导入文件'); return }
  ElMessage.success(`成功导入黑名单数据，共${Math.floor(Math.random() * 10) + 1}条记录`)
  importVisible.value = false
}
</script>

<style scoped>
.import-info {
  padding: 20px;
  text-align: center;
  background: #f5f7fa;
  border-radius: 4px;
}
.upload-area {
  margin-top: 20px;
}
.file-info {
  margin-top: 10px;
  padding: 10px;
  background: #f5f7fa;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>
