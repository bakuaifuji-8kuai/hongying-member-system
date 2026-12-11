<template>
  <div class="page-container">
    <div class="table-container">
      <div class="notice-card">
        <h4 class="notice-title">温馨提示</h4>
        <ul class="notice-list">
          <li>1、干预信息将推送至AI大模型，用于商户小票信息提取训练。</li>
          <li>2、请按小票信息准确填写，与小票内容保持一致。</li>
          <li>3、若一个商户存在多个小票样式，可维护多项内容，例如A商户有两个小票样式，A小票参与积分赠送的消费金额名称为实收，B小票消费金额字段名称为可开票金额，则需要在实收金额录入实收、可开票金额两个字段。</li>
          <li>4、干预信息配置非必须，但为提升小票识别准确率，建议进行配置。</li>
        </ul>
      </div>

      <div class="filter-bar">
        <el-form :inline="true" class="filter-form">
          <el-form-item label="门店">
            <el-select v-model="filterStore" placeholder="全部" style="width: 150px">
              <el-option label="全部" value="" />
              <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
              <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
              <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
            </el-select>
          </el-form-item>
          <el-form-item label="店铺">
            <el-select v-model="filterShop" placeholder="全部" style="width: 150px">
              <el-option label="全部" value="" />
              <el-option label="超市" value="超市" />
              <el-option label="餐饮" value="餐饮" />
              <el-option label="服装" value="服装" />
              <el-option label="珠宝" value="珠宝" />
            </el-select>
          </el-form-item>
          <el-form-item label="员工姓名/手机号">
            <el-input v-model="filterEmployee" placeholder="员工姓名/手机号" style="width: 180px" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">筛选</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <div class="action-bar">
        <el-button type="primary" @click="handleAdd">新增</el-button>
        <el-button type="success" @click="handleExport">导出</el-button>
      </div>

      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" />
        <el-table-column prop="store" label="门店" min-width="180" />
        <el-table-column prop="shop" label="店铺" min-width="120" />
        <el-table-column prop="creator" label="创建人" min-width="120" />
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="160" align="center">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="[10, 20, 50]"
        :page-size="pageSize"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        style="margin-top: 16px; justify-content: flex-end"
      />
    </div>

    <el-dialog v-model="formVisible" :title="isEdit ? '编辑干预' : '新增干预'" width="600px">
      <el-form :model="form" label-width="120px">
        <el-form-item label="* 门店" required>
          <el-select v-model="form.store" placeholder="请选择门店" style="width: 100%">
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
          </el-select>
        </el-form-item>
        <el-form-item label="* 店铺" required>
          <el-select v-model="form.shop" placeholder="请选择店铺" style="width: 100%">
            <el-option label="超市" value="超市" />
            <el-option label="餐饮" value="餐饮" />
            <el-option label="服装" value="服装" />
            <el-option label="珠宝" value="珠宝" />
            <el-option label="数码" value="数码" />
          </el-select>
        </el-form-item>
        <el-form-item label="小票单号">
          <el-input v-model="form.receiptNo" placeholder="请输入小票单号字段名称" style="width: 100%" />
          <div class="form-tip">填写小票上单号字段的名称，便于AI准确识别</div>
        </el-form-item>
        <el-form-item label="实收金额">
          <el-input v-model="form.amount" placeholder="请输入实收金额字段名称，多个用逗号分隔" style="width: 100%" />
          <div class="form-tip">若一个商户存在多个小票样式，可维护多项内容，例如：实收,可开票金额</div>
        </el-form-item>
        <el-form-item label="消费时间">
          <el-input v-model="form.consumeTime" placeholder="请输入消费时间字段名称" style="width: 100%" />
          <div class="form-tip">填写小票上消费时间字段的名称，便于AI准确识别</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="干预详情" width="600px">
      <el-descriptions :column="1" border>
        <el-descriptions-item label="门店">{{ currentRow?.store }}</el-descriptions-item>
        <el-descriptions-item label="店铺">{{ currentRow?.shop }}</el-descriptions-item>
        <el-descriptions-item label="小票单号">{{ currentRow?.receiptNo || '-' }}</el-descriptions-item>
        <el-descriptions-item label="实收金额">{{ currentRow?.amount || '-' }}</el-descriptions-item>
        <el-descriptions-item label="消费时间">{{ currentRow?.consumeTime || '-' }}</el-descriptions-item>
        <el-descriptions-item label="创建人">{{ currentRow?.creator }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentRow?.createTime }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const filterStore = ref('')
const filterShop = ref('')
const filterEmployee = ref('')

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(6)

interface InterveneItem {
  store: string
  shop: string
  receiptNo: string
  amount: string
  consumeTime: string
  creator: string
  createTime: string
}

const tableData = ref<InterveneItem[]>([
  { store: '洋湖水街-瑞幸咖啡', shop: '超市', receiptNo: '小票单号', amount: '实收', consumeTime: '消费时间', creator: '张三', createTime: '2026-07-24 10:30:15' },
  { store: '洋湖水街-瑞幸咖啡', shop: '餐饮', receiptNo: '订单号', amount: '实收,可开票金额', consumeTime: '交易时间', creator: '李四', createTime: '2026-07-24 09:25:30' },
  { store: '洋湖水街-麦当劳', shop: '服装', receiptNo: '小票单号', amount: '实收', consumeTime: '消费时间', creator: '王五', createTime: '2026-07-23 16:40:00' },
  { store: '洋湖水街-罗森', shop: '珠宝', receiptNo: '单号', amount: '应收', consumeTime: '时间', creator: '赵六', createTime: '2026-07-22 14:30:22' },
  { store: '洋湖水街-瑞幸咖啡', shop: '数码', receiptNo: '小票单号', amount: '实收', consumeTime: '消费时间', creator: '张三', createTime: '2026-07-21 11:20:00' },
  { store: '洋湖水街-麦当劳', shop: '超市', receiptNo: '小票单号', amount: '实收', consumeTime: '消费时间', creator: '李四', createTime: '2026-07-20 15:45:30' },
])

const filteredData = computed(() => {
  return tableData.value.filter(item => {
    if (filterStore.value && item.store !== filterStore.value) return false
    if (filterShop.value && item.shop !== filterShop.value) return false
    if (filterEmployee.value && !item.creator.includes(filterEmployee.value)) return false
    return true
  })
})

const formVisible = ref(false)
const detailVisible = ref(false)
const isEdit = ref(false)
const currentRow = ref<InterveneItem>()

const form = reactive({
  store: '',
  shop: '',
  receiptNo: '',
  amount: '',
  consumeTime: '',
})

function handleSearch() {
  currentPage.value = 1
}

function handleReset() {
  filterStore.value = ''
  filterShop.value = ''
  filterEmployee.value = ''
  currentPage.value = 1
}

function handleAdd() {
  isEdit.value = false
  form.store = ''
  form.shop = ''
  form.receiptNo = ''
  form.amount = ''
  form.consumeTime = ''
  formVisible.value = true
}

function handleEdit(row: InterveneItem) {
  isEdit.value = true
  currentRow.value = row
  form.store = row.store
  form.shop = row.shop
  form.receiptNo = row.receiptNo
  form.amount = row.amount
  form.consumeTime = row.consumeTime
  formVisible.value = true
}

function handleView(row: InterveneItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleDelete(row: InterveneItem) {
  ElMessageBox.confirm(`确认删除干预记录【${row.store}-${row.shop}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.store !== row.store || item.shop !== row.shop)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleExport() {
  ElMessage.success('正在导出干预记录')
}

function handleSubmit() {
  if (!form.store || !form.shop) {
    ElMessage.warning('请填写必填项')
    return
  }
  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.store === currentRow.value?.store && item.shop === currentRow.value?.shop)
    if (index !== -1) {
      tableData.value[index] = { ...tableData.value[index], ...form }
    }
    ElMessage.success('修改成功')
  } else {
    tableData.value.unshift({
      store: form.store,
      shop: form.shop,
      receiptNo: form.receiptNo,
      amount: form.amount,
      consumeTime: form.consumeTime,
      creator: '当前用户',
      createTime: new Date().toLocaleString('zh-CN'),
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}

function handleSizeChange(val: number) {
  pageSize.value = val
}

function handleCurrentChange(val: number) {
  currentPage.value = val
}
</script>

<style scoped lang="scss">
.notice-card {
  background: #fffbe6;
  border: 1px solid #ffe58f;
  border-radius: 4px;
  padding: 16px;
  margin-bottom: 16px;
}

.notice-title {
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 600;
  color: #d48806;
}

.notice-list {
  margin: 0;
  padding-left: 20px;
  font-size: 13px;
  color: #666;
  line-height: 1.8;
}

.filter-bar {
  margin-bottom: 16px;
}

.filter-form {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
}

.action-bar {
  margin-bottom: 16px;
  display: flex;
  gap: 8px;
}

.form-tip {
  font-size: 12px;
  color: #909399;
  line-height: 1.5;
  margin-top: 4px;
}
</style>