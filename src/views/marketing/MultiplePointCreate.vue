<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="多倍积分" class="page-header" @back="handleBack" />

    <div class="create-form">
      <div class="form-section">
        <div class="section-title">基本信息</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="活动名称">
            <el-input v-model="form.name" placeholder="请输入活动名称" style="width: 400px" maxlength="30" show-word-limit />
          </el-form-item>
          <el-form-item label="活动时间">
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
          <el-form-item label="活动商品">
            <el-radio-group v-model="form.goodsScopeType">
              <el-radio-button label="全部商品参加" />
              <el-radio-button label="指定范围参加" />
              <el-radio-button label="指定范围不参加" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.goodsScopeType !== '全部商品参加'" label="">
            <el-button type="primary" link>选择商品范围</el-button>
            <span class="form-tip">已选择 0 个商品分类</span>
          </el-form-item>
          <el-form-item label="积分倍数">
            <el-radio-group v-model="form.pointMultiple">
              <el-radio-button :value="2">2倍</el-radio-button>
              <el-radio-button :value="3">3倍</el-radio-button>
              <el-radio-button :value="5">5倍</el-radio-button>
              <el-radio-button :value="10">10倍</el-radio-button>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="每人每日积分上限">
            <el-input-number v-model="form.dailyPointLimit" :min="0" :max="999999" :controls="false" style="width: 160px" />
            <span class="form-tip">0表示不限制</span>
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
const storeTreeRef = ref()
const selectedStores = ref<number[]>([])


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
  activityTime: [],

  businessType: '购百',
  commercialIds: [] as string[],
  shopType: '全部店铺',
  selectedShops: [] as string[],

  targetType: '全部会员',
  memberLevels: [] as string[],
  goodsScopeType: '全部商品参加',
  pointMultiple: 2,
  dailyPointLimit: 0,
  consumeChannels: ['在线商城', '线下POS'] as string[],
})

const storeTree = ref([
  { id: 1, label: '洋湖水街-瑞幸咖啡', children: [] },
  { id: 2, label: '洋湖水街-麦当劳', children: [] },
  { id: 3, label: '洋湖水街-罗森', children: [] },
])

function handleBack() {
  router.back()
}

function handleConfirmStores() {
  const nodes = storeTreeRef.value.getCheckedNodes()
  selectedStores.value = nodes.map((n: any) => n.id)
  storeDialogVisible.value = false
}

function handleSave() {
  if (!form.name) {
    ElMessage.warning('请输入活动名称')
    return
  }
  if (!form.activityTime || form.activityTime.length !== 2) {
    ElMessage.warning('请选择活动时间')
    return
  }
  if (form.consumeChannels.length === 0) {
    ElMessage.warning('请至少选择一个消费渠道')
    return
  }
  saving.value = true
  setTimeout(() => {
    saving.value = false
        // 提交审核
    auditStore.submit({
      bizType: '积分活动',
      name: form.name || '未命名',
      applyer: 'admin',
      targetModule: 'MultiplePoint',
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
