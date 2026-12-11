<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="完善资料有礼" class="page-header" @back="handleBack" />

    <div class="create-form">
      <div class="form-section">
        <div class="section-title">基本信息</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="活动名称" required>
            <el-input v-model="form.name" placeholder="请输入活动名称" style="width: 400px" maxlength="30" show-word-limit />
          </el-form-item>
          <el-form-item label="活动时间" required>
            <el-date-picker
              v-model="form.activityTime"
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
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="完善资料项" required>
            <div class="info-items">
              <el-checkbox-group v-model="form.infoItems">
                <el-checkbox label="手机号">手机号</el-checkbox>
                <el-checkbox label="性别">性别</el-checkbox>
                <el-checkbox label="生日">生日</el-checkbox>
                <el-checkbox label="地址">地址</el-checkbox>
                <el-checkbox label="邮箱">邮箱</el-checkbox>
                <el-checkbox label="职业">职业</el-checkbox>
                <el-checkbox label="兴趣爱好">兴趣爱好</el-checkbox>
                <el-checkbox label="收入水平">收入水平</el-checkbox>
                <el-checkbox label="婚姻状况">婚姻状况</el-checkbox>
                <el-checkbox label="学历">学历</el-checkbox>
              </el-checkbox-group>
            </div>
            <div class="form-tip">选择需要用户完善的资料项，完善全部选中项后可领取奖励</div>
          </el-form-item>

          <el-form-item label="奖励设置" required>
            <div class="reward-list">
              <div class="reward-item" v-for="(item, index) in form.rewardList" :key="index">
                <el-select v-model="item.type" size="default" style="width: 140px">
                  <el-option label="积分" value="积分" />
                  <el-option label="优惠券" value="优惠券" />
                  <el-option label="余额" value="余额" />
                </el-select>
                <el-input-number v-if="item.type === '积分'" v-model="item.points" :min="1" :max="99999" :controls="false" style="width: 160px; margin-left: 12px" />
                <span v-if="item.type === '积分'" class="unit">积分</span>
                <el-select v-if="item.type === '优惠券'" v-model="item.couponId" placeholder="选择优惠券" style="width: 240px; margin-left: 12px">
                  <el-option label="10元无门槛券" value="1" />
                  <el-option label="20元满100减券" value="2" />
                  <el-option label="50元满200减券" value="3" />
                </el-select>
                <el-input-number v-if="item.type === '优惠券'" v-model="item.couponNum" :min="1" :max="99" :controls="false" style="width: 100px; margin-left: 12px" />
                <span v-if="item.type === '优惠券'" class="unit">张</span>
                <el-input-number v-if="item.type === '余额'" v-model="item.balance" :min="1" :max="99999" :controls="false" style="width: 160px; margin-left: 12px" />
                <span v-if="item.type === '余额'" class="unit">元</span>
                <el-button v-if="form.rewardList.length > 1" type="danger" link style="margin-left: 12px" @click="form.rewardList.splice(index, 1)">删除</el-button>
              </div>
            </div>
            <el-button type="primary" plain style="margin-top: 12px" @click="handleAddReward">
              <el-icon><Plus /></el-icon>添加奖励
            </el-button>
          </el-form-item>

          <el-form-item label="每人限领" required>
            <el-radio-group v-model="form.limitType">
              <el-radio value="1">限领1次</el-radio>
              <el-radio value="custom">自定义次数</el-radio>
            </el-radio-group>
            <el-input-number v-if="form.limitType === 'custom'" v-model="form.limitCount" :min="1" :max="999" :controls="false" style="width: 120px; margin-left: 12px" />
            <span v-if="form.limitType === 'custom'" class="unit">次</span>
          </el-form-item>

          <el-form-item label="活动描述">
            <el-input
              v-model="form.description"
              type="textarea"
              :rows="4"
              placeholder="请输入活动描述，该文案在顾客端活动详情页展示"
              style="width: 500px"
              maxlength="200"
              show-word-limit
            />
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
  form.storeType = (val.shopType === '全部店铺' ? '全部门店' : '指定门店')
  form.selectedShops = val.selectedShops
}

const form = reactive({
  name: '',
  activityTime: [] as string[],
  businessType: [] as number[],
  commercialIds: [] as string[],
  storeType: '全部门店',
  selectedShops: [] as string[],
  targetType: '全部会员',
  memberLevels: [] as string[],
  infoItems: [] as string[],
  rewardList: [
    { type: '积分', points: 100, couponId: '', couponNum: 1, balance: 0 }
  ] as Array<{ type: string; points: number; couponId: string; couponNum: number; balance: number }>,
  limitType: '1',
  limitCount: 1,
  description: '',
})

function handleBack() {
  router.back()
}

function handleAddReward() {
  form.rewardList.push({ type: '积分', points: 100, couponId: '', couponNum: 1, balance: 0 })
}

function validate(): boolean {
  if (!form.name) {
    ElMessage.warning('请输入活动名称')
    return false
  }
  if (!form.activityTime || form.activityTime.length !== 2) {
    ElMessage.warning('请选择活动时间')
    return false
  }
  if (!form.businessType) {
    ElMessage.warning('请选择活动业态')
    return false
  }
  if (form.infoItems.length === 0) {
    ElMessage.warning('请至少选择一个完善资料项')
    return false
  }
  if (form.rewardList.length === 0) {
    ElMessage.warning('请至少添加一项奖励')
    return false
  }
  for (const item of form.rewardList) {
    if (item.type === '积分' && (!item.points || item.points <= 0)) {
      ElMessage.warning('请填写正确的积分奖励数量')
      return false
    }
    if (item.type === '优惠券' && !item.couponId) {
      ElMessage.warning('请选择优惠券')
      return false
    }
    if (item.type === '余额' && (!item.balance || item.balance <= 0)) {
      ElMessage.warning('请填写正确的余额奖励数量')
      return false
    }
  }
  return true
}

function handleSave() {
  if (!validate()) return
  saving.value = true
  setTimeout(() => {
    saving.value = false
        // 提交审核
    auditStore.submit({
      bizType: '拉新活动',
      name: form.name || '未命名',
      applyer: 'admin',
      targetModule: 'PerfectInfoGift',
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
.info-items {
  :deep(.el-checkbox) {
    margin-right: 20px;
    margin-bottom: 12px;
  }
}
.reward-list {
  width: 100%;
}
.reward-item {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
  &:last-child {
    margin-bottom: 0;
  }
}
.unit {
  margin-left: 6px;
  color: #606266;
}
.form-tip {
  margin-left: 10px;
  font-size: 12px;
  color: #909399;
  display: block;
  margin-top: 6px;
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
