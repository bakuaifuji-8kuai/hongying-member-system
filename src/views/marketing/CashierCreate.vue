<template>
  <div class="page-container">
    <div class="breadcrumb-bar">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/marketing/cashier' }">收银员管理</el-breadcrumb-item>
        <el-breadcrumb-item>添加收银员</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <el-card class="form-card">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="140px" label-position="right">
        <div class="form-section">
          <div class="section-title">基本信息</div>
          <el-form-item label="* 姓名" prop="name">
            <el-input v-model="form.name" placeholder="请输入姓名" maxlength="20" show-word-limit style="width: 300px" />
          </el-form-item>
          <el-form-item label="* 工号" prop="jobNo">
            <el-input v-model="form.jobNo" placeholder="请输入工号" maxlength="20" show-word-limit style="width: 300px" />
          </el-form-item>
          <el-form-item label="* 手机号" prop="phone">
            <el-input v-model="form.phone" placeholder="请输入手机号" maxlength="11" show-word-limit style="width: 300px" />
          </el-form-item>
          <el-form-item label="身份证号">
            <el-input v-model="form.idCard" placeholder="请输入身份证号" maxlength="18" show-word-limit style="width: 300px" />
          </el-form-item>
        </div>

        <el-divider />

        <div class="form-section">
          <div class="section-title">工作信息</div>
          <el-form-item label="* 所属店铺" prop="shop">
            <el-select v-model="form.shop" placeholder="请选择所属店铺" style="width: 300px">
              <el-option label="瑞幸咖啡一楼收银台" value="瑞幸咖啡一楼收银台" />
              <el-option label="瑞幸咖啡二楼收银台" value="瑞幸咖啡二楼收银台" />
              <el-option label="麦当劳收银台" value="麦当劳收银台" />
              <el-option label="罗森一楼收银台" value="罗森一楼收银台" />
              <el-option label="罗森二楼收银台" value="罗森二楼收银台" />
              <el-option label="龙城超市收银台" value="龙城超市收银台" />
            </el-select>
          </el-form-item>
          <el-form-item label="* 权限" prop="permission">
            <el-select v-model="form.permission" placeholder="请选择权限" style="width: 300px">
              <el-option label="普通收银" value="普通收银" />
              <el-option label="收银主管" value="收银主管" />
              <el-option label="高级收银" value="高级收银" />
            </el-select>
          </el-form-item>
          <el-form-item label="入职日期">
            <el-date-picker v-model="form.entryDate" type="date" placeholder="请选择入职日期" value-format="YYYY-MM-DD" style="width: 300px" />
          </el-form-item>
          <el-form-item label="* 状态" prop="status">
            <el-radio-group v-model="form.status">
              <el-radio value="在职">在职</el-radio>
              <el-radio value="离职">离职</el-radio>
            </el-radio-group>
          </el-form-item>
        </div>

        <el-divider />

        <div class="form-section">
          <div class="section-title">备注信息</div>
          <el-form-item label="备注">
            <el-input v-model="form.remark" type="textarea" placeholder="请输入备注信息" :rows="3" maxlength="200" show-word-limit />
          </el-form-item>
        </div>
      </el-form>

      <div class="form-footer">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'

const router = useRouter()
const formRef = ref<FormInstance>()

const form = reactive({
  name: '',
  jobNo: '',
  phone: '',
  idCard: '',
  shop: '',
  permission: '普通收银',
  entryDate: '',
  status: '在职',
  remark: '',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  jobNo: [{ required: true, message: '请输入工号', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
  shop: [{ required: true, message: '请选择所属店铺', trigger: 'change' }],
  permission: [{ required: true, message: '请选择权限', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

function handleCancel() {
  router.push('/marketing/cashier')
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (!valid) {
      ElMessage.warning('请完善必填项')
      return
    }
    ElMessage.success('添加收银员成功')
    router.push('/marketing/cashier')
  })
}
</script>

<style scoped lang="scss">
.breadcrumb-bar {
  margin-bottom: 16px;
  padding: 12px 16px;
  background: #fff;
  border-radius: 4px;
}
.form-card {
  :deep(.el-card__body) {
    padding: 24px 32px;
  }
}
.form-section {
  padding: 0 8px;
}
.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 16px;
  padding-left: 8px;
  border-left: 3px solid #1890ff;
}
.form-footer {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #ebeef5;
  text-align: right;
}
</style>
