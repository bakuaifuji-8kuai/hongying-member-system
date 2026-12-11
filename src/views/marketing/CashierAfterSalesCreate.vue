<template>
  <div class="page-container">
    <div class="breadcrumb-bar">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/marketing/cashier-after-sales' }">收银售后订单</el-breadcrumb-item>
        <el-breadcrumb-item>新建售后订单</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <el-card class="form-card">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="140px" label-position="right">
        <div class="form-section">
          <div class="section-title">售后信息</div>
          <el-form-item label="* 售后单号" prop="orderNo">
            <el-input v-model="form.orderNo" placeholder="系统自动生成" maxlength="30" show-word-limit style="width: 300px" disabled />
          </el-form-item>
          <el-form-item label="* 销售单号" prop="salesOrderNo">
            <el-input v-model="form.salesOrderNo" placeholder="请输入销售单号" maxlength="30" show-word-limit style="width: 300px" />
          </el-form-item>
          <el-form-item label="* 店铺名称" prop="shopName">
            <el-select v-model="form.shopName" placeholder="请选择店铺" style="width: 300px">
              <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
              <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
              <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
              <el-option label="天心阁古玩城-永和大王" value="天心阁古玩城-永和大王" />
            </el-select>
          </el-form-item>
          <el-form-item label="* 售后类型" prop="type">
            <el-select v-model="form.type" placeholder="请选择售后类型" style="width: 300px">
              <el-option label="退货退款" value="退货退款" />
              <el-option label="仅退款" value="仅退款" />
              <el-option label="换货" value="换货" />
            </el-select>
          </el-form-item>
        </div>

        <el-divider />

        <div class="form-section">
          <div class="section-title">会员信息</div>
          <el-form-item label="* 会员姓名" prop="customerName">
            <el-input v-model="form.customerName" placeholder="请输入会员姓名" maxlength="50" show-word-limit style="width: 300px" />
          </el-form-item>
          <el-form-item label="* 手机号" prop="phone">
            <el-input v-model="form.phone" placeholder="请输入手机号" maxlength="11" show-word-limit style="width: 300px" />
          </el-form-item>
          <el-form-item label="会员备注">
            <el-input v-model="form.customerRemark" type="textarea" placeholder="请输入会员备注" :rows="2" maxlength="200" show-word-limit style="width: 400px" />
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
          <el-form-item label="* 退款金额" prop="refundAmount">
            <el-input-number v-model="form.refundAmount" :min="0.01" :max="99999" :precision="2" style="width: 150px" />
            <span class="unit">元</span>
          </el-form-item>
        </div>

        <el-divider />

        <div class="form-section">
          <div class="section-title">申请信息</div>
          <el-form-item label="申请原因">
            <el-input v-model="form.reason" type="textarea" placeholder="请输入申请原因" :rows="3" maxlength="200" show-word-limit style="width: 400px" />
          </el-form-item>
          <el-form-item label="申请时间">
            <el-date-picker v-model="form.createTime" type="datetime" placeholder="请选择申请时间" value-format="YYYY-MM-DD HH:mm:ss" style="width: 300px" />
          </el-form-item>
          <el-form-item label="* 状态" prop="status">
            <el-radio-group v-model="form.status">
              <el-radio value="待审核">待审核</el-radio>
              <el-radio value="已审核">已审核</el-radio>
              <el-radio value="已完成">已完成</el-radio>
            </el-radio-group>
          </el-form-item>
        </div>
      </el-form>

      <div class="form-footer">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleSubmit">提交申请</el-button>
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
  orderNo: '',
  salesOrderNo: '',
  shopName: '',
  type: '',
  customerName: '',
  phone: '',
  customerRemark: '',
  goodsName: '',
  quantity: 1,
  refundAmount: 0,
  reason: '',
  createTime: '',
  status: '待审核',
})

const rules: FormRules = {
  salesOrderNo: [{ required: true, message: '请输入销售单号', trigger: 'blur' }],
  shopName: [{ required: true, message: '请选择店铺', trigger: 'change' }],
  type: [{ required: true, message: '请选择售后类型', trigger: 'change' }],
  customerName: [{ required: true, message: '请输入会员姓名', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
  goodsName: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  quantity: [{ required: true, message: '请输入数量', trigger: 'blur' }],
  refundAmount: [{ required: true, message: '请输入退款金额', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

function handleCancel() {
  router.push('/marketing/cashier-after-sales')
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (!valid) {
      ElMessage.warning('请完善必填项')
      return
    }
    ElMessage.success('新建售后订单成功')
    router.push('/marketing/cashier-after-sales')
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
