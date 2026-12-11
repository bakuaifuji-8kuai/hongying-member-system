<template>
  <div class="page-container">
    <div class="table-container">
      <div class="action-bar">
        <el-button type="primary" @click="handleCreate">新建模板</el-button>
      </div>

      <div class="filter-bar">
        <el-input v-model="searchName" placeholder="搜索模板名称" style="width: 220px" clearable @clear="handleSearch" />
        <el-button type="primary" style="margin-left: 12px" @click="handleSearch">搜索</el-button>
      </div>

      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="templateName" label="模板名称" min-width="180" />
        <el-table-column prop="templateId" label="模板ID" width="220" />
        <el-table-column prop="memberLevel" label="会员卡等级" width="140" align="center" />
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="200" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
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

    <el-dialog v-model="detailVisible" title="支付宝卡模板详情" width="600px">
      <el-descriptions v-if="currentItem" :column="2" border>
        <el-descriptions-item label="模板名称" :span="2">{{ currentItem.templateName }}</el-descriptions-item>
        <el-descriptions-item label="模板ID">{{ currentItem.templateId }}</el-descriptions-item>
        <el-descriptions-item label="会员卡等级">{{ currentItem.memberLevel }}</el-descriptions-item>
        <el-descriptions-item label="创建时间" :span="2">{{ currentItem.createTime }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="formVisible" :title="isEditing ? '编辑卡模板' : '新建卡模板'" width="600px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="140px">
        <el-form-item label="* 模板名称" prop="templateName">
          <el-input v-model="form.templateName" placeholder="请输入模板名称" style="width: 350px" />
        </el-form-item>
        <el-form-item label="* 会员卡等级" prop="memberLevel">
          <el-select v-model="form.memberLevel" placeholder="请选择会员卡等级" style="width: 350px">
            <el-option label="普通会员" value="普通会员" />
            <el-option label="银卡会员" value="银卡会员" />
            <el-option label="金卡会员" value="金卡会员" />
            <el-option label="钻石会员" value="钻石会员" />
            <el-option label="VIP会员" value="VIP会员" />
          </el-select>
        </el-form-item>
        <el-form-item label="模板描述">
          <el-input v-model="form.description" type="textarea" :rows="3" placeholder="请输入模板描述" maxlength="200" show-word-limit />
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

interface AlipayCardTemplateItem {
  templateName: string
  templateId: string
  memberLevel: string
  createTime: string
  description?: string
}

const searchName = ref('')
const currentPage = ref(1)
const pageSize = ref(10)

const tableData = ref<AlipayCardTemplateItem[]>([
  { templateName: '泓盈会员卡', templateId: '2021001123456789', memberLevel: '普通会员', createTime: '2026-07-20 10:25:30' },
  { templateName: '泓盈银卡', templateId: '2021001123456790', memberLevel: '银卡会员', createTime: '2026-07-19 14:30:45' },
  { templateName: '泓盈金卡', templateId: '2021001123456791', memberLevel: '金卡会员', createTime: '2026-07-18 11:20:22' },
  { templateName: '泓盈钻石卡', templateId: '2021001123456792', memberLevel: '钻石会员', createTime: '2026-07-15 09:00:00' },
])

const filteredData = computed(() => {
  if (!searchName.value) return tableData.value
  return tableData.value.filter(i => i.templateName.includes(searchName.value))
})

function handleSearch() {
  currentPage.value = 1
}

function handleSizeChange(val: number) {
  pageSize.value = val
}

function handleCurrentChange(val: number) {
  currentPage.value = val
}

const detailVisible = ref(false)
const currentItem = ref<AlipayCardTemplateItem | null>(null)

const formVisible = ref(false)
const isEditing = ref(false)
const formRef = ref<FormInstance>()
const form = reactive({
  templateName: '',
  memberLevel: '',
  description: '',
})

const rules: FormRules = {
  templateName: [{ required: true, message: '请输入模板名称', trigger: 'blur' }],
  memberLevel: [{ required: true, message: '请选择会员卡等级', trigger: 'change' }],
}

function handleCreate() {
  isEditing.value = false
  form.templateName = ''
  form.memberLevel = ''
  form.description = ''
  formVisible.value = true
}

function handleView(row: AlipayCardTemplateItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: AlipayCardTemplateItem) {
  isEditing.value = true
  form.templateName = row.templateName
  form.memberLevel = row.memberLevel
  form.description = row.description || ''
  currentItem.value = row
  formVisible.value = true
}

function handleDelete(row: AlipayCardTemplateItem) {
  ElMessageBox.confirm(`确认删除卡模板【${row.templateName}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(i => i.templateId !== row.templateId)
      ElMessage.success('删除成功')
    }).catch(() => {})
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (!valid) { ElMessage.warning('请完善必填项'); return }
    if (isEditing.value && currentItem.value) {
      const index = tableData.value.findIndex(i => i.templateId === currentItem.value!.templateId)
      if (index !== -1) {
        tableData.value[index].templateName = form.templateName
        tableData.value[index].memberLevel = form.memberLevel
        tableData.value[index].description = form.description
      }
      ElMessage.success('编辑成功')
    } else {
      tableData.value.unshift({
        templateName: form.templateName,
        templateId: '2021001' + Date.now().toString().slice(-9),
        memberLevel: form.memberLevel,
        description: form.description,
        createTime: new Date().toLocaleString('zh-CN'),
      })
      ElMessage.success('创建成功')
    }
    formVisible.value = false
  })
}
</script>

<style scoped lang="scss">
.action-bar {
  margin-bottom: 16px;
}

.filter-bar {
  margin-bottom: 16px;
  display: flex;
  align-items: center;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
