<template>
  <div class="page-container">
    <div class="breadcrumb-bar">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/marketing/cashier-promotion' }">收银推广</el-breadcrumb-item>
        <el-breadcrumb-item>新建推广活动</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <el-card class="form-card">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="140px" label-position="right">
        <div class="form-section">
          <div class="section-title">基本信息</div>
          <el-form-item label="* 活动名称" prop="name">
            <el-input v-model="form.name" placeholder="请输入活动名称" maxlength="50" show-word-limit style="width: 400px" />
          </el-form-item>
          <el-form-item label="* 活动类型" prop="type">
            <el-select v-model="form.type" placeholder="请选择活动类型" style="width: 300px">
              <el-option label="满减优惠" value="满减优惠" />
              <el-option label="折扣优惠" value="折扣优惠" />
              <el-option label="优惠券" value="优惠券" />
              <el-option label="赠品活动" value="赠品活动" />
            </el-select>
          </el-form-item>
          <el-form-item label="* 推广类型" prop="promoType">
            <el-select v-model="form.promoType" placeholder="请选择推广类型" style="width: 300px">
              <el-option label="全员推广" value="全员推广" />
              <el-option label="会员专属" value="会员专属" />
              <el-option label="新客推广" value="新客推广" />
              <el-option label="老客回访" value="老客回访" />
            </el-select>
          </el-form-item>
        </div>

        <el-divider />

        <div class="form-section">
          <div class="section-title">奖励规则</div>
          <el-form-item label="* 奖励规则" prop="rewardRule">
            <el-input v-model="form.rewardRule" placeholder="如：满300减50，全场8折" maxlength="50" show-word-limit style="width: 400px" />
          </el-form-item>
          <el-form-item label="奖励说明">
            <el-input v-model="form.rewardDesc" type="textarea" placeholder="请输入奖励详细说明" :rows="3" maxlength="200" show-word-limit style="width: 400px" />
          </el-form-item>
        </div>

        <el-divider />

        <div class="form-section">
          <div class="section-title">活动时间</div>
          <el-form-item label="* 开始时间" prop="startDate">
            <el-date-picker v-model="form.startDate" type="datetime" placeholder="请选择开始时间" value-format="YYYY-MM-DD HH:mm:ss" style="width: 300px" />
          </el-form-item>
          <el-form-item label="* 结束时间" prop="endDate">
            <el-date-picker v-model="form.endDate" type="datetime" placeholder="请选择结束时间" value-format="YYYY-MM-DD HH:mm:ss" style="width: 300px" />
          </el-form-item>
        </div>

        <el-divider />

        <div class="form-section">
          <ScopePicker :model-value="scopeModel" @change="onScopeChange" />
        </div>

        <el-divider />

        <div class="form-section">
          <div class="section-title">活动描述</div>
          <el-form-item label="活动描述">
            <el-input v-model="form.description" type="textarea" placeholder="请输入活动描述" :rows="4" maxlength="300" show-word-limit />
          </el-form-item>
        </div>
      </el-form>

      <div class="form-footer">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleSubmit">提交审核</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { useAuditStore } from '@/stores/audit'
import ScopePicker from '@/components/business/ScopePicker.vue'

const router = useRouter()
const auditStore = useAuditStore()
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
  type: '',
  promoType: '',
  rewardRule: '',
  rewardDesc: '',
  startDate: '',
  endDate: '',
  businessType: [] as number[],
  commercialIds: [] as string[],
  storeScope: 'all',
  stores: [] as string[],
  selectedShops: [] as string[],
  description: '',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入活动名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择活动类型', trigger: 'change' }],
  promoType: [{ required: true, message: '请选择推广类型', trigger: 'change' }],
  rewardRule: [{ required: true, message: '请输入奖励规则', trigger: 'blur' }],
  startDate: [{ required: true, message: '请选择开始时间', trigger: 'change' }],
  endDate: [{ required: true, message: '请选择结束时间', trigger: 'change' }],
}

function handleCancel() {
  router.push('/marketing/cashier-promotion')
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (!valid) {
      ElMessage.warning('请完善必填项')
      return
    }
    if (form.startDate && form.endDate && form.startDate >= form.endDate) {
      ElMessage.warning('结束时间必须晚于开始时间')
      return
    }
        // 提交审核
    auditStore.submit({
      bizType: '优惠券',
      name: form.name || '未命名',
      applyer: 'admin',
      targetModule: 'CashierPromotion',
      payloadData: { ...form },
    })
    ElMessage.success('已提交审核，等待审批')
    router.push('/marketing/cashier-promotion')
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
