<template>
  <div class="page-container">
    <div class="breadcrumb-bar">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/marketing/app-center' }">应用中心</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/marketing/code-coupon' }">口令券</el-breadcrumb-item>
        <el-breadcrumb-item>{{ isEdit ? '编辑' : '新建' }}{{ modeText }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <el-card class="form-card">
      <div class="form-section">
        <div class="section-title">基本信息</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="活动名称">
            <el-input v-model="form.name" placeholder="请输入活动名称" style="width: 400px" maxlength="30" show-word-limit />
          </el-form-item>
          <el-form-item label="活动时间">
            <el-date-picker
              v-model="form.timeRange"
              type="daterange"
              range-separator="至"
              start-placeholder="请输入开始时间"
              end-placeholder="请输入结束时间"
              value-format="YYYY-MM-DD"
              style="width: 400px"
            />
          </el-form-item>
          <el-form-item label="发行总量">
            <el-input-number v-model="form.total" :min="1" style="width: 200px" />
            <span class="unit">份</span>
          </el-form-item>
        </el-form>
      </div>

      <el-divider />

      <div class="form-section">
        <div class="section-title">活动规则</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="活动内容">
            <div class="coupon-content">
              <el-button type="primary" @click="showCouponSelect = true">选择优惠券</el-button>
              <el-table :data="form.coupons" border style="width: 100%; margin-top: 12px">
                <el-table-column type="index" label="序号" width="60" align="center" />
                <el-table-column prop="name" label="券名称" min-width="200" />
                <el-table-column prop="type" label="券类型" width="100" align="center" />
                <el-table-column prop="value" label="面值" width="100" align="right" />
                <el-table-column label="操作" width="80" align="center">
                  <template #default="{ $index }">
                    <el-button type="danger" link size="small" @click="removeCoupon($index)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-form-item>
          <el-form-item v-if="mode === 'multi'" label="兑换口令">
            <el-input v-model="form.password" placeholder="请输入兑换口令" style="width: 300px" maxlength="20" />
            <el-button type="primary" plain @click="generateCode" style="margin-left: 8px">随机生成</el-button>
            <div class="form-tip">用户输入该口令即可领取优惠券，请设置简短易记</div>
          </el-form-item>
          <el-form-item label="每人限领">
            <el-input-number v-model="form.perLimit" :min="1" :max="99" style="width: 200px" />
            <span class="unit">张</span>
          </el-form-item>
          <ScopePicker :model-value="scopeModel" @change="onScopeChange" />
          <el-form-item label="领取渠道">
            <el-checkbox-group v-model="form.channels">
              <el-checkbox value="app">APP</el-checkbox>
              <el-checkbox value="minip">小程序</el-checkbox>
              <el-checkbox value="h5">H5</el-checkbox>
              <el-checkbox value="offline">线下门店</el-checkbox>
            </el-checkbox-group>
          </el-form-item>
          <el-form-item label="活动说明">
            <el-input v-model="form.description" type="textarea" :rows="4" placeholder="请输入活动说明" maxlength="200" show-word-limit style="width: 500px" />
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleSave">提交审核</el-button>
      </div>
    </el-card>

    <el-dialog v-model="showCouponSelect" title="选择优惠券" width="800px">
      <div class="coupon-select-filter">
        <el-input v-model="couponSearch" placeholder="搜索优惠券名称" clearable style="width: 240px" />
      </div>
      <el-table :data="filteredCouponOptions" border @selection-change="handleCouponSelection">
        <el-table-column type="selection" width="50" />
        <el-table-column prop="name" label="券名称" min-width="200" />
        <el-table-column prop="type" label="券类型" width="100" align="center" />
        <el-table-column prop="value" label="面值" width="100" align="right" />
        <el-table-column prop="validity" label="有效期" min-width="180" />
      </el-table>
      <template #footer>
        <el-button @click="showCouponSelect = false">取消</el-button>
        <el-button type="primary" @click="confirmCouponSelect">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuditStore } from '@/stores/audit'
import ScopePicker from '@/components/business/ScopePicker.vue'

const route = useRoute()
const router = useRouter()
const auditStore = useAuditStore()

const mode = ref<'single' | 'multi'>('single')
const isEdit = ref(false)

const modeText = computed(() => {
  return mode.value === 'single' ? '一人一码' : '多人一码'
})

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
  form.businessType = val.businessType
  form.commercialIds = val.commercialIds
  form.storeType = (val.shopType === '全部店铺' ? 'all' : '指定')
  form.stores = val.selectedShops
}

const form = reactive({
  name: '',
  timeRange: [] as string[],
  total: 1000,
  coupons: [] as { id: string; name: string; type: string; value: string }[],
  password: '',
  perLimit: 1,
  businessType: [] as number[],
  commercialIds: [] as string[],
  storeType: 'all',
  stores: [] as string[],
  selectedShops: [] as string[],
  channels: ['app', 'minip'] as string[],
  description: '',
})

const showCouponSelect = ref(false)
const couponSearch = ref('')
const selectedCoupons = ref<{ id: string; name: string; type: string; value: string }[]>([])

const couponOptions = [
  { id: 'c001', name: '10元无门槛商品券', type: '代金券', value: '10元', validity: '领取后30天' },
  { id: 'c002', name: '20元满100减商品券', type: '满减券', value: '20元', validity: '领取后30天' },
  { id: 'c003', name: '50元满200减商品券', type: '满减券', value: '50元', validity: '领取后30天' },
  { id: 'c004', name: '5元运费券', type: '运费券', value: '5元', validity: '领取后30天' },
  { id: 'c005', name: '10元余额券', type: '余额券', value: '10元', validity: '领取后30天' },
  { id: 'c006', name: '会员专享9.5折券', type: '折扣券', value: '9.5折', validity: '领取后30天' },
]

const filteredCouponOptions = computed(() => {
  if (!couponSearch.value) return couponOptions
  return couponOptions.filter(c => c.name.includes(couponSearch.value))
})

function handleCouponSelection(selection: any[]) {
  selectedCoupons.value = selection
}

function confirmCouponSelect() {
  const existingIds = form.coupons.map(c => c.id)
  selectedCoupons.value.forEach(c => {
    if (!existingIds.includes(c.id)) {
      form.coupons.push({ ...c })
    }
  })
  showCouponSelect.value = false
}

function removeCoupon(index: number) {
  form.coupons.splice(index, 1)
}

function generateCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  form.password = code
}

function handleCancel() {
  router.push('/marketing/code-coupon')
}

function handleSave() {
  if (!form.name) {
    ElMessage.warning('请输入活动名称')
    return
  }
  if (form.coupons.length === 0) {
    ElMessage.warning('请至少选择一张优惠券')
    return
  }
  if (mode.value === 'multi' && !form.password) {
    ElMessage.warning('请输入兑换口令')
    return
  }
      // 提交审核
    auditStore.submit({
      bizType: '优惠券',
      name: form.name || '未命名',
      applyer: 'admin',
      targetModule: 'CodeCoupon',
      payloadData: { ...form },
    })
    ElMessage.success('已提交审核，等待审批')
  router.push('/marketing/code-coupon')
}

onMounted(() => {
  const m = route.query.mode as string
  if (m === 'multi') {
    mode.value = 'multi'
  }
  if (route.query.id) {
    isEdit.value = true
  }
})
</script>

<style scoped lang="scss">
.page-container {
  padding: 16px;
}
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
.form-tip {
  font-size: 12px;
  color: #909399;
  line-height: 1.6;
  margin-top: 4px;
}
.coupon-content {
  width: 700px;
}
.coupon-select-filter {
  margin-bottom: 12px;
}
.form-footer {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #ebeef5;
  text-align: right;
}
</style>
