<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="邀请有礼" class="page-header" @back="handleBack" />

    <div class="create-form">
      <div class="form-section">
        <div class="section-title">基本信息</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="活动名称">
            <el-input v-model="form.name" placeholder="活动名称在顾客端显示" style="width: 400px" maxlength="30" show-word-limit />
          </el-form-item>
          <el-form-item label="活动时间">
            <el-date-picker
              v-model="form.activityRange"
              type="datetimerange"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              style="width: 500px"
            />
          </el-form-item>
          <el-form-item label="活动页面图片">
            <el-radio-group v-model="form.imageType">
              <el-radio-button label="无图片样式" />
              <el-radio-button label="系统默认图片" />
              <el-radio-button label="自定义图片" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.imageType === '自定义图片'" label="">
            <el-upload class="activity-image-upload" action="#" :auto-upload="false" :show-file-list="false">
              <div v-if="form.image" class="image-preview">
                <img :src="form.image" />
              </div>
              <div v-else class="upload-placeholder">
                <el-icon :size="28"><Plus /></el-icon>
                <p>上传图片</p>
              </div>
            </el-upload>
            <div class="upload-tip">建议尺寸 750*420px，支持 JPG/PNG，大小不超过 2M</div>
          </el-form-item>
          <el-form-item label="活动预告设置">
            <el-radio-group v-model="form.previewType">
              <el-radio-button label="发布成功后预告" />
              <el-radio-button label="活动开始前N小时预告" />
              <el-radio-button label="不预告" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.previewType === '活动开始前N小时预告'" label="">
            <el-input-number v-model="form.previewHours" :min="1" :max="720" :controls="false" style="width: 120px" />
            <span class="unit">小时</span>
          </el-form-item>
          <ScopePicker :model-value="scopeModel" @change="onScopeChange" />
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">活动规则</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="邀请奖励设置">
            <div class="reward-subtitle">邀请人奖励</div>
            <div class="reward-block">
              <el-radio-group v-model="form.inviterRewardType">
                <el-radio value="coupon">优惠券</el-radio>
                <el-radio value="point">积分</el-radio>
                <el-radio value="balance">余额</el-radio>
              </el-radio-group>
              <div class="reward-config">
                <template v-if="form.inviterRewardType === 'coupon'">
                  <el-button type="primary" link size="small" @click="openCouponDialog('inviter')">选择优惠券</el-button>
                  <el-tag v-if="form.inviterCoupon" type="warning" closable @close="form.inviterCoupon = null" style="margin-left: 8px">
                    {{ form.inviterCoupon.name }}
                  </el-tag>
                </template>
                <template v-else-if="form.inviterRewardType === 'point'">
                  <el-input-number v-model="form.inviterPoint" :min="1" :max="99999" :controls="false" style="width: 120px" />
                  <span class="unit">积分/人</span>
                </template>
                <template v-else>
                  <el-input-number v-model="form.inviterBalance" :min="0.01" :precision="2" :controls="false" style="width: 120px" />
                  <span class="unit">元/人</span>
                </template>
              </div>
            </div>
          </el-form-item>
          <el-form-item label="">
            <div class="reward-subtitle">被邀请人奖励</div>
            <div class="reward-block">
              <el-radio-group v-model="form.inviteeRewardType">
                <el-radio value="coupon">优惠券</el-radio>
                <el-radio value="point">积分</el-radio>
                <el-radio value="balance">余额</el-radio>
              </el-radio-group>
              <div class="reward-config">
                <template v-if="form.inviteeRewardType === 'coupon'">
                  <el-button type="primary" link size="small" @click="openCouponDialog('invitee')">选择优惠券</el-button>
                  <el-tag v-if="form.inviteeCoupon" type="warning" closable @close="form.inviteeCoupon = null" style="margin-left: 8px">
                    {{ form.inviteeCoupon.name }}
                  </el-tag>
                </template>
                <template v-else-if="form.inviteeRewardType === 'point'">
                  <el-input-number v-model="form.inviteePoint" :min="1" :max="99999" :controls="false" style="width: 120px" />
                  <span class="unit">积分</span>
                </template>
                <template v-else>
                  <el-input-number v-model="form.inviteeBalance" :min="0.01" :precision="2" :controls="false" style="width: 120px" />
                  <span class="unit">元</span>
                </template>
              </div>
            </div>
          </el-form-item>
          <el-form-item label="邀请成功条件">
            <el-radio-group v-model="form.successCondition">
              <el-radio-button label="注册成功" />
              <el-radio-button label="首次下单" />
              <el-radio-button label="完善资料" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="每人每日邀请上限">
            <el-input-number v-model="form.dailyInviteLimit" :min="0" :max="9999" :controls="false" style="width: 120px" />
            <span class="form-tip">0表示不限</span>
          </el-form-item>
          <el-form-item label="活动结束倒计时">
            <el-radio-group v-model="form.countdownEnable">
              <el-radio-button label="开启" />
              <el-radio-button label="关闭" />
            </el-radio-group>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">保存</el-button>
        <el-button @click="handleBack">取消</el-button>
      </div>
    </div>

    <el-dialog v-model="couponDialogVisible" title="选择优惠券" width="720px">
      <el-table
        :data="couponOptions"
        border
        stripe
        highlight-current-row
        @current-change="handleCouponCurrentChange"
        style="width: 100%"
      >
        <el-table-column prop="id" label="券ID" width="100" align="center" />
        <el-table-column prop="name" label="优惠券名称" min-width="200" />
        <el-table-column prop="amount" label="面额(元)" width="120" align="center" />
        <el-table-column prop="validity" label="有效期" width="160" align="center" />
      </el-table>
      <template #footer>
        <el-button @click="couponDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmCoupon">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Plus } from '@element-plus/icons-vue'

import ScopePicker from '@/components/business/ScopePicker.vue'
const router = useRouter()

const saving = ref(false)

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
  form.shopType = val.shopType
  form.selectedShops = val.selectedShops
}

interface CouponItem {
  id: string
  name: string
  amount: number
  validity: string
}

const form = reactive({
  name: '',
  activityRange: [] as any[],
  imageType: '系统默认图片',
  image: '',
  previewType: '发布成功后预告',
  previewHours: 24,
  businessType: [] as number[],
  commercialIds: [] as string[],
  shopType: '全部店铺',
  selectedShops: [] as string[],
  inviterRewardType: 'point' as 'coupon' | 'point' | 'balance',
  inviterPoint: 50,
  inviterCoupon: null as CouponItem | null,
  inviterBalance: 5,
  inviteeRewardType: 'point' as 'coupon' | 'point' | 'balance',
  inviteePoint: 20,
  inviteeCoupon: null as CouponItem | null,
  inviteeBalance: 2,
  successCondition: '注册成功',
  dailyInviteLimit: 50,
  countdownEnable: '开启',
})

const couponDialogVisible = ref(false)
const couponTarget = ref<'inviter' | 'invitee'>('inviter')
const tempCoupon = ref<CouponItem | null>(null)
const couponOptions = ref<CouponItem[]>([
  { id: 'C001', name: '新人立减10元券', amount: 10, validity: '2026-12-31' },
  { id: 'C002', name: '满200减30券', amount: 30, validity: '2026-09-30' },
  { id: 'C003', name: '会员专属50元券', amount: 50, validity: '2026-08-31' },
  { id: 'C004', name: '美妆品类满减券', amount: 20, validity: '2026-10-31' },
])

function handleBack() {
  router.back()
}

function openCouponDialog(target: 'inviter' | 'invitee') {
  couponTarget.value = target
  tempCoupon.value = target === 'inviter' ? form.inviterCoupon : form.inviteeCoupon
  couponDialogVisible.value = true
}

function handleCouponCurrentChange(row: CouponItem | null) {
  tempCoupon.value = row
}

function confirmCoupon() {
  if (!tempCoupon.value) {
    ElMessage.warning('请选择一张优惠券')
    return
  }
  if (couponTarget.value === 'inviter') {
    form.inviterCoupon = { ...tempCoupon.value }
  } else {
    form.inviteeCoupon = { ...tempCoupon.value }
  }
  couponDialogVisible.value = false
  ElMessage.success('优惠券已选择')
}

function handleSave() {
  if (!form.name) {
    ElMessage.warning('请输入活动名称')
    return
  }
  if (!form.activityRange || form.activityRange.length === 0) {
    ElMessage.warning('请选择活动时间')
    return
  }
  saving.value = true
  setTimeout(() => {
    saving.value = false
    ElMessage.success('保存成功')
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
.reward-subtitle {
  font-size: 14px;
  font-weight: 500;
  color: #606266;
  margin-bottom: 10px;
}
.reward-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-left: 8px;
}
.reward-config {
  display: flex;
  align-items: center;
  padding-left: 8px;
}
.activity-image-upload {
  .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    width: 200px;
    height: 112px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    &:hover { border-color: #409EFF; }
  }
}
.image-preview {
  width: 100%;
  height: 100%;
  img { width: 100%; height: 100%; object-fit: cover; }
}
.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8c939d;
  font-size: 12px;
  p { margin: 4px 0 0; }
}
.upload-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 6px;
}
.unit {
  margin-left: 6px;
  color: #606266;
}
.form-tip {
  margin-left: 10px;
  font-size: 12px;
  color: #909399;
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
