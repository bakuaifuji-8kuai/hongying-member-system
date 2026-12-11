<template>
  <div class="page-container">
    <div class="breadcrumb-bar">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/marketing/cashier-sales' }">收银销售订单</el-breadcrumb-item>
        <el-breadcrumb-item>新建订单</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <el-card class="form-card">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="140px" label-position="right">
        <div class="form-section">
          <div class="section-title">订单信息</div>
          <el-form-item label="* 订单号" prop="orderNo">
            <el-input v-model="form.orderNo" placeholder="系统自动生成" maxlength="30" show-word-limit style="width: 300px" disabled />
          </el-form-item>
          <el-form-item label="* 收银员" prop="cashier">
            <el-select v-model="form.cashier" placeholder="请选择收银员" style="width: 300px">
              <el-option label="林小红" value="林小红" />
              <el-option label="陈志强" value="陈志强" />
              <el-option label="黄丽萍" value="黄丽萍" />
              <el-option label="王晓明" value="王晓明" />
              <el-option label="赵敏" value="赵敏" />
            </el-select>
          </el-form-item>
          <el-form-item label="* 店铺" prop="shop">
            <el-select v-model="form.shop" placeholder="请选择店铺" style="width: 300px">
              <el-option label="瑞幸咖啡一楼收银台" value="瑞幸咖啡一楼收银台" />
              <el-option label="瑞幸咖啡二楼收银台" value="瑞幸咖啡二楼收银台" />
              <el-option label="麦当劳收银台" value="麦当劳收银台" />
              <el-option label="罗森一楼收银台" value="罗森一楼收银台" />
              <el-option label="龙城超市收银台" value="龙城超市收银台" />
            </el-select>
          </el-form-item>
        </div>

        <el-divider />

        <div class="form-section">
          <div class="section-title">商品信息</div>
          <el-form-item label="* 商品名称" prop="goodsName">
            <el-input v-model="form.goodsName" placeholder="请输入商品名称" maxlength="100" show-word-limit style="width: 400px" />
          </el-form-item>
          <el-form-item label="* 数量" prop="quantity">
            <el-input-number v-model="form.quantity" :min="1" :max="999" style="width: 150px" />
            <span class="unit">件</span>
          </el-form-item>
          <el-form-item label="* 单价" prop="price">
            <el-input-number v-model="form.price" :min="0.01" :max="99999" :precision="2" style="width: 150px" />
            <span class="unit">元</span>
          </el-form-item>
          <el-form-item label="总金额">
            <el-input-number v-model="form.amount" :min="0.01" :max="99999" :precision="2" style="width: 150px" disabled />
            <span class="unit">元</span>
          </el-form-item>
        </div>

        <el-divider />

        <div class="form-section">
          <div class="section-title">支付信息</div>
          <el-form-item label="* 支付方式" prop="payType">
            <el-select v-model="form.payType" placeholder="请选择支付方式" style="width: 300px">
              <el-option label="微信支付" value="微信支付" />
              <el-option label="支付宝" value="支付宝" />
              <el-option label="银行卡" value="银行卡" />
              <el-option label="现金" value="现金" />
              <el-option label="会员卡" value="会员卡" />
            </el-select>
          </el-form-item>
          <el-form-item label="支付时间">
            <el-date-picker v-model="form.payTime" type="datetime" placeholder="请选择支付时间" value-format="YYYY-MM-DD HH:mm:ss" style="width: 300px" />
          </el-form-item>
          <el-form-item label="* 状态" prop="status">
            <el-radio-group v-model="form.status">
              <el-radio value="已支付">已支付</el-radio>
              <el-radio value="待支付">待支付</el-radio>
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
        <el-button type="primary" @click="handleSubmit">提交订单</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'

const router = useRouter()
const formRef = ref<FormInstance>()

const form = reactive({
  orderNo: '',
  cashier: '',
  shop: '',
  goodsName: '',
  quantity: 1,
  price: 0,
  amount: 0,
  payType: '',
  payTime: '',
  status: '已支付',
  remark: '',
})

const rules: FormRules = {
  cashier: [{ required: true, message: '请选择收银员', trigger: 'change' }],
  shop: [{ required: true, message: '请选择店铺', trigger: 'change' }],
  goodsName: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  quantity: [{ required: true, message: '请输入数量', trigger: 'blur' }],
  price: [{ required: true, message: '请输入单价', trigger: 'blur' }],
  payType: [{ required: true, message: '请选择支付方式', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

watch([() => form.quantity, () => form.price], () => {
  form.amount = (form.quantity * form.price).toFixed(2) as unknown as number
})

function handleCancel() {
  router.push('/marketing/cashier-sales')
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (!valid) {
      ElMessage.warning('请完善必填项')
      return
    }
    ElMessage.success('新建订单成功')
    router.push('/marketing/cashier-sales')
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
