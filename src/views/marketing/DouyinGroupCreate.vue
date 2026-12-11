<template>
  <div class="page-container">
    <div class="breadcrumb-bar">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/marketing/app-center' }">应用中心</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/marketing/douyin-group' }">抖音团购</el-breadcrumb-item>
        <el-breadcrumb-item>新建活动</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <el-card class="form-card">
      <div class="form-section-title">基本设置</div>
      <el-form :model="form" label-width="140px" label-position="right">
        <el-form-item label="* 活动名称" required>
          <el-input v-model="form.activityName" placeholder="内部活动名称" maxlength="20" show-word-limit style="width: 360px" />
        </el-form-item>

        <el-form-item label="* 活动优惠券" required>
          <el-button type="primary" @click="handleSelectCoupon">选择优惠券</el-button>
          <span class="form-tip">同步至抖音时，活动时间、券面额、购买金额、适用门店、库存等内容均使用优惠券的配置</span>
          <div v-if="selectedCoupon" class="selected-coupon">
            <el-tag type="success">{{ selectedCoupon.name }}</el-tag>
            <span class="form-tip" style="margin-left: 8px">
              类型:{{ selectedCoupon.type }} /
              面额:<template v-if="selectedCoupon.type === '折扣'">{{ selectedCoupon.amount }}折</template><template v-else>¥{{ selectedCoupon.amount }}</template> /
              有效期:{{ selectedCoupon.validRange }}
            </span>
          </div>
        </el-form-item>

        <el-form-item label="* 抖音团购名称" required>
          <el-input v-model="form.douyinName" placeholder="" maxlength="20" show-word-limit style="width: 360px" />
          <div class="form-tip">展示在抖音APP/小程序中，建议命名格式"19.9元团100代金券"，具体以抖音审核结果为准。</div>
        </el-form-item>

        <el-form-item label="* 团购封面图" required>
          <el-upload
            class="cover-uploader"
            :auto-upload="false"
            :show-file-list="false"
            accept="image/*"
            @change="handleCoverChange"
          >
            <div v-if="form.coverImage" class="cover-preview">
              <el-image :src="form.coverImage" style="width: 200px; height: 150px; object-fit: cover" />
            </div>
            <div v-else class="cover-uploader-empty">
              <el-icon :size="32"><Plus /></el-icon>
              <div>添加图片</div>
            </div>
          </el-upload>
          <div class="form-tip">
            1.图片尺寸不超过1M，建议宽高为750*562px。<br />
            2.图片清晰美观，不包含第三方水印、无拉伸变形无白边。图片素材内有关限制条款的文字必须清晰可见，不得过小过偏。<br />
            3.如体现商家LOGO、商家名称，需与企业号主体名称或品牌一致，不得盗用他人商标。<br />
            4.不得使用仿冒官方的词汇或logo元素，如"抖音同款"、"官方推荐"等。<br />
            5.图片展示在抖音团购活动封面。
          </div>
        </el-form-item>

        <el-form-item label="* 抖音投放渠道" required>
          <el-radio-group v-model="form.channel">
            <el-radio value="unlimited">
              不限制
              <span class="radio-tip">（如希望以此售价通过多渠道分享和售卖，投放渠道需选择"不限制"）</span>
            </el-radio>
            <el-radio value="live">
              仅直播间可见
              <span class="radio-tip">（用户仅可在直播间开播时支付购买，售价及库存均仅在直播间渠道生效，无法通过收藏或分享的商品链接支付购买）</span>
            </el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="* 抖音收款方式" required>
          <el-radio-group v-model="form.paymentMethod">
            <el-radio value="headquarters">结算至总部账户</el-radio>
            <el-radio value="store">结算至门店账户</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>

      <div class="form-footer">
        <el-button @click="handleClose">关闭</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
        <el-button type="primary" @click="handleSubmit">提交审核</el-button>
      </div>
    </el-card>

    <el-dialog v-model="pickerVisible" title="选择优惠券" width="800px" destroy-on-close>
      <div style="margin-bottom: 12px">
        <el-input v-model="pickerSearch" placeholder="请输入优惠券名称搜索" clearable style="width: 240px" />
        <span class="form-tip" style="margin-left: 12px">点击行选择一个优惠券</span>
      </div>
      <el-table
        :data="filteredPickerCoupons"
        border
        height="360"
        highlight-current-row
        @current-change="handlePickerCurrentChange"
      >
        <el-table-column prop="name" label="优惠券名称" min-width="180" />
        <el-table-column prop="type" label="类型" width="100" />
        <el-table-column label="面额" width="120">
          <template #default="{ row }">
            <span v-if="row.type === '折扣'">{{ row.amount }}折</span>
            <span v-else>¥{{ row.amount }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="validRange" label="有效期" min-width="200" />
      </el-table>
      <template #footer>
        <el-button @click="pickerVisible = false">取消</el-button>
        <el-button type="primary" @click="handlePickerConfirm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const router = useRouter()

const form = reactive({
  activityName: '',
  couponName: '',
  douyinName: '',
  coverImage: '',
  channel: 'unlimited',
  paymentMethod: 'headquarters',
})

interface PickerCouponItem {
  id: string
  name: string
  type: string
  amount: number
  validRange: string
}

const pickerVisible = ref(false)
const pickerSearch = ref('')
const pickerSelectedRow = ref<PickerCouponItem | null>(null)
const selectedCoupon = ref<PickerCouponItem | null>(null)
const pickerCoupons = ref<PickerCouponItem[]>([
  { id: 'C001', name: '满100减20券', type: '满减', amount: 20, validRange: '2025-07-01 至 2025-12-31' },
  { id: 'C002', name: '满200减50券', type: '满减', amount: 50, validRange: '2025-07-01 至 2025-12-31' },
  { id: 'C003', name: '9折优惠券', type: '折扣', amount: 9, validRange: '2025-08-01 至 2025-10-31' },
  { id: 'C004', name: '8.5折优惠券', type: '折扣', amount: 8.5, validRange: '2025-08-01 至 2025-10-31' },
  { id: 'C005', name: '20元无门槛券', type: '兑换', amount: 20, validRange: '2025-07-01 至 2025-09-30' },
  { id: 'C006', name: '满300减80券', type: '满减', amount: 80, validRange: '2025-07-01 至 2025-12-31' },
  { id: 'C007', name: '满500减150券', type: '满减', amount: 150, validRange: '2025-07-01 至 2025-12-31' },
  { id: 'C008', name: '8折优惠券', type: '折扣', amount: 8, validRange: '2025-08-01 至 2025-10-31' },
  { id: 'C009', name: '50元无门槛券', type: '兑换', amount: 50, validRange: '2025-07-01 至 2025-09-30' },
  { id: 'C010', name: '满1000减300券', type: '满减', amount: 300, validRange: '2025-07-01 至 2025-12-31' },
])

const filteredPickerCoupons = computed(() => {
  if (!pickerSearch.value) return pickerCoupons.value
  return pickerCoupons.value.filter(c => c.name.includes(pickerSearch.value))
})

function handleSelectCoupon() {
  pickerSelectedRow.value = null
  pickerVisible.value = true
}

function handlePickerCurrentChange(row: PickerCouponItem | null) {
  pickerSelectedRow.value = row
}

function handlePickerConfirm() {
  if (!pickerSelectedRow.value) {
    ElMessage.warning('请选择一个优惠券')
    return
  }
  selectedCoupon.value = pickerSelectedRow.value
  form.couponName = pickerSelectedRow.value.name
  ElMessage.success('已选择优惠券')
  pickerVisible.value = false
}

function handleCoverChange(file: any) {
  const reader = new FileReader()
  reader.onload = (e) => {
    form.coverImage = e.target?.result as string
  }
  reader.readAsDataURL(file.raw)
}

function handleClose() {
  router.push('/marketing/douyin-group')
}

function handleSave() {
  if (!form.activityName) {
    ElMessage.warning('请填写活动名称')
    return
  }
  ElMessage.success('保存成功')
  router.push('/marketing/douyin-group')
}

function handleSubmit() {
  if (!form.activityName) {
    ElMessage.warning('请填写活动名称')
    return
  }
  if (!form.couponName) {
    ElMessage.warning('请选择活动优惠券')
    return
  }
  if (!form.douyinName) {
    ElMessage.warning('请填写抖音团购名称')
    return
  }
  if (!form.coverImage) {
    ElMessage.warning('请上传团购封面图')
    return
  }
  ElMessage.success('提交审核成功')
  router.push('/marketing/douyin-group')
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
.form-section-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  padding-left: 10px;
  border-left: 3px solid #409eff;
  margin-bottom: 20px;
}
.form-tip {
  font-size: 12px;
  color: #909399;
  line-height: 1.6;
  margin-top: 4px;
}
.selected-coupon {
  margin-top: 8px;
}
.cover-uploader {
  display: inline-block;
}
.cover-uploader-empty {
  width: 200px;
  height: 150px;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8c939d;
  cursor: pointer;
  &:hover {
    border-color: #409EFF;
    color: #409EFF;
  }
}
.cover-preview {
  width: 200px;
  height: 150px;
  border-radius: 4px;
  overflow: hidden;
}
.radio-tip {
  font-size: 12px;
  color: #909399;
  margin-left: 4px;
}
.form-footer {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #ebeef5;
  text-align: right;
}
</style>