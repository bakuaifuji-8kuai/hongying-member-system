<template>
  <div class="page-container">
    <div class="table-container">
      <div class="action-bar">
        <h3 class="page-title">配置开票规则</h3>
        <div>
          <el-button v-if="!editing" type="primary" @click="handleEdit">
            <el-icon><component :is="'Edit'" /></el-icon>编辑
          </el-button>
          <template v-else>
            <el-button type="primary" @click="handleSave">保存</el-button>
            <el-button @click="handleCancel">取消</el-button>
          </template>
        </div>
      </div>
      <el-form :model="ruleForm" label-width="140px" style="max-width: 720px" :disabled="!editing">
        <el-divider content-position="left">开票规则配置</el-divider>

        <el-form-item label="开票业务" required>
          <el-checkbox-group v-model="ruleForm.businessTypes">
            <el-checkbox value="商城订单">商城订单</el-checkbox>
            <el-checkbox value="停车订单">停车订单</el-checkbox>
            <el-checkbox value="钱包充值订单">钱包充值订单</el-checkbox>
          </el-checkbox-group>
          <span class="form-tip">支持顾客开票的支付订单类型，必选项</span>
        </el-form-item>
        <el-form-item label="开票日期" required>
          <el-date-picker
            v-model="ruleForm.startDate"
            type="date"
            placeholder="请选择开票日期"
            value-format="YYYY-MM-DD"
            style="width: 220px"
          />
          <span class="form-tip">仅支持对设置的日期及之后产生的订单开具发票（以完成时间为准）</span>
        </el-form-item>
        <el-form-item label="开票有效期">
          <el-input-number v-model="ruleForm.validDays" :min="0" :max="365" />
          <span class="unit-text">天</span>
          <span class="form-tip">顾客在订单完成后X天内可申请开票，超过时效后台仍可人工开票</span>
        </el-form-item>
        <el-form-item label="合并订单开票" required>
          <el-radio-group v-model="ruleForm.mergeInvoice">
            <el-radio value="yes">允许</el-radio>
            <el-radio value="no">不允许</el-radio>
          </el-radio-group>
          <span class="form-tip">是否允许多个订单一同开票；若所属门店税号不同将拆分为多个发票</span>
        </el-form-item>
        <el-form-item label="支持开票支付方式">
          <el-tag type="info" size="default">微信支付</el-tag>
          <span class="form-tip">当前仅支持微信支付</span>
        </el-form-item>
        <el-form-item label="开票审核" required>
          <el-radio-group v-model="ruleForm.audit">
            <el-radio value="yes">需审核</el-radio>
            <el-radio value="no">无需审核</el-radio>
          </el-radio-group>
          <span class="form-tip">针对开具的发票是否进行后台审核</span>
        </el-form-item>
        <el-form-item label="不可开票订单提示">
          <el-input v-model="ruleForm.unavailableTip" placeholder="顾客订单不支持开票的原因提示" style="width: 360px" />
        </el-form-item>
        <el-form-item label="开票失败通知">
          <el-select v-model="ruleForm.noticeStaff" multiple placeholder="选择接收通知的导购" style="width: 360px">
            <el-option v-for="s in staffOptions" :key="s.value" :label="s.label" :value="s.value" />
          </el-select>
          <span class="form-tip">开票失败时给指定导购发送企微通知，非必选</span>
        </el-form-item>

        <el-divider content-position="left">其他开票设置</el-divider>

        <el-form-item label="开票类型">
          <el-checkbox-group v-model="ruleForm.types">
            <el-checkbox value="enterprise">企业发票</el-checkbox>
            <el-checkbox value="personal">个人发票</el-checkbox>
            <el-checkbox value="vat_special">增值税专用发票</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="税率">
          <el-select v-model="ruleForm.taxRate" placeholder="请选择税率" style="width: 200px">
            <el-option label="0%" value="0" />
            <el-option label="3%" value="3" />
            <el-option label="6%" value="6" />
            <el-option label="9%" value="9" />
            <el-option label="13%" value="13" />
          </el-select>
        </el-form-item>
        <el-form-item label="开票门槛">
          <el-input v-model="ruleForm.threshold" style="width: 220px">
            <template #append>元</template>
          </el-input>
          <span class="form-tip">订单实付金额达到此门槛才可开票</span>
        </el-form-item>
        <el-form-item label="自动开票">
          <el-switch v-model="ruleForm.autoInvoice" />
        </el-form-item>
        <el-form-item label="发票内容">
          <el-radio-group v-model="ruleForm.content">
            <el-radio value="goods_detail">商品明细</el-radio>
            <el-radio value="goods_category">商品类别</el-radio>
            <el-radio value="service_fee">服务费</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item v-if="editing">
          <el-button type="primary" @click="handleSave">保存</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const editing = ref(false)

const staffOptions = [
  { label: '张明（导购）', value: 'staff_001' },
  { label: '李娜（导购）', value: 'staff_002' },
  { label: '王强（店长）', value: 'staff_003' },
  { label: '陈伟（运营）', value: 'staff_004' },
]

const ruleForm = reactive({
  businessTypes: ['商城订单', '停车订单'],
  startDate: '2024-01-01',
  validDays: 30,
  mergeInvoice: 'yes',
  audit: 'no',
  unavailableTip: '',
  noticeStaff: [] as string[],
  types: ['enterprise', 'personal'],
  taxRate: '6',
  threshold: '0',
  autoInvoice: false,
  content: 'goods_detail',
})

let snapshot = { ...ruleForm, businessTypes: [...ruleForm.businessTypes], noticeStaff: [...ruleForm.noticeStaff], types: [...ruleForm.types] }

function handleEdit() {
  snapshot = {
    ...ruleForm,
    businessTypes: [...ruleForm.businessTypes],
    noticeStaff: [...ruleForm.noticeStaff],
    types: [...ruleForm.types],
  }
  editing.value = true
}

function handleSave() {
  if (ruleForm.businessTypes.length === 0) {
    ElMessage.warning('请选择开票业务')
    return
  }
  if (!ruleForm.startDate) {
    ElMessage.warning('请选择开票日期')
    return
  }
  if (!ruleForm.mergeInvoice) {
    ElMessage.warning('请选择是否合并订单开票')
    return
  }
  if (!ruleForm.audit) {
    ElMessage.warning('请选择开票审核')
    return
  }
  ElMessage.success('开票规则已保存')
  editing.value = false
}

function handleCancel() {
  Object.assign(ruleForm, snapshot)
  ruleForm.businessTypes = [...snapshot.businessTypes]
  ruleForm.noticeStaff = [...snapshot.noticeStaff]
  ruleForm.types = [...snapshot.types]
  editing.value = false
}

function handleReset() {
  ruleForm.businessTypes = ['商城订单', '停车订单']
  ruleForm.startDate = '2024-01-01'
  ruleForm.validDays = 30
  ruleForm.mergeInvoice = 'yes'
  ruleForm.audit = 'no'
  ruleForm.unavailableTip = ''
  ruleForm.noticeStaff = []
  ruleForm.types = ['enterprise', 'personal']
  ruleForm.taxRate = '6'
  ruleForm.threshold = '0'
  ruleForm.autoInvoice = false
  ruleForm.content = 'goods_detail'
  ElMessage.info('已重置')
}
</script>

<style scoped lang="scss">
.page-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0;
}
.action-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.unit-text {
  margin: 0 8px;
  color: #606266;
}
.form-tip {
  display: block;
  color: #909399;
  font-size: 12px;
  line-height: 1.6;
}
</style>
