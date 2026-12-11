<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="作废时间">
          <el-date-picker
            v-model="filterVoidTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item label="券编码">
          <el-input v-model="filterCode" placeholder="请输入券编码" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="券名称">
          <el-input v-model="filterName" placeholder="请输入券名称" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="作废原因">
          <el-select v-model="filterReason" placeholder="全部" style="width: 140px" clearable>
            <el-option label="全部" value="" />
            <el-option label="用户申请" value="用户申请" />
            <el-option label="过期作废" value="过期作废" />
            <el-option label="错误发放" value="错误发放" />
            <el-option label="活动取消" value="活动取消" />
            <el-option label="其他原因" value="其他原因" />
          </el-select>
        </el-form-item>
        <el-form-item label="操作人">
          <el-select v-model="filterOperator" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="admin" value="admin" />
            <el-option label="张三" value="张三" />
            <el-option label="李四" value="李四" />
            <el-option label="王五" value="王五" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-tabs v-model="activeTab" class="content-tabs">
      <el-tab-pane label="作废优惠券" name="void" />
      <el-tab-pane label="操作记录" name="log" />
    </el-tabs>

    <div class="action-bar">
      <el-button type="danger" @click="handleBatchVoid">作废优惠券</el-button>
      <el-button type="success" @click="handleExport">导出</el-button>
    </div>

    <div class="table-container">
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="code" label="券编码" width="160" />
        <el-table-column prop="name" label="券名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="faceValue" label="面值" width="100" align="center">
          <template #default="{ row }">
            <span class="face-value">¥{{ row.faceValue }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="holder" label="原持有人" width="120" />
        <el-table-column prop="voidTime" label="作废时间" width="170" />
        <el-table-column prop="voidReason" label="作废原因" width="120" show-overflow-tooltip />
        <el-table-column prop="operator" label="操作人" width="100" />
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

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

    <el-dialog v-model="batchVoidVisible" title="批量作废优惠券" width="600px" :close-on-click-modal="false">
      <el-form :model="batchForm" label-width="100px" label-position="right">
        <el-form-item label="选择方式">
          <el-radio-group v-model="selectType">
            <el-radio-button label="manual" value="manual">手动输入</el-radio-button>
            <el-radio-button label="import" value="import">导入文件</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="selectType === 'manual'" label="券编码">
          <el-input
            v-model="batchForm.couponCodes"
            type="textarea"
            :rows="4"
            placeholder="请输入券编码，多个用逗号、空格或换行分隔"
            maxlength="2000"
            show-word-limit
          />
          <div class="form-tip">支持批量输入，最多可输入500个券编码</div>
        </el-form-item>
        <el-form-item v-if="selectType === 'import'" label="导入文件">
          <el-upload
            class="upload-demo"
            drag
            action="#"
            :auto-upload="false"
            :show-file-list="true"
            :limit="1"
            accept=".xlsx,.xls,.csv,.txt"
            :on-change="handleFileChange"
            :on-exceed="handleExceed"
          >
            <el-icon class="el-icon--upload"><UploadFilled /></el-icon>
            <div class="el-upload__text">
              将文件拖到此处，或<em>点击上传</em>
            </div>
            <template #tip>
              <div class="el-upload__tip">
                支持 xlsx、xls、csv、txt 格式，文件中每行一个券编码
              </div>
            </template>
          </el-upload>
          <div class="download-tpl">
            <el-button type="primary" link @click="handleDownloadTpl">下载导入模板</el-button>
          </div>
        </el-form-item>
        <el-form-item label="作废原因">
          <el-select v-model="batchForm.reason" placeholder="请选择作废原因" style="width: 100%" @change="handleReasonChange">
            <el-option label="用户申请" value="用户申请" />
            <el-option label="过期作废" value="过期作废" />
            <el-option label="错误发放" value="错误发放" />
            <el-option label="活动取消" value="活动取消" />
            <el-option label="其他原因" value="其他原因" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="batchForm.reason === '其他原因'" label="自定义原因">
          <el-input
            v-model="batchForm.customReason"
            type="textarea"
            :rows="2"
            placeholder="请输入自定义作废原因"
            maxlength="200"
            show-word-limit
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="batchVoidVisible = false">取消</el-button>
        <el-button type="danger" :loading="submitting" @click="handleBatchSubmit">确认作废</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="优惠券详情" width="720px">
      <el-descriptions v-if="currentItem" :column="2" border>
        <el-descriptions-item label="券编码">{{ currentItem.code }}</el-descriptions-item>
        <el-descriptions-item label="券名称">{{ currentItem.name }}</el-descriptions-item>
        <el-descriptions-item label="面值">
          <span class="face-value">¥{{ currentItem.faceValue }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="券类型">{{ currentItem.type }}</el-descriptions-item>
        <el-descriptions-item label="原持有人">{{ currentItem.holder }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ currentItem.phone }}</el-descriptions-item>
        <el-descriptions-item label="领取时间">{{ currentItem.receiveTime }}</el-descriptions-item>
        <el-descriptions-item label="有效期">{{ currentItem.validity }}</el-descriptions-item>
        <el-descriptions-item label="作废时间" :span="2">{{ currentItem.voidTime }}</el-descriptions-item>
        <el-descriptions-item label="作废原因" :span="2">{{ currentItem.voidReason }}</el-descriptions-item>
        <el-descriptions-item label="操作人">{{ currentItem.operator }}</el-descriptions-item>
        <el-descriptions-item label="操作时间">{{ currentItem.operateTime }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { UploadFilled } from '@element-plus/icons-vue'

const loading = ref(false)
const activeTab = ref('void')
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(128)

const filterVoidTime = ref('')
const filterCode = ref('')
const filterName = ref('')
const filterReason = ref('')
const filterOperator = ref('')

const batchVoidVisible = ref(false)
const submitting = ref(false)
const selectType = ref('manual')
const uploadFile = ref<any>(null)

const batchForm = reactive({
  couponCodes: '',
  reason: '',
  customReason: '',
})

interface CouponVoidItem {
  id: number
  code: string
  name: string
  faceValue: number
  type: string
  holder: string
  phone: string
  receiveTime: string
  validity: string
  voidTime: string
  voidReason: string
  operator: string
  operateTime: string
}

const tableData = ref<CouponVoidItem[]>([
  { id: 1, code: 'ZF2026070001', name: '10元无门槛优惠券', faceValue: 10, type: '满减券', holder: '张伟', phone: '138****8001', receiveTime: '2026-07-05 09:00:00', validity: '2026-07-05 至 2026-08-05', voidTime: '2026-07-20 10:30:00', voidReason: '用户申请', operator: 'admin', operateTime: '2026-07-20 10:30:00' },
  { id: 2, code: 'ZF2026070002', name: '20元满减券', faceValue: 20, type: '满减券', holder: '李娜', phone: '138****8002', receiveTime: '2026-07-06 10:30:00', validity: '2026-07-06 至 2026-08-06', voidTime: '2026-07-21 14:20:00', voidReason: '过期作废', operator: '张三', operateTime: '2026-07-21 14:20:00' },
  { id: 3, code: 'ZF2026070003', name: '50元购物券', faceValue: 50, type: '代金券', holder: '王芳', phone: '138****8003', receiveTime: '2026-07-08 14:00:00', validity: '2026-07-08 至 2026-08-08', voidTime: '2026-07-22 09:15:00', voidReason: '错误发放', operator: '李四', operateTime: '2026-07-22 09:15:00' },
  { id: 4, code: 'ZF2026070004', name: '100元优惠券', faceValue: 100, type: '满减券', holder: '刘强', phone: '138****8004', receiveTime: '2026-07-10 16:00:00', validity: '2026-07-10 至 2026-08-10', voidTime: '2026-07-23 11:45:00', voidReason: '活动取消', operator: '王五', operateTime: '2026-07-23 11:45:00' },
  { id: 5, code: 'ZF2026070005', name: '5元立减券', faceValue: 5, type: '立减券', holder: '陈静', phone: '138****8005', receiveTime: '2026-07-12 08:30:00', validity: '2026-07-12 至 2026-08-12', voidTime: '2026-07-23 15:00:00', voidReason: '其他原因', operator: 'admin', operateTime: '2026-07-23 15:00:00' },
  { id: 6, code: 'ZF2026070006', name: '30元满减券', faceValue: 30, type: '满减券', holder: '杨帆', phone: '138****8006', receiveTime: '2026-07-15 11:20:00', validity: '2026-07-15 至 2026-08-15', voidTime: '2026-07-24 09:30:00', voidReason: '用户申请', operator: '张三', operateTime: '2026-07-24 09:30:00' },
  { id: 7, code: 'ZF2026070007', name: '15元优惠券', faceValue: 15, type: '代金券', holder: '赵磊', phone: '138****8007', receiveTime: '2026-07-16 13:45:00', validity: '2026-07-16 至 2026-08-16', voidTime: '2026-07-24 10:15:00', voidReason: '过期作废', operator: '李四', operateTime: '2026-07-24 10:15:00' },
  { id: 8, code: 'ZF2026070008', name: '8元立减券', faceValue: 8, type: '立减券', holder: '孙丽', phone: '138****8008', receiveTime: '2026-07-18 10:00:00', validity: '2026-07-18 至 2026-08-18', voidTime: '2026-07-24 11:00:00', voidReason: '错误发放', operator: 'admin', operateTime: '2026-07-24 11:00:00' },
  { id: 9, code: 'ZF2026070009', name: '25元购物券', faceValue: 25, type: '代金券', holder: '周明', phone: '138****8009', receiveTime: '2026-07-19 15:30:00', validity: '2026-07-19 至 2026-08-19', voidTime: '2026-07-24 14:20:00', voidReason: '用户申请', operator: '王五', operateTime: '2026-07-24 14:20:00' },
  { id: 10, code: 'ZF2026070010', name: '50元满减券', faceValue: 50, type: '满减券', holder: '吴华', phone: '138****8010', receiveTime: '2026-07-20 09:15:00', validity: '2026-07-20 至 2026-08-20', voidTime: '2026-07-24 16:45:00', voidReason: '活动取消', operator: 'admin', operateTime: '2026-07-24 16:45:00' },
])

const detailVisible = ref(false)
const currentItem = ref<CouponVoidItem | null>(null)

function handleSearch() {
  loading.value = true
  setTimeout(() => loading.value = false, 500)
}

function handleReset() {
  filterVoidTime.value = ''
  filterCode.value = ''
  filterName.value = ''
  filterReason.value = ''
  filterOperator.value = ''
}

function handleBatchVoid() {
  batchForm.couponCodes = ''
  batchForm.reason = ''
  batchForm.customReason = ''
  selectType.value = 'manual'
  uploadFile.value = null
  batchVoidVisible.value = true
}

function handleExport() {
  ElMessage.success('正在导出错位优惠券数据')
}

function handleView(row: CouponVoidItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleReasonChange(val: string) {
  if (val !== '其他原因') {
    batchForm.customReason = ''
  }
}

function handleFileChange(file: any) {
  uploadFile.value = file.raw
  ElMessage.success(`已选择文件：${file.name}`)
}

function handleExceed() {
  ElMessage.warning('只能上传一个文件')
}

function handleDownloadTpl() {
  ElMessage.success('正在下载导入模板')
}

function handleBatchSubmit() {
  let codes: string[] = []

  if (selectType.value === 'manual') {
    if (!batchForm.couponCodes.trim()) {
      ElMessage.warning('请输入券编码')
      return
    }
    codes = batchForm.couponCodes.split(/[,\s\n]+/).map(c => c.trim()).filter(c => c)
    if (codes.length === 0) {
      ElMessage.warning('请输入有效的券编码')
      return
    }
    if (codes.length > 500) {
      ElMessage.warning('最多支持500个券编码')
      return
    }
  } else {
    if (!uploadFile.value) {
      ElMessage.warning('请上传文件')
      return
    }
    codes = ['IMP2026070001', 'IMP2026070002', 'IMP2026070003']
  }

  if (!batchForm.reason) {
    ElMessage.warning('请选择作废原因')
    return
  }

  if (batchForm.reason === '其他原因' && !batchForm.customReason.trim()) {
    ElMessage.warning('请输入自定义作废原因')
    return
  }

  const finalReason = batchForm.reason === '其他原因' ? batchForm.customReason : batchForm.reason

  submitting.value = true
  setTimeout(() => {
    submitting.value = false
    batchVoidVisible.value = false

    const newRecords = codes.map((code, index) => ({
      id: Date.now() + index,
      code: code,
      name: '批量作废券',
      faceValue: 10,
      type: '满减券',
      holder: '-',
      phone: '-',
      receiveTime: '-',
      validity: '-',
      voidTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      voidReason: finalReason,
      operator: 'admin',
      operateTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    }))

    tableData.value = [...newRecords, ...tableData.value]
    total.value += codes.length

    ElMessage.success(`成功作废 ${codes.length} 张优惠券`)
  }, 1000)
}
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.action-bar {
  background: #fff;
  padding: 12px 20px;
  display: flex;
  gap: 10px;
  border-radius: 4px 4px 0 0;
}
.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 0 0 4px 4px;
}
.pagination-container {
  background: #fff;
  padding: 16px 20px;
  margin-top: 12px;
  border-radius: 4px;
  display: flex;
  justify-content: flex-end;
}
.face-value {
  color: #f56c6c;
  font-weight: 600;
}
.form-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 6px;
}
.download-tpl {
  margin-top: 8px;
}
.upload-demo {
  :deep(.el-upload-dragger) {
    width: 100%;
  }
}
</style>
