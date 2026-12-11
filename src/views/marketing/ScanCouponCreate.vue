<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="扫码领券" class="page-header" @back="handleBack" />

    <div class="create-form">
      <!-- 基本信息 -->
      <div class="form-section">
        <div class="section-title">基本信息</div>
        <el-form :model="form" :rules="rules" ref="formRef" label-width="140px" label-position="right">
          <el-form-item label="活动名称" prop="name">
            <el-input v-model="form.name" placeholder="请输入活动名称，如：新店开业扫码领券" style="width: 400px" maxlength="30" show-word-limit />
          </el-form-item>
          <el-form-item label="活动类型" prop="activityType">
            <el-radio-group v-model="form.activityType">
              <el-radio-button label="门店发券" />
              <el-radio-button label="店铺发券" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="活动时间" prop="timeRange">
            <el-date-picker
              v-model="form.timeRange"
              type="datetimerange"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              style="width: 380px"
            />
          </el-form-item>
          <el-form-item label="活动说明">
            <el-input 
              v-model="form.description" 
              type="textarea" 
              :rows="3" 
              placeholder="请输入活动说明，顾客扫码后将看到此信息"
              maxlength="200" 
              show-word-limit 
              style="width: 500px"
            />
          </el-form-item>
        </el-form>
      </div>

      <!-- 发券范围 -->
      <div class="form-section">
        <div class="section-title">发券范围</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <ScopePicker :model-value="scopeModel" @change="onScopeChange" />
        </el-form>
      </div>

      <!-- 发券内容 -->
      <div class="form-section">
        <div class="section-title">发券内容</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="活动优惠券" required>
            <el-button type="primary" link @click="couponDialogVisible = true">选择优惠券</el-button>
            <div v-if="selectedCoupon" class="selected-coupon-box">
              <div class="coupon-info">
                <span class="coupon-name">{{ selectedCoupon.name }}</span>
                <el-tag size="small" type="success">{{ selectedCoupon.type }}</el-tag>
                <span class="coupon-value">{{ selectedCoupon.value }}</span>
                <span class="coupon-total">库存：{{ selectedCoupon.total }}</span>
              </div>
              <el-icon class="remove-icon" @click="selectedCoupon = null"><Close /></el-icon>
            </div>
            <div v-else class="form-tip" style="color: #f56c6c">请选择至少一张优惠券</div>
          </el-form-item>
          <el-form-item label="每人限领">
            <el-input-number v-model="form.limitPerPerson" :min="1" :max="10" />
            <span class="form-tip">张，每位顾客最多可领取的券数量</span>
          </el-form-item>
          <el-form-item label="每日总量">
            <el-input-number v-model="form.dailyLimit" :min="0" :max="99999" :step="100" />
            <span class="form-tip">张，0表示不限制</span>
          </el-form-item>
        </el-form>
      </div>

      <!-- 活动设置 -->
      <div class="form-section">
        <div class="section-title">活动设置</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="活动状态">
            <el-radio-group v-model="form.status">
              <el-radio value="待发布">待发布</el-radio>
              <el-radio value="进行中">立即发布</el-radio>
            </el-radio-group>
            <div class="form-tip">创建后可手动发布或停止活动</div>
          </el-form-item>
          <el-form-item label="活动海报">
            <el-upload
              class="poster-uploader"
              :auto-upload="false"
              :show-file-list="false"
              :on-change="handlePosterChange"
              accept="image/*"
            >
              <div v-if="form.posterUrl" class="poster-preview">
                <el-image :src="form.posterUrl" fit="cover" class="poster-img" />
                <div class="poster-mask">点击更换</div>
              </div>
              <div v-else class="poster-placeholder">
                <el-icon :size="48" color="#c0c4cc"><Plus /></el-icon>
                <div class="poster-tip">上传活动海报（建议尺寸 750×400）</div>
              </div>
            </el-upload>
          </el-form-item>
          <el-form-item label="分享设置">
            <el-switch v-model="form.allowShare" />
            <span class="form-tip">允许顾客将活动分享给好友</span>
          </el-form-item>
          <el-form-item label="关注限制">
            <el-switch v-model="form.requireFollow" />
            <span class="form-tip">顾客需关注公众号才能领取</span>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">提交审核</el-button>
        <el-button @click="handleBack">取消</el-button>
      </div>
    </div>

    <!-- 选择优惠券对话框 -->
    <el-dialog v-model="couponDialogVisible" title="选择活动优惠券" width="800px">
      <div class="coupon-search-bar">
        <el-input v-model="couponSearch" placeholder="搜索优惠券名称" style="width: 300px" clearable />
        <el-select v-model="couponTypeFilter" placeholder="券类型" clearable style="width: 140px; margin-left: 10px">
          <el-option label="商品券" value="商品券" />
          <el-option label="运费券" value="运费券" />
          <el-option label="折扣券" value="折扣券" />
          <el-option label="礼包券" value="礼包券" />
        </el-select>
      </div>
      <el-table :data="filteredCoupons" height="400" highlight-current-row @current-change="handleSelectCoupon">
        <el-table-column prop="name" label="券名称" min-width="180" />
        <el-table-column prop="type" label="券类型" width="100" align="center">
          <template #default="{ row }">
            <el-tag size="small">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="value" label="面值/折扣" width="120" align="center" />
        <el-table-column prop="total" label="库存" width="100" align="center" />
        <el-table-column prop="startTime" label="有效期" min-width="180">
          <template #default="{ row }">
            <span>{{ row.validity || '长期' }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div class="coupon-selected" v-if="selectedCoupon">
        已选择：<strong>{{ selectedCoupon.name }}</strong> - {{ selectedCoupon.value }}
      </div>
      <template #footer>
        <el-button @click="couponDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="couponDialogVisible = false">确认选择</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { ArrowLeft, Plus, Close } from '@element-plus/icons-vue'
import { useAuditStore } from '@/stores/audit'
import ScopePicker from '@/components/business/ScopePicker.vue'

const router = useRouter()
const auditStore = useAuditStore()

const saving = ref(false)
const formRef = ref<FormInstance>()
const couponDialogVisible = ref(false)
const couponSearch = ref('')
const couponTypeFilter = ref('')

const selectedCoupon = ref<any>(null)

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
  form.selectedShops = val.selectedShops
}

const form = reactive({
  name: '',
  activityType: '门店发券',
  timeRange: [] as any[],
  commercialIds: [] as string[],
  selectedShops: [] as string[],
  description: '',
  limitPerPerson: 1,
  dailyLimit: 0,
  status: '待发布',
  posterUrl: '',
  allowShare: true,
  requireFollow: false,
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入活动名称', trigger: 'blur' }],
  activityType: [{ required: true, message: '请选择活动类型', trigger: 'change' }],
}

const couponList = ref([
  { id: 1, name: '10元无门槛商品券', type: '商品券', value: '10元', total: 5000, validity: '长期有效' },
  { id: 2, name: '新人礼包券', type: '礼包券', value: '50元', total: 3000, validity: '长期有效' },
  { id: 3, name: '满100减10商品券', type: '商品券', value: '10元', total: 2000, validity: '2026-12-31' },
  { id: 4, name: '满200减50商品券', type: '商品券', value: '50元', total: 1000, validity: '2026-12-31' },
  { id: 5, name: '会员专享9.5折券', type: '折扣券', value: '9.5折', total: 800, validity: '长期有效' },
  { id: 6, name: '5元运费券', type: '运费券', value: '5元', total: 10000, validity: '长期有效' },
  { id: 7, name: '满500减100商品券', type: '商品券', value: '100元', total: 500, validity: '2026-10-31' },
  { id: 8, name: '品牌专享8折券', type: '折扣券', value: '8折', total: 300, validity: '2026-09-30' },
])

const filteredCoupons = computed(() => {
  let list = couponList.value
  if (couponSearch.value) {
    list = list.filter(c => c.name.includes(couponSearch.value))
  }
  if (couponTypeFilter.value) {
    list = list.filter(c => c.type === couponTypeFilter.value)
  }
  return list
})

function handleBack() {
  router.back()
}

function handleSelectCoupon(row: any) {
  if (row) {
    selectedCoupon.value = row
  }
}

function handlePosterChange(file: any) {
  if (file.raw) {
    const reader = new FileReader()
    reader.onload = (e) => {
      form.posterUrl = e.target?.result as string
    }
    reader.readAsDataURL(file.raw)
  }
}

async function handleSave() {
  try {
    await formRef.value?.validate()
  } catch {
    ElMessage.warning('请完善表单信息')
    return
  }

  if (form.commercialIds.length === 0) {
    ElMessage.warning('请选择适用商业体')
    return
  }

  if (!selectedCoupon.value) {
    ElMessage.warning('请选择活动优惠券')
    return
  }

  if (form.timeRange && form.timeRange.length === 2) {
    const [start, end] = form.timeRange
    if (new Date(end) <= new Date(start)) {
      ElMessage.warning('结束时间必须晚于开始时间')
      return
    }
  }

  saving.value = true
  setTimeout(() => {
    saving.value = false
        // 提交审核
    auditStore.submit({
      bizType: '优惠券',
      name: form.name || '未命名',
      applyer: 'admin',
      targetModule: 'ScanCoupon',
      payloadData: { ...form },
    })
    ElMessage.success('已提交审核，等待审批')
    router.back()
  }, 800)
}
</script>

<style scoped lang="scss">
.page-header {
  background: #fff;
  padding: 12px 20px;
  margin-bottom: 12px;
  border-radius: 4px;
}

.create-form {
  background: #fff;
  padding: 20px;
  border-radius: 4px;
}

.form-section {
  margin-bottom: 32px;
  &:last-of-type {
    margin-bottom: 0;
  }
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #ebeef5;
}

.form-tip {
  margin-left: 10px;
  font-size: 12px;
  color: #909399;
}

.selected-coupon-box {
  margin-left: 10px;
  padding: 10px 16px;
  background: #ecf5ff;
  border: 1px solid #d9ecff;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.coupon-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.coupon-name {
  font-weight: 500;
  color: #303133;
}

.coupon-value {
  color: #f56c6c;
  font-weight: 600;
}

.coupon-total {
  color: #909399;
  font-size: 12px;
}

.remove-icon {
  color: #909399;
  cursor: pointer;
  &:hover {
    color: #f56c6c;
  }
}

.dialog-tip {
  color: #909399;
  font-size: 13px;
  margin-bottom: 12px;
}

.coupon-search-bar {
  margin-bottom: 12px;
}

.coupon-selected {
  margin-top: 12px;
  padding: 10px;
  background: #f0f9eb;
  border: 1px solid #e1f3d8;
  border-radius: 4px;
  color: #67c23a;
}

.poster-uploader {
  :deep(.el-upload) {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: border-color 0.3s;
    &:hover {
      border-color: #409eff;
    }
  }
}

.poster-preview {
  width: 200px;
  height: 120px;
  position: relative;
  .poster-img {
    width: 100%;
    height: 100%;
  }
  .poster-mask {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s;
  }
  &:hover .poster-mask {
    opacity: 1;
  }
}

.poster-placeholder {
  width: 200px;
  height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #909399;
  gap: 8px;
}

.poster-tip {
  font-size: 12px;
}

.form-footer {
  text-align: center;
  padding-top: 24px;
  border-top: 1px solid #ebeef5;
  margin-top: 32px;
  .el-button {
    width: 120px;
    margin: 0 10px;
  }
}
</style>
