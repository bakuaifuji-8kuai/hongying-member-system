<template>
  <el-dialog
    v-model="visible"
    :title="isEdit ? '编辑楼栋' : '新增楼栋'"
    width="480px"
    :close-on-click-modal="false"
    @close="handleClose"
  >
    <el-form ref="formRef" :model="form" :rules="formRules" label-width="100px">
      <el-form-item label="楼栋名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入楼栋名称" maxlength="50" show-word-limit />
      </el-form-item>
      <el-form-item label="楼栋编号" prop="code">
        <el-input v-model="form.code" placeholder="请输入楼栋编号" maxlength="30" show-word-limit />
      </el-form-item>
      <el-form-item label="所属区域" prop="areaId">
        <el-select v-model="form.areaId" placeholder="请选择所属区域" style="width: 100%" @change="handleAreaChange">
          <el-option v-for="area in areaList" :key="area.id" :label="area.name" :value="area.id" />
        </el-select>
      </el-form-item>
      <el-form-item label="排序" prop="sort">
        <el-input-number v-model="form.sort" :min="0" :max="9999" controls-position="right" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-radio-group v-model="form.status">
          <el-radio value="启用">启用</el-radio>
          <el-radio value="禁用">禁用</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注信息" maxlength="200" show-word-limit />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" @click="handleSubmit">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import { FormInstance, FormRules } from 'element-plus'
import { areaList } from '@/views/store/data/areaData'

interface BuildingData {
  id?: string
  name: string
  code: string
  areaId: string
  areaName: string
  sort: number
  status: string
  remark: string
}

const props = withDefaults(defineProps<{
  modelValue?: boolean
  data?: Partial<BuildingData> | null
}>(), {
  modelValue: false,
  data: null,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', data: BuildingData): void
}>()

const visible = ref(props.modelValue)
const isEdit = ref(false)
const formRef = ref<FormInstance>()

const form = reactive<BuildingData>({
  id: '',
  name: '',
  code: '',
  areaId: '',
  areaName: '',
  sort: 0,
  status: '启用',
  remark: '',
})

const formRules: FormRules = {
  name: [
    { required: true, message: '请输入楼栋名称', trigger: 'blur' },
    { max: 50, message: '楼栋名称不能超过50个字符', trigger: 'blur' },
  ],
  code: [
    { required: true, message: '请输入楼栋编号', trigger: 'blur' },
    { max: 30, message: '楼栋编号不能超过30个字符', trigger: 'blur' },
  ],
  areaId: [
    { required: true, message: '请选择所属区域', trigger: 'change' },
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'change' },
  ],
}

watch(() => props.modelValue, (val) => {
  visible.value = val
})

watch(visible, (val) => {
  emit('update:modelValue', val)
})

watch(() => props.data, (val) => {
  if (val) {
    isEdit.value = !!(val.id)
    Object.assign(form, {
      id: val.id || '',
      name: val.name || '',
      code: val.code || '',
      areaId: val.areaId || '',
      areaName: val.areaName || '',
      sort: val.sort ?? 0,
      status: val.status || '启用',
      remark: val.remark || '',
    })
  } else {
    isEdit.value = false
    resetForm()
  }
}, { immediate: true })

function handleAreaChange(areaId: string) {
  const area = areaList.find(a => a.id === areaId)
  form.areaName = area?.name || ''
}

function resetForm() {
  Object.assign(form, {
    id: '',
    name: '',
    code: '',
    areaId: '',
    areaName: '',
    sort: 0,
    status: '启用',
    remark: '',
  })
  formRef.value?.resetFields()
}

function handleClose() {
  visible.value = false
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      emit('submit', { ...form })
      visible.value = false
    }
  })
}

defineExpose({
  formRef,
  resetForm,
})
</script>
