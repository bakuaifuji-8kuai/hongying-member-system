<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-index
    show-action
    :action-width="240"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="'Plus'" /></el-icon>新增卡面
      </el-button>
    </template>
    <template #preview="{ row }">
      <el-image :src="row.preview" style="width: 80px; height: 50px; border-radius: 4px" fit="cover" />
    </template>
    <template #status="{ row }">
      <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button :type="row.status === '启用' ? 'danger' : 'success'" link size="small" @click="handleToggleStatus(row)">
        {{ row.status === '启用' ? '停用' : '启用' }}
      </el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="dialogVisible" title="新增卡面" width="560px">
    <el-form ref="formRef" :model="form" :rules="formRules" label-width="100px">
      <el-form-item label="卡面名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入卡面名称" />
      </el-form-item>
      <el-form-item label="卡面类型" prop="type">
        <el-select v-model="form.type" placeholder="请选择卡面类型" style="width: 100%">
          <el-option label="实体卡" value="实体卡" />
          <el-option label="电子卡" value="电子卡" />
        </el-select>
      </el-form-item>
      <el-form-item label="卡面图片" prop="image">
        <el-upload
          action="#"
          :auto-upload="false"
          :on-change="handleImageChange"
          :show-file-list="false"
          accept="image/*"
        >
          <el-button type="primary">选择图片</el-button>
          <span v-if="form.image" style="margin-left: 12px; color: #67c23a">{{ form.image }}</span>
        </el-upload>
      </el-form-item>
      <el-form-item label="面额" prop="denomination">
        <el-input-number v-model="form.denomination" :min="0" :precision="2" controls-position="right" style="width: 100%" />
      </el-form-item>
      <el-form-item label="适用场景" prop="scene">
        <el-select v-model="form.scene" placeholder="请选择适用场景" clearable style="width: 100%">
          <el-option label="通用卡面" value="通用卡面" />
          <el-option label="节日卡面" value="节日卡面" />
          <el-option label="活动卡面" value="活动卡面" />
          <el-option label="会员专属" value="会员专属" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-switch v-model="form.status" active-value="启用" inactive-value="停用" active-text="启用" inactive-text="禁用" />
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="detailVisible" title="卡面详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="卡面预览" :span="2">
        <el-image :src="currentItem.preview" style="width: 160px; height: 100px; border-radius: 4px" fit="cover" />
      </el-descriptions-item>
      <el-descriptions-item label="卡面名称">{{ currentItem.name }}</el-descriptions-item>
      <el-descriptions-item label="卡面类型">{{ currentItem.type }}</el-descriptions-item>
      <el-descriptions-item label="适用卡种">{{ currentItem.applicableCardTypes }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ currentItem.status }}</el-descriptions-item>
      <el-descriptions-item label="创建时间" :span="2">{{ currentItem.createTime }}</el-descriptions-item>
    </el-descriptions>
  </el-dialog>

  <el-dialog v-model="editVisible" title="编辑卡面" width="560px">
    <el-form ref="editFormRef" :model="editForm" :rules="formRules" label-width="100px">
      <el-form-item label="卡面名称" prop="name">
        <el-input v-model="editForm.name" placeholder="请输入卡面名称" />
      </el-form-item>
      <el-form-item label="卡面类型" prop="type">
        <el-select v-model="editForm.type" placeholder="请选择卡面类型" style="width: 100%">
          <el-option label="实体卡" value="实体卡" />
          <el-option label="电子卡" value="电子卡" />
        </el-select>
      </el-form-item>
      <el-form-item label="卡面图片" prop="image">
        <el-upload
          action="#"
          :auto-upload="false"
          :on-change="handleEditImageChange"
          :show-file-list="false"
          accept="image/*"
        >
          <el-button type="primary">选择图片</el-button>
          <span v-if="editForm.image" style="margin-left: 12px; color: #67c23a">{{ editForm.image }}</span>
        </el-upload>
      </el-form-item>
      <el-form-item label="面额" prop="denomination">
        <el-input-number v-model="editForm.denomination" :min="0" :precision="2" controls-position="right" style="width: 100%" />
      </el-form-item>
      <el-form-item label="适用场景" prop="scene">
        <el-select v-model="editForm.scene" placeholder="请选择适用场景" clearable style="width: 100%">
          <el-option label="通用卡面" value="通用卡面" />
          <el-option label="节日卡面" value="节日卡面" />
          <el-option label="活动卡面" value="活动卡面" />
          <el-option label="会员专属" value="会员专属" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-switch v-model="editForm.status" active-value="启用" inactive-value="停用" active-text="启用" inactive-text="禁用" />
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="editForm.remark" type="textarea" :rows="3" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="editVisible = false">取消</el-button>
      <el-button type="primary" @click="handleEditSubmit">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'cardFaceName', label: '卡面名称', type: 'input' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '启用', value: '启用' },
    { label: '停用', value: '停用' },
  ] },
]

const columns = [
  { prop: 'preview', label: '卡面预览', width: 120, align: 'center' as const, slot: 'preview' },
  { prop: 'name', label: '卡面名称', width: 150 },
  { prop: 'type', label: '卡面类型', width: 120, align: 'center' as const },
  { prop: 'applicableCardTypes', label: '适用卡种', minWidth: 180 },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

interface CardFaceItem {
  preview: string
  name: string
  type: string
  applicableCardTypes: string
  status: string
  createTime: string
}

const tableData = ref<CardFaceItem[]>([
  { preview: 'https://placehold.co/160x100/409eff/fff?text=经典蓝', name: '经典蓝卡面', type: '通用卡面', applicableCardTypes: '电子卡、实体卡', status: '启用', createTime: '2026-07-23 10:25:30' },
  { preview: 'https://placehold.co/160x100/67c23a/fff?text=春日绿', name: '春日绿卡面', type: '节日卡面', applicableCardTypes: '电子卡', status: '启用', createTime: '2026-07-22 15:18:45' },
  { preview: 'https://placehold.co/160x100/e6a23c/fff?text=金秋黄', name: '金秋黄卡面', type: '节日卡面', applicableCardTypes: '电子卡、实体卡', status: '停用', createTime: '2026-07-21 11:30:22' },
  { preview: 'https://placehold.co/160x100/f56c6c/fff?text=新年红', name: '新年红卡面', type: '活动卡面', applicableCardTypes: '电子卡', status: '启用', createTime: '2026-07-20 14:25:18' },
  { preview: 'https://placehold.co/160x100/909399/fff?text=商务灰', name: '商务灰卡面', type: '通用卡面', applicableCardTypes: '实体卡', status: '启用', createTime: '2026-07-19 16:45:18' },
  { preview: 'https://placehold.co/160x100/9254de/fff?text=尊享紫', name: '尊享紫卡面', type: '会员专属', applicableCardTypes: '钻石会员卡', status: '启用', createTime: '2026-07-18 09:30:12' },
])

interface CardFaceForm {
  name: string
  type: string
  image: string
  denomination: number
  scene: string
  status: string
  remark: string
}

const dialogVisible = ref(false)
const formRef = ref<FormInstance>()
const form = reactive<CardFaceForm>({
  name: '',
  type: '',
  image: '',
  denomination: 0,
  scene: '',
  status: '启用',
  remark: '',
})

const formRules: FormRules = {
  name: [{ required: true, message: '请输入卡面名称', trigger: 'blur' }],
}

function handleImageChange(file: any) {
  if (file && file.name) {
    form.image = file.name
  }
}

function resetForm() {
  form.name = ''
  form.type = ''
  form.image = ''
  form.denomination = 0
  form.scene = ''
  form.status = '启用'
  form.remark = ''
}

function handleAdd() {
  resetForm()
  dialogVisible.value = true
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      ElMessage.success('新增卡面成功')
      dialogVisible.value = false
    }
  })
}

const detailVisible = ref(false)
const editVisible = ref(false)
const currentItem = ref<CardFaceItem | null>(null)
const editFormRef = ref<FormInstance>()
const editForm = reactive<CardFaceForm>({
  name: '',
  type: '',
  image: '',
  denomination: 0,
  scene: '',
  status: '启用',
  remark: '',
})

function handleEditImageChange(file: any) {
  if (file && file.name) {
    editForm.image = file.name
  }
}

function handleView(row: CardFaceItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: CardFaceItem) {
  currentItem.value = row
  editForm.name = row.name
  editForm.type = ''
  editForm.image = ''
  editForm.denomination = 0
  editForm.scene = row.type
  editForm.status = row.status
  editForm.remark = ''
  editVisible.value = true
}

function handleEditSubmit() {
  editFormRef.value?.validate((valid) => {
    if (valid) {
      if (currentItem.value) {
        currentItem.value.name = editForm.name
        currentItem.value.status = editForm.status
      }
      ElMessage.success('编辑卡面成功')
      editVisible.value = false
    }
  })
}

function handleToggleStatus(row: CardFaceItem) {
  row.status = row.status === '启用' ? '停用' : '启用'
  ElMessage.success(`卡面【${row.name}】已${row.status}`)
}

function handleDelete(row: CardFaceItem) {
  ElMessageBox.confirm(`确认删除卡面【${row.name}】吗？删除后不可恢复。`, '删除确认', { type: 'warning' })
    .then(() => {
      const idx = tableData.value.findIndex((item: any) => item === row)
      if (idx > -1) {
        tableData.value.splice(idx, 1)
      }
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}
</script>