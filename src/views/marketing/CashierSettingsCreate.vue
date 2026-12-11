<template>
  <div class="page-container">
    <div class="breadcrumb-bar">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/marketing/cashier-settings' }">收银设置</el-breadcrumb-item>
        <el-breadcrumb-item>新建配置</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <el-card class="form-card">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="160px" label-position="right">
        <div class="form-section">
          <div class="section-title">配置基本信息</div>
          <el-form-item label="* 配置名称" prop="name">
            <el-input v-model="form.name" placeholder="请输入配置名称" maxlength="50" show-word-limit style="width: 400px" />
          </el-form-item>
          <el-form-item label="配置编码">
            <el-input v-model="form.code" placeholder="系统自动生成" maxlength="30" show-word-limit style="width: 300px" disabled />
          </el-form-item>
          <el-form-item label="配置描述">
            <el-input v-model="form.description" type="textarea" placeholder="请输入配置描述" :rows="2" maxlength="200" show-word-limit style="width: 400px" />
          </el-form-item>
        </div>

        <el-divider />

        <div class="form-section">
          <div class="section-title">支付方式配置</div>
          <el-form-item label="默认结算方式">
            <el-select v-model="form.defaultPayment" placeholder="请选择默认结算方式" style="width: 200px">
              <el-option label="微信支付" value="wechat" />
              <el-option label="支付宝" value="alipay" />
              <el-option label="银行卡" value="bank" />
              <el-option label="现金" value="cash" />
            </el-select>
          </el-form-item>
          <el-form-item label="支持支付方式">
            <el-checkbox-group v-model="form.supportedPayments">
              <el-checkbox label="微信支付" value="wechat" />
              <el-checkbox label="支付宝" value="alipay" />
              <el-checkbox label="银行卡" value="bank" />
              <el-checkbox label="现金" value="cash" />
              <el-checkbox label="会员卡" value="memberCard" />
            </el-checkbox-group>
          </el-form-item>
          <el-form-item label="是否允许退货">
            <el-switch v-model="form.allowRefund" />
          </el-form-item>
          <el-form-item label="退货期限">
            <el-input-number v-model="form.refundDays" :min="1" :max="90" style="width: 150px" />
            <span class="unit">天</span>
          </el-form-item>
        </div>

        <el-divider />

        <div class="form-section">
          <div class="section-title">打印设置</div>
          <el-form-item label="是否打印小票">
            <el-switch v-model="form.printReceipt" />
          </el-form-item>
          <el-form-item label="自动打印小票">
            <el-switch v-model="form.autoPrint" />
          </el-form-item>
          <el-form-item label="打印份数">
            <el-input-number v-model="form.printCopies" :min="1" :max="10" style="width: 150px" />
            <span class="unit">份</span>
          </el-form-item>
        </div>

        <el-divider />

        <div class="form-section">
          <div class="section-title">适用门店</div>
          <ScopePicker :model-value="scopeModel" @change="onScopeChange" />
        </div>

        <el-divider />

        <div class="form-section">
          <div class="section-title">状态</div>
          <el-form-item label="* 状态" prop="status">
            <el-radio-group v-model="form.status">
              <el-radio value="启用">启用</el-radio>
              <el-radio value="禁用">禁用</el-radio>
            </el-radio-group>
          </el-form-item>
        </div>
      </el-form>

      <div class="form-footer">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存配置</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import ScopePicker from '@/components/business/ScopePicker.vue'

const router = useRouter()
const formRef = ref<FormInstance>()

/** ScopePicker 双向绑定对象 */
const scopeModel = reactive({
  businessType: [] as number[],
  commercialIds: [] as string[],
  shopType: '全部店铺' as '全部店铺' | '指定店铺',
  selectedShops: [] as string[],
})
function onScopeChange(val: typeof scopeModel) {
  scopeModel.businessType = val.businessType
  scopeModel.commercialIds = val.commercialIds
  scopeModel.shopType = val.shopType
  scopeModel.selectedShops = val.selectedShops
  form.commercialIds = val.commercialIds
  form.storeScope = (val.shopType === '全部店铺' ? 'all' : 'selected')
  form.stores = val.selectedShops
}

const form = reactive({
  name: '',
  code: '',
  description: '',
  defaultPayment: 'wechat',
  supportedPayments: ['wechat', 'alipay', 'cash'],
  allowRefund: true,
  refundDays: 7,
  printReceipt: true,
  autoPrint: false,
  printCopies: 1,
  businessType: [] as number[],
  commercialIds: [] as string[],
  storeScope: 'all',
  stores: [] as string[],
  selectedShops: [] as string[],
  status: '启用',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入配置名称', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

function handleCancel() {
  router.push('/marketing/cashier-settings')
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (!valid) {
      ElMessage.warning('请完善必填项')
      return
    }
    ElMessage.success('配置创建成功')
    router.push('/marketing/cashier-settings')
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
.unit {
  margin-left: 8px;
  color: #606266;
}
.form-footer {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #ebeef5;
  text-align: right;
}
</style>
