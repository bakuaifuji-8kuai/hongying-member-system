<template>
  <div class="page-container">
    <div class="breadcrumb-bar">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/marketing/cashier-shop' }">收银店铺</el-breadcrumb-item>
        <el-breadcrumb-item>新建店铺</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <el-card class="form-card">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="140px" label-position="right">
        <div class="form-section">
          <div class="section-title">基本信息</div>
          <el-form-item label="* 店铺编号" prop="shopNo">
            <el-input v-model="form.shopNo" placeholder="请输入店铺编号" maxlength="20" show-word-limit style="width: 300px" />
          </el-form-item>
          <el-form-item label="* 店铺名称" prop="name">
            <el-input v-model="form.name" placeholder="请输入店铺名称" maxlength="50" show-word-limit style="width: 400px" />
          </el-form-item>
          <el-form-item label="* 所属门店" prop="store">
            <el-select v-model="form.store" placeholder="请选择所属门店" style="width: 300px">
              <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
              <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
              <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
              <el-option label="天心阁古玩城-永和大王" value="天心阁古玩城-永和大王" />
              <el-option label="洋湖水街(福田店)" value="洋湖水街(福田店)" />
              <el-option label="天心阁古玩城-CoCo都可茶饮" value="天心阁古玩城-CoCo都可茶饮" />
            </el-select>
          </el-form-item>
          <el-form-item label="店铺地址">
            <el-input v-model="form.address" type="textarea" placeholder="请输入店铺地址" :rows="2" maxlength="200" show-word-limit style="width: 400px" />
          </el-form-item>
          <el-form-item label="联系电话">
            <el-input v-model="form.phone" placeholder="请输入联系电话" maxlength="20" show-word-limit style="width: 300px" />
          </el-form-item>
          <el-form-item label="* 状态" prop="status">
            <el-radio-group v-model="form.status">
              <el-radio value="营业中">营业中</el-radio>
              <el-radio value="已停业">已停业</el-radio>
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
  shopNo: '',
  name: '',
  store: '',
  address: '',
  phone: '',
  status: '营业中',
  remark: '',
})

const rules: FormRules = {
  shopNo: [{ required: true, message: '请输入店铺编号', trigger: 'blur' }],
  name: [{ required: true, message: '请输入店铺名称', trigger: 'blur' }],
  store: [{ required: true, message: '请选择所属门店', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

function handleCancel() {
  router.push('/marketing/cashier-shop')
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (!valid) {
      ElMessage.warning('请完善必填项')
      return
    }
    ElMessage.success('新建店铺成功')
    router.push('/marketing/cashier-shop')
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
