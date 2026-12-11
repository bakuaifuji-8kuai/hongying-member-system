<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="支付有礼" class="page-header" @back="handleBack" />

    <div class="create-form">
      <div class="form-section">
        <div class="section-title">基本信息</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="活动名称">
            <el-input v-model="form.name" placeholder="请输入活动名称" style="width: 400px" maxlength="30" show-word-limit />
          </el-form-item>
          <el-form-item label="活动时间">
            <el-date-picker
              v-model="form.dateRange"
              type="datetimerange"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              style="width: 500px"
            />
          </el-form-item>
          <ScopePicker :model-value="scopeModel" @change="onScopeChange" />
          <el-form-item label="活动对象">
            <el-radio-group v-model="form.targetType">
              <el-radio-button label="全部会员" />
              <el-radio-button label="指定会员群组" />
              <el-radio-button label="指定会员等级" />
              <el-radio-button label="指定会员" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.targetType === '指定会员群组'" label="">
            <el-button type="primary" link>选择会员群组</el-button>
          </el-form-item>
          <el-form-item v-if="form.targetType === '指定会员等级'" label="">
            <el-checkbox-group v-model="form.memberLevels">
              <el-checkbox label="普通会员" />
              <el-checkbox label="银卡会员" />
              <el-checkbox label="金卡会员" />
              <el-checkbox label="钻石会员" />
            </el-checkbox-group>
          </el-form-item>
          <el-form-item v-if="form.targetType === '指定会员'" label="">
            <el-button type="primary" link>选择会员</el-button>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">活动规则</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="活动商品">
            <el-radio-group v-model="form.goodsScope">
              <el-radio-button label="全部商品参加" />
              <el-radio-button label="指定范围参加" />
              <el-radio-button label="指定范围不参加" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.goodsScope !== '全部商品参加'" label="">
            <el-button type="primary" link>选择商品范围</el-button>
            <span class="form-tip">已选择 {{ selectedGoodsCount }} 个商品</span>
          </el-form-item>
          <el-form-item label="活动总名额">
            <el-radio-group v-model="form.totalQuotaType">
              <el-radio label="不限" />
              <el-radio label="限活动期间前N名" />
            </el-radio-group>
            <el-input-number
              v-if="form.totalQuotaType === '限活动期间前N名'"
              v-model="form.totalQuota"
              :min="1"
              :max="999999"
              :controls="false"
              style="width: 120px; margin-left: 10px"
            />
            <span v-if="form.totalQuotaType === '限活动期间前N名'" class="unit">名</span>
          </el-form-item>
          <el-form-item label="每日活动名额">
            <el-radio-group v-model="form.dailyQuotaType">
              <el-radio label="不限" />
              <el-radio label="限每日前N名" />
            </el-radio-group>
            <el-input-number
              v-if="form.dailyQuotaType === '限每日前N名'"
              v-model="form.dailyQuota"
              :min="1"
              :max="99999"
              :controls="false"
              style="width: 120px; margin-left: 10px"
            />
            <span v-if="form.dailyQuotaType === '限每日前N名'" class="unit">名</span>
          </el-form-item>
          <el-form-item label="每人可参与次数">
            <el-radio-group v-model="form.perTimesType">
              <el-radio label="不限" />
              <el-radio label="限每人活动期间可参与N次" />
            </el-radio-group>
            <el-input-number
              v-if="form.perTimesType === '限每人活动期间可参与N次'"
              v-model="form.perTimes"
              :min="1"
              :max="999"
              :controls="false"
              style="width: 120px; margin-left: 10px"
            />
            <span v-if="form.perTimesType === '限每人活动期间可参与N次'" class="unit">次</span>
          </el-form-item>
          <el-form-item label="每人每日可参与次数">
            <el-radio-group v-model="form.dailyPerTimesType">
              <el-radio label="不限" />
              <el-radio label="限每人每日可参与N次" />
            </el-radio-group>
            <el-input-number
              v-if="form.dailyPerTimesType === '限每人每日可参与N次'"
              v-model="form.dailyPerTimes"
              :min="1"
              :max="99"
              :controls="false"
              style="width: 120px; margin-left: 10px"
            />
            <span v-if="form.dailyPerTimesType === '限每人每日可参与N次'" class="unit">次</span>
          </el-form-item>
          <el-form-item label="消费渠道">
            <el-checkbox-group v-model="form.consumeChannels">
              <el-checkbox label="在线商城" />
              <el-checkbox label="线下POS" />
              <el-checkbox label="小程序收银" />
              <el-checkbox label="拍小票积分" />
              <el-checkbox label="快速积分" />
            </el-checkbox-group>
          </el-form-item>
          <el-form-item label="赠送规则">
            <el-radio-group v-model="form.giftRuleType">
              <el-radio label="按消费金额" />
              <el-radio label="按商品件数" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="">
            <el-radio-group v-model="form.giftMode">
              <el-radio label="循环赠送" />
              <el-radio label="阶梯赠送" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="礼品设置">
            <el-button type="primary" link @click="giftDialogVisible = true">设置礼品</el-button>
            <span class="form-tip">已设置 {{ giftList.length }} 个礼品</span>
          </el-form-item>
          <el-form-item label="终止赠送设置">
            <el-radio-group v-model="form.stopGiftType">
              <el-radio label="任意一种优惠券发完即终止" />
              <el-radio label="所有优惠券发完即终止" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="退货时是否回收">
            <el-radio-group v-model="form.returnRecycle">
              <el-radio label="回收" />
              <el-radio label="不回收" />
            </el-radio-group>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">提交审核</el-button>
        <el-button @click="handleBack">取消</el-button>
      </div>
    </div>

    <el-dialog v-model="storeDialogVisible" title="选择门店" width="600px">
      <el-tree
        :data="storeTree"
        show-checkbox
        node-key="id"
        :default-checked-keys="selectedStores"
        ref="storeTreeRef"
      />
      <template #footer>
        <el-button @click="storeDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmStores">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="giftDialogVisible" title="礼品设置" width="720px">
      <el-table :data="giftList" border>
        <el-table-column prop="giftName" label="礼品名称" min-width="180" />
        <el-table-column prop="giftType" label="礼品类型" width="120" />
        <el-table-column prop="threshold" label="门槛" width="160" />
        <el-table-column prop="count" label="数量" width="100" align="center" />
        <el-table-column label="操作" width="100" align="center">
          <template #default="{ $index }">
            <el-button type="danger" link size="small" @click="handleRemoveGift($index)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div style="margin-top: 16px; text-align: center">
        <el-button type="primary" plain @click="handleAddGift">添加礼品</el-button>
      </div>
      <template #footer>
        <el-button @click="giftDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmGifts">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft } from '@element-plus/icons-vue'
import { useAuditStore } from '@/stores/audit'

import ScopePicker from '@/components/business/ScopePicker.vue'
const router = useRouter()
const auditStore = useAuditStore()

const saving = ref(false)
const storeDialogVisible = ref(false)
const giftDialogVisible = ref(false)
const storeTreeRef = ref()
const selectedStores = ref<number[]>([])
const selectedGoodsCount = ref(0)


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
  if (form.businessType !== undefined) form.businessType = val.businessType
  if (form.commercialIds !== undefined) form.commercialIds = val.commercialIds
  if (form.shopType !== undefined) form.shopType = val.shopType
  if (form.selectedShops !== undefined) form.selectedShops = val.selectedShops
}

const form = reactive({
  name: '',
  dateRange: [] as string[],

  businessType: '购百',
  commercialIds: [] as string[],
  shopType: '全部店铺',
  selectedShops: [] as string[],

  targetType: '全部会员',
  memberLevels: [] as string[],
  goodsScope: '全部商品参加',
  totalQuotaType: '不限',
  totalQuota: 100,
  dailyQuotaType: '不限',
  dailyQuota: 50,
  perTimesType: '不限',
  perTimes: 1,
  dailyPerTimesType: '不限',
  dailyPerTimes: 1,
  consumeChannels: ['在线商城'] as string[],
  giftRuleType: '按消费金额',
  giftMode: '循环赠送',
  stopGiftType: '任意一种优惠券发完即终止',
  returnRecycle: '回收',
})

const storeTree = ref([
  { id: 1, label: '洋湖水街-瑞幸咖啡', children: [] },
  { id: 2, label: '洋湖水街-麦当劳', children: [] },
  { id: 3, label: '洋湖水街-罗森', children: [] },
])

const giftList = ref<any[]>([
  { giftName: '10元无门槛商品券', giftType: '优惠券', threshold: '满100元', count: 1 },
  { giftName: '20元满200减商品券', giftType: '优惠券', threshold: '满200元', count: 1 },
])

function handleBack() {
  router.back()
}

function handleConfirmStores() {
  const nodes = storeTreeRef.value.getCheckedNodes()
  selectedStores.value = nodes.map((n: any) => n.id)
  storeDialogVisible.value = false
}

function handleAddGift() {
  giftList.value.push({ giftName: '新礼品', giftType: '优惠券', threshold: '满100元', count: 1 })
}

function handleRemoveGift(index: number) {
  giftList.value.splice(index, 1)
}

function handleConfirmGifts() {
  giftDialogVisible.value = false
}

function handleSave() {
  if (!form.name) {
    ElMessage.warning('请输入活动名称')
    return
  }
  saving.value = true
  setTimeout(() => {
    saving.value = false
        // 提交审核
    auditStore.submit({
      bizType: '支付有礼',
      name: form.name || '未命名',
      applyer: 'admin',
      targetModule: 'PayGift',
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
