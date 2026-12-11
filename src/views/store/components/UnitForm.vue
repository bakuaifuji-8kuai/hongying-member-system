<template>
  <el-dialog
    v-model="visible"
    :title="isEdit ? '编辑铺位' : '新增铺位'"
    width="480px"
    :close-on-click-modal="false"
    @close="handleClose"
  >
    <el-form ref="formRef" :model="form" :rules="formRules" label-width="100px">
      <el-form-item label="所属商户" prop="merchantCode">
        <el-select
          v-model="form.merchantCode"
          placeholder="请选择所属商户"
          style="width: 100%"
          filterable
        >
          <el-option
            v-for="m in merchantList"
            :key="m.merchantCode"
            :label="`${m.merchantName}（${m.merchantCode}）`"
            :value="m.merchantCode"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="铺位编号" prop="code">
        <el-input v-model="form.code" placeholder="请输入铺位编号" maxlength="30" show-word-limit />
      </el-form-item>
      <el-form-item label="使用面积" prop="area">
        <el-input-number
          v-model="form.area"
          :min="0"
          :max="99999"
          :precision="2"
          :step="0.1"
          controls-position="right"
          placeholder="请输入使用面积"
        />
        <span class="unit-suffix">㎡</span>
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
import { ref, reactive, watch, computed } from 'vue'
import { FormInstance, FormRules } from 'element-plus'
import { MERCHANT_LIST } from '../data/merchantData'

interface UnitData {
  id?: string
  merchantCode: string
  code: string
  area: number
  sort: number
  status: string
  remark: string
}

const props = withDefaults(defineProps<{
  modelValue?: boolean
  data?: Partial<UnitData> | null
}>(), {
  modelValue: false,
  data: null,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', data: UnitData): void
}>()

const visible = ref(props.modelValue)
const isEdit = ref(false)
const formRef = ref<FormInstance>()

const merchantList = computed(() => MERCHANT_LIST)

const form = reactive<UnitData>({
  id: '',
  merchantCode: '',
  code: '',
  area: 0,
  sort: 0,
  status: '启用',
  remark: '',
})

const formRules: FormRules = {
  merchantCode: [
    { required: true, message: '请选择所属商户', trigger: 'change' },
  ],
  code: [
    { required: true, message: '请输入铺位编号', trigger: 'blur' },
    { max: 30, message: '铺位编号不能超过30个字符', trigger: 'blur' },
  ],
  area: [
    { required: true, message: '请输入使用面积', trigger: 'blur' },
    {
      validator: (_rule, value, callback) => {
        if (value <= 0) {
          callback(new Error('使用面积必须大于0'))
        } else {
          callback()
        }
      },
      trigger: 'blur',
    },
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
      merchantCode: val.merchantCode || '',
      code: val.code || '',
      area: val.area ?? 0,
      sort: val.sort ?? 0,
      status: val.status || '启用',
      remark: val.remark || '',
    })
  } else {
    isEdit.value = false
    resetForm()
  }
}, { immediate: true })

function resetForm() {
  Object.assign(form, {
    id: '',
    merchantCode: '',
    code: '',
    area: 0,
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

<style scoped lang="scss">
.unit-suffix {
  margin-left: 8px;
  color: #909399;
  font-size: 14px;
}
</style>
