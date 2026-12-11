<template>
  <div class="page-container">
    <div class="table-container">
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd">新建停车场</el-button>
      </div>

      <div class="filter-bar">
        <el-form :inline="true" class="filter-form">
          <el-form-item label="门店">
            <el-select v-model="filterStore" placeholder="请选择门店" style="width: 180px" clearable>
              <el-option label="洋湖水街库迪咖啡" value="洋湖水街库迪咖啡" />
              <el-option label="洋湖水街瑞幸咖啡" value="洋湖水街瑞幸咖啡" />
              <el-option label="洋湖水街海底捞火锅" value="洋湖水街海底捞火锅" />
              <el-option label="洋湖水街吉野家" value="洋湖水街吉野家" />
            </el-select>
          </el-form-item>
          <el-form-item label="停车场编码">
            <el-input v-model="filterCode" placeholder="请输入停车场编码" style="width: 180px" clearable />
          </el-form-item>
          <el-form-item label="停车场名称">
            <el-input v-model="filterName" placeholder="请输入停车场名称" style="width: 180px" clearable />
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="filterStatus" placeholder="全部" style="width: 120px">
              <el-option label="全部" value="" />
              <el-option label="启用" value="启用" />
              <el-option label="停用" value="停用" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">筛选</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="停车场名称" min-width="200" />
        <el-table-column prop="address" label="地址" min-width="220" show-overflow-tooltip />
        <el-table-column prop="channelCount" label="通道数" width="100" align="center" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="340" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button type="success" link size="small" @click="handleChannel(row as any)">通道管理</el-button>
            <el-button v-if="row.status === '启用'" type="danger" link size="small" @click="handleToggleStatus(row as any)">停用</el-button>
            <el-button v-else type="success" link size="small" @click="handleToggleStatus(row as any)">启用</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="filteredData.length"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <el-dialog v-model="detailVisible" title="停车场详情" width="640px">
      <el-descriptions v-if="currentParking" :column="2" border>
        <el-descriptions-item label="停车场名称" :span="2">{{ currentParking.name }}</el-descriptions-item>
        <el-descriptions-item label="地址" :span="2">{{ currentParking.address }}</el-descriptions-item>
        <el-descriptions-item label="联系人">{{ currentParking.contactPerson }}</el-descriptions-item>
        <el-descriptions-item label="联系电话">{{ currentParking.contactPhone }}</el-descriptions-item>
        <el-descriptions-item label="通道数">{{ currentParking.channelCount }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentParking.status === '启用' ? 'success' : 'info'" size="small">{{ currentParking.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ currentParking.remark || '-' }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="channelVisible" title="通道管理" width="720px">
      <div v-if="currentParking" class="channel-info">
        <p style="margin-bottom: 12px">停车场：{{ currentParking.name }}</p>
        <el-table :data="channelData" border stripe size="small">
          <el-table-column type="index" label="序号" width="60" align="center" />
          <el-table-column prop="channelCode" label="通道编码" width="140" />
          <el-table-column prop="channelName" label="通道名称" width="160" />
          <el-table-column prop="type" label="通道类型" width="100" align="center">
            <template #default="{ row }">
              <el-tag size="small">{{ row.type }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="status" label="状态" width="100" align="center">
            <template #default="{ row }">
              <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="140" align="center">
            <template #default="{ row }">
              <el-button type="primary" link size="small">编辑</el-button>
              <el-button type="danger" link size="small">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <template #footer>
        <el-button @click="channelVisible = false">关闭</el-button>
        <el-button type="primary">新增通道</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="formVisible" :title="isEditing ? '编辑停车场' : '新建停车场'" width="600px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="* 停车场名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入停车场名称" style="width: 350px" />
        </el-form-item>
        <el-form-item label="* 地址" prop="address">
          <el-input v-model="form.address" placeholder="请输入地址" style="width: 350px" />
        </el-form-item>
        <el-form-item label="联系人" prop="contactPerson">
          <el-input v-model="form.contactPerson" placeholder="请输入联系人" style="width: 350px" />
        </el-form-item>
        <el-form-item label="联系电话" prop="contactPhone">
          <el-input v-model="form.contactPhone" placeholder="请输入联系电话" style="width: 350px" />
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
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'

const filterName = ref('')
const filterStore = ref('')
const filterCode = ref('')
const filterStatus = ref('')
const currentPage = ref(1)
const pageSize = ref(10)

interface ParkingItem {
  name: string
  address: string
  contactPerson: string
  contactPhone: string
  channelCount: number
  status: string
  remark?: string
}

const tableData = ref<ParkingItem[]>([
  { name: '瑞幸咖啡地下停车场A区', address: '长沙市岳麓区常兴路1号', contactPerson: '张三', contactPhone: '13800138001', channelCount: 4, status: '启用', remark: '瑞幸咖啡A区' },
  { name: '瑞幸咖啡地下停车场B区', address: '长沙市岳麓区常兴路1号', contactPerson: '张三', contactPhone: '13800138001', channelCount: 4, status: '启用', remark: '' },
  { name: '麦当劳地下停车场', address: '长沙市岳麓区购物公园', contactPerson: '李四', contactPhone: '13800138002', channelCount: 6, status: '启用', remark: '' },
  { name: '罗森地下停车场', address: '长沙市岳麓区中心区', contactPerson: '王五', contactPhone: '13800138003', channelCount: 5, status: '启用', remark: '' },
  { name: '罗森屋顶停车场', address: '长沙市岳麓区中心区', contactPerson: '王五', contactPhone: '13800138003', channelCount: 2, status: '停用', remark: '维护中' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterName.value) list = list.filter(i => i.name.includes(filterName.value))
  if (filterStatus.value) list = list.filter(i => i.status === filterStatus.value)
  return list
})

const detailVisible = ref(false)
const channelVisible = ref(false)
const currentParking = ref<ParkingItem | null>(null)

const channelData = ref([
  { channelCode: 'CH001', channelName: '入口1', type: '入口', status: '启用' },
  { channelCode: 'CH002', channelName: '入口2', type: '入口', status: '启用' },
  { channelCode: 'CH003', channelName: '出口1', type: '出口', status: '启用' },
  { channelCode: 'CH004', channelName: '出口2', type: '出口', status: '启用' },
])

const formVisible = ref(false)
const isEditing = ref(false)
const formRef = ref<FormInstance>()
const form = reactive({
  name: '',
  address: '',
  contactPerson: '',
  contactPhone: '',
  remark: '',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入停车场名称', trigger: 'blur' }],
  address: [{ required: true, message: '请输入地址', trigger: 'blur' }],
}

function handleSearch() {
  currentPage.value = 1
  ElMessage.success('筛选成功')
}

function handleReset() {
  filterName.value = ''
  filterStore.value = ''
  filterCode.value = ''
  filterStatus.value = ''
}

function handleAdd() {
  isEditing.value = false
  form.name = ''
  form.address = ''
  form.contactPerson = ''
  form.contactPhone = ''
  form.remark = ''
  formVisible.value = true
}

function handleView(row: ParkingItem) {
  currentParking.value = row
  detailVisible.value = true
}

function handleEdit(row: ParkingItem) {
  isEditing.value = true
  form.name = row.name
  form.address = row.address
  form.contactPerson = row.contactPerson
  form.contactPhone = row.contactPhone
  form.remark = row.remark || ''
  currentParking.value = row
  formVisible.value = true
}

function handleChannel(row: ParkingItem) {
  currentParking.value = row
  channelVisible.value = true
}

function handleToggleStatus(row: ParkingItem) {
  const action = row.status === '启用' ? '停用' : '启用'
  ElMessageBox.confirm(`确认${action}停车场【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      const index = tableData.value.findIndex(i => i.name === row.name)
      if (index !== -1) {
        tableData.value[index].status = action
        ElMessage.success(`${action}成功`)
      }
    })
    .catch(() => {})
}

function handleDelete(row: ParkingItem) {
  ElMessageBox.confirm(`确认删除停车场【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(i => i.name !== row.name)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (!valid) { ElMessage.warning('请完善必填项'); return }
    if (isEditing.value && currentParking.value) {
      const index = tableData.value.findIndex(i => i.name === currentParking.value!.name)
      if (index !== -1) {
        tableData.value[index].name = form.name
        tableData.value[index].address = form.address
        tableData.value[index].contactPerson = form.contactPerson
        tableData.value[index].contactPhone = form.contactPhone
        tableData.value[index].remark = form.remark
      }
      ElMessage.success('编辑成功')
    } else {
      tableData.value.unshift({
        name: form.name,
        address: form.address,
        contactPerson: form.contactPerson,
        contactPhone: form.contactPhone,
        channelCount: 0,
        status: '启用',
        remark: form.remark,
      })
      ElMessage.success('创建成功')
    }
    formVisible.value = false
  })
}

function handleSizeChange(val: number) {
  pageSize.value = val
}

function handleCurrentChange(val: number) {
  currentPage.value = val
}
</script>

<style scoped lang="scss">
.action-bar {
  margin-bottom: 16px;
}

.filter-bar {
  margin-bottom: 16px;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.channel-info {
  padding: 10px 0;
}
</style>
