<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="运费券" class="page-header" @back="handleBack" />

    <div class="create-form">
      <div class="form-section">
        <div class="section-title">基本设置</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="券名称">
            <el-input v-model="form.name" placeholder="券名称在顾客端显示" style="width: 400px" maxlength="30" show-word-limit />
          </el-form-item>
          <el-form-item label="券图片">
            <el-upload class="coupon-image-upload" action="#" :auto-upload="false" :show-file-list="false">
              <div v-if="form.image" class="image-preview">
                <img :src="form.image" />
              </div>
              <div v-else class="upload-placeholder">
                <el-icon :size="28"><Plus /></el-icon>
                <p>上传图片</p>
              </div>
            </el-upload>
            <div class="upload-tip">建议尺寸 240*150px，支持 JPG/PNG，大小不超过 2M</div>
          </el-form-item>
          <el-form-item label="使用有效期">
            <el-radio-group v-model="form.validityType">
              <el-radio-button label="指定时间段内有效" />
              <el-radio-button label="长期有效" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.validityType === '指定时间段内有效'" label="">
            <el-date-picker
              v-model="form.validityRange"
              type="datetimerange"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              style="width: 500px"
            />
          </el-form-item>
          <el-form-item label="可用券时间">
            <el-radio-group v-model="form.availableType">
              <el-radio value="immediateEnd">领券后立即生效，在有效期结束前可用</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="">
            <el-radio-group v-model="form.availableType">
              <el-radio value="immediateDays">
                领券后立即生效，有效期
                <el-input-number v-model="form.availableDays1" :min="1" :max="365" :controls="false" style="width: 100px" />
                天
              </el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="">
            <el-radio-group v-model="form.availableType">
              <el-radio value="delayEnd">
                领券
                <el-input-number v-model="form.availableDelayDays" :min="1" :max="7" :controls="false" style="width: 80px" />
                天后生效，在有效期结束前可用
              </el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="">
            <el-radio-group v-model="form.availableType">
              <el-radio value="delayDays">
                领券
                <el-input-number v-model="form.availableDelayDays2" :min="1" :max="7" :controls="false" style="width: 80px" />
                天后生效，有效期
                <el-input-number v-model="form.availableDays2" :min="1" :max="365" :controls="false" style="width: 100px" />
                天
              </el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="运费优惠类型">
            <el-radio-group v-model="form.freightType">
              <el-radio-button label="满N元免运费" />
              <el-radio-button label="固定减免N元" />
              <el-radio-button label="折扣" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.freightType === '满N元免运费'" label="">
            <span class="form-tip">订单满</span>
            <el-input-number v-model="form.freightThreshold" :min="0" :max="99999" :controls="false" style="width: 120px" />
            <span class="unit">元，免运费</span>
          </el-form-item>
          <el-form-item v-if="form.freightType === '固定减免N元'" label="">
            <span class="form-tip">运费减免</span>
            <el-input-number v-model="form.freightReduce" :min="0" :max="9999" :controls="false" style="width: 120px" />
            <span class="unit">元</span>
          </el-form-item>
          <el-form-item v-if="form.freightType === '折扣'" label="">
            <span class="form-tip">运费打</span>
            <el-input-number v-model="form.freightDiscount" :min="1" :max="9.9" :precision="1" :controls="false" style="width: 120px" />
            <span class="unit">折</span>
          </el-form-item>
          <ScopePicker :model-value="scopeModel" @change="onScopeChange" />
          <el-form-item label="使用规则">
            <el-input
              v-model="form.usageRule"
              type="textarea"
              :rows="4"
              placeholder="该文案在顾客端优惠券详情页展示，建议填写优惠券的具体使用信息"
              style="width: 500px"
              maxlength="200"
              show-word-limit
            />
          </el-form-item>
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">推广和使用规则</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="可领取对象">
            <el-radio-group v-model="form.receiveTarget">
              <el-radio-button label="全部会员" />
              <el-radio-button label="指定会员群组" />
              <el-radio-button label="指定会员等级" />
              <el-radio-button label="指定会员" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.receiveTarget === '指定会员群组'" label="">
            <el-button type="primary" link>选择会员群组</el-button>
          </el-form-item>
          <el-form-item v-if="form.receiveTarget === '指定会员等级'" label="">
            <el-checkbox-group>
              <el-checkbox label="普通会员" />
              <el-checkbox label="银卡会员" />
              <el-checkbox label="金卡会员" />
              <el-checkbox label="钻石会员" />
            </el-checkbox-group>
          </el-form-item>
          <el-form-item v-if="form.receiveTarget === '指定会员'" label="">
            <el-button type="primary" link>选择会员</el-button>
          </el-form-item>
          <el-form-item label="发行总量">
            <el-input-number v-model="form.totalStock" :min="0" :max="9999999" :controls="false" style="width: 160px" />
            <span class="form-tip">0表示不限量</span>
          </el-form-item>
          <el-form-item label="每人限领">
            <el-radio-group v-model="form.perLimitType">
              <el-radio-button label="全部会员统一限制" />
              <el-radio-button label="按会员等级限制" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.perLimitType === '全部会员统一限制'" label="">
            <el-input-number v-model="form.perLimit" :min="0" :max="999" :controls="false" style="width: 120px" />
            <span class="unit">张</span>
          </el-form-item>
          <el-form-item label="单日限制">
            <div class="daily-limit-row">
              <el-checkbox v-model="form.dailyStockEnable">
                每日限制发行
                <el-input-number v-model="form.dailyStock" :min="0" :max="99999" :controls="false" style="width: 100px" />
                张
              </el-checkbox>
            </div>
            <div class="daily-limit-row">
              <el-checkbox v-model="form.dailyPerLimitEnable">
                每人每日限领
                <el-input-number v-model="form.dailyPerLimit" :min="0" :max="99" :controls="false" style="width: 100px" />
                张
              </el-checkbox>
            </div>
          </el-form-item>
          <el-form-item label="领取条件">
            <el-radio-group v-model="form.receiveCondition">
              <el-radio-button label="免费领取" />
              <el-radio-button label="花钱购买" />
              <el-radio-button label="积分兑换" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.receiveCondition === '花钱购买'" label="">
            <el-input-number v-model="form.buyPrice" :min="0" :max="99999" :controls="false" style="width: 120px" />
            <span class="unit">元</span>
          </el-form-item>
          <el-form-item v-if="form.receiveCondition === '积分兑换'" label="">
            <el-input-number v-model="form.exchangePoint" :min="0" :max="999999" :controls="false" style="width: 120px" />
            <span class="unit">积分</span>
          </el-form-item>
          <el-form-item label="领券有效期">
            <el-radio-group v-model="form.receiveValidityType">
              <el-radio-button label="与使用有效期一致" />
              <el-radio-button label="自定义" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.receiveValidityType === '自定义'" label="">
            <el-date-picker
              v-model="form.receiveValidityRange"
              type="datetimerange"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              style="width: 500px"
            />
          </el-form-item>
          <el-form-item label="可领券时间">
            <el-radio-group v-model="form.canReceiveTimeType">
              <el-radio value="any">领券有效期内，任意时间可领</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="">
            <el-radio-group v-model="form.canReceiveTimeType">
              <el-radio value="regular">
                领券有效期内，规则日期可领
                <el-button type="primary" link>设置</el-button>
              </el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="">
            <el-radio-group v-model="form.canReceiveTimeType">
              <el-radio value="irregular">
                领券有效期内，不规则日期可领
                <el-button type="primary" link>设置</el-button>
              </el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="预告设置">
            <el-checkbox v-model="form.previewEnable">
              开启预告，开始预告时间
              <el-date-picker v-model="form.previewStartTime" type="datetime" placeholder="选择时间" style="width: 220px; margin-left: 10px" />
            </el-checkbox>
          </el-form-item>
          <el-form-item label="到期回池设置">
            <div class="form-tip block-tip">开启后，免费领取的优惠券到期未使用将自动回池，可再次被领取或按设置销毁（付费购买/积分兑换的券到期后直接失效，不回池）</div>
            <el-switch v-model="form.returnToPool" />
            <el-select v-if="form.returnToPool" v-model="form.poolStatus" style="width: 200px; margin-left: 12px">
              <el-option label="回池后可重新发放" value="reissue" />
              <el-option label="回池后销毁" value="destroy" />
            </el-select>
          </el-form-item>
          <el-form-item label="已领取数量展示">
            <el-checkbox v-model="form.showReceivedCount">顾客端优惠券详情页展示已领取数量</el-checkbox>
          </el-form-item>
          <el-form-item label="推广设置">
            <el-checkbox v-model="form.hidePromotion">隐藏优惠券的推广按钮</el-checkbox>
          </el-form-item>
          <el-form-item label="分享设置">
            <el-checkbox v-model="form.allowShare">允许分享给好友</el-checkbox>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">提交审核</el-button>
        <el-button @click="handleBack">取消</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Plus } from '@element-plus/icons-vue'
import { useAuditStore } from '@/stores/audit'

import ScopePicker from '@/components/business/ScopePicker.vue'
const router = useRouter()
const auditStore = useAuditStore()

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

const form = reactive({
  name: '',
  image: '',
  validityType: '指定时间段内有效',
  validityRange: [],
  availableType: 'immediateEnd',
  availableDays1: 7,
  availableDelayDays: 1,
  availableDelayDays2: 1,
  availableDays2: 7,
  freightType: '满N元免运费',
  freightThreshold: 99,
  freightReduce: 5,
  freightDiscount: 8,
  businessType: [] as number[],
  commercialIds: [] as string[],
  shopType: '全部店铺',
  selectedShops: [] as string[],
  usageRule: '',
  receiveTarget: '全部会员',
  totalStock: 0,
  perLimitType: '全部会员统一限制',
  perLimit: 1,
  dailyStockEnable: false,
  dailyStock: 100,
  dailyPerLimitEnable: false,
  dailyPerLimit: 1,
  receiveCondition: '免费领取',
  buyPrice: 0,
  exchangePoint: 100,
  receiveValidityType: '与使用有效期一致',
  receiveValidityRange: [],
  canReceiveTimeType: 'any',
  previewEnable: false,
  previewStartTime: '',
  returnToPool: false,
  poolStatus: 'reissue',
  showReceivedCount: false,
  hidePromotion: false,
  allowShare: false,
})

function handleBack() {
  router.back()
}

function handleSave() {
  if (!form.name) {
    ElMessage.warning('请输入券名称')
    return
  }
  saving.value = true
  setTimeout(() => {
    saving.value = false
        // 提交审核
    auditStore.submit({
      bizType: '优惠券',
      name: form.name || '未命名',
      applyer: 'admin',
      targetModule: 'FreightCoupon',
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
.coupon-image-upload {
  .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    width: 120px;
    height: 75px;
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
.block-tip {
  display: block;
  margin-left: 0;
  margin-bottom: 8px;
  padding: 8px 12px;
  background: #f5f7fa;
  border-radius: 4px;
  line-height: 1.6;
}
.daily-limit-row {
  margin-bottom: 8px;
  &:last-child { margin-bottom: 0; }
}
.public-tip {
  font-size: 12px;
  color: #909399;
  margin-bottom: 10px;
  padding: 8px 12px;
  background: #f5f7fa;
  border-radius: 4px;
  line-height: 1.6;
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
