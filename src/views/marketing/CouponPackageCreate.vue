<template>
  <div class="page-container">
    <div class="breadcrumb-bar">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/marketing/app-center' }">应用中心</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/marketing/coupon-package' }">优惠券包</el-breadcrumb-item>
        <el-breadcrumb-item>{{ isEdit ? '编辑' : '新建' }}{{ packageTypeText }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <el-card class="form-card">
      <div class="form-section">
        <div class="section-title">基本设置</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="券包名称">
            <el-input v-model="form.name" placeholder="请输入券包名称" style="width: 400px" maxlength="30" show-word-limit />
          </el-form-item>
          <el-form-item label="券包有效期">
            <el-date-picker
              v-model="form.validityRange"
              type="daterange"
              range-separator="至"
              start-placeholder="请输入开始时间"
              end-placeholder="请输入结束时间"
              value-format="YYYY-MM-DD"
              style="width: 400px"
            />
          </el-form-item>
          <el-form-item label="券包封面图片">
            <el-upload
              class="avatar-uploader"
              action="#"
              :show-file-list="false"
              :auto-upload="false"
            >
              <div class="upload-box">
                <el-icon :size="24"><Plus /></el-icon>
                <div class="upload-text">上传图片</div>
              </div>
            </el-upload>
            <div class="form-tip">建议尺寸750*420px，支持JPG/PNG格式，大小不超过2M</div>
          </el-form-item>
          <el-form-item label="券包详情图片">
            <el-upload
              class="avatar-uploader"
              action="#"
              :show-file-list="false"
              :auto-upload="false"
            >
              <div class="upload-box">
                <el-icon :size="24"><Plus /></el-icon>
                <div class="upload-text">上传图片</div>
              </div>
            </el-upload>
            <div class="form-tip">建议宽度750px，支持JPG/PNG格式，大小不超过2M</div>
          </el-form-item>
        </el-form>
      </div>

      <el-divider />

      <div class="form-section">
        <div class="section-title">活动规则</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="领取条件">
            <el-radio-group v-model="form.receiveType">
              <el-radio value="free">免费领取</el-radio>
              <el-radio value="paid" v-if="packageType === 'paid'">付费购买</el-radio>
              <el-radio value="points">积分兑换</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.receiveType === 'paid'" label="售价">
            <el-input-number v-model="form.price" :min="0.01" :precision="2" style="width: 200px" />
            <span class="unit">元</span>
          </el-form-item>
          <el-form-item v-if="form.receiveType === 'points'" label="所需积分">
            <el-input-number v-model="form.points" :min="1" style="width: 200px" />
            <span class="unit">积分</span>
          </el-form-item>
          <el-form-item label="券包内容">
            <div class="coupon-content">
              <el-button type="primary" @click="showCouponSelect = true">选择优惠券</el-button>
              <el-table :data="form.coupons" border style="width: 100%; margin-top: 12px">
                <el-table-column type="index" label="序号" width="60" align="center" />
                <el-table-column prop="name" label="券名称" min-width="200" />
                <el-table-column prop="type" label="券类型" width="100" align="center" />
                <el-table-column prop="value" label="面值" width="100" align="right" />
                <el-table-column prop="count" label="数量" width="100" align="center">
                  <template #default="{ row, $index }">
                    <el-input-number v-model="row.count" :min="1" :max="99" size="small" />
                  </template>
                </el-table-column>
                <el-table-column label="操作" width="80" align="center">
                  <template #default="{ $index }">
                    <el-button type="danger" link size="small" @click="removeCoupon($index)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-form-item>
          <el-form-item label="发行总量">
            <el-input-number v-model="form.total" :min="1" style="width: 200px" />
            <span class="unit">份</span>
          </el-form-item>
          <el-form-item label="每人限领">
            <el-input-number v-model="form.perLimit" :min="1" :max="99" style="width: 200px" />
            <span class="unit">份</span>
          </el-form-item>
          <el-form-item label="可领取对象">
            <el-radio-group v-model="form.targetType">
              <el-radio value="all">全部会员</el-radio>
              <el-radio value="group">指定会员群组</el-radio>
              <el-radio value="level">指定会员等级</el-radio>
              <el-radio value="tag">指定会员群</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.targetType === 'group'" label="选择会员群组">
            <el-select v-model="form.targetGroups" multiple placeholder="请选择会员群组" style="width: 400px">
              <el-option label="新注册用户" value="new_users" />
              <el-option label="活跃用户" value="active_users" />
              <el-option label="沉睡用户" value="sleep_users" />
            </el-select>
          </el-form-item>
          <el-form-item v-if="form.targetType === 'level'" label="选择会员等级">
            <el-checkbox-group v-model="form.targetLevels">
              <el-checkbox value="L1">普通会员</el-checkbox>
              <el-checkbox value="L2">银卡</el-checkbox>
              <el-checkbox value="L3">金卡</el-checkbox>
              <el-checkbox value="L4">铂金</el-checkbox>
              <el-checkbox value="L5">钻石</el-checkbox>
            </el-checkbox-group>
          </el-form-item>
          <el-form-item v-if="form.targetType === 'tag'" label="选择会员群">
            <el-select v-model="form.targetTags" multiple placeholder="请选择会员标签" style="width: 400px">
              <el-option label="高价值会员" value="high_value" />
              <el-option label="价格敏感型" value="price_sensitive" />
              <el-option label="品牌忠实者" value="brand_loyal" />
            </el-select>
          </el-form-item>
          <el-form-item label="终止领取设置">
            <el-radio-group v-model="form.stopType">
              <el-radio value="any">任意一种优惠券发完即终止领取</el-radio>
              <el-radio value="all">所有优惠券发完即终止领取</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="到期回池设置">
            <div class="form-tip block-tip">开启后，券包内免费领取的优惠券到期未使用将自动回池，可再次被领取或按设置销毁（付费购买/积分兑换的券到期后直接失效，不回池）</div>
            <el-switch v-model="form.returnToPool" />
            <el-select v-if="form.returnToPool" v-model="form.poolStatus" style="width: 200px; margin-left: 12px">
              <el-option label="回池后可重新发放" value="reissue" />
              <el-option label="回池后销毁" value="destroy" />
            </el-select>
          </el-form-item>
          <el-form-item label="展示设置">
            <el-checkbox v-model="form.showCustomer">展示在顾客端领券中心</el-checkbox>
            <br />
            <el-checkbox v-model="form.showMerchant">展示在自营管理端的营销中心</el-checkbox>
          </el-form-item>
          <el-form-item label="推广设置">
            <el-checkbox v-model="form.hidePromote">隐藏本优惠券包的推广按钮</el-checkbox>
          </el-form-item>
          <el-form-item label="分享设置">
            <el-checkbox v-model="form.allowShare">允许分享给好友</el-checkbox>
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
import { Plus } from '@element-plus/icons-vue'
import { useAuditStore } from '@/stores/audit'

const route = useRoute()
const router = useRouter()
const auditStore = useAuditStore()

const packageType = ref<'free' | 'paid'>('free')
const isEdit = ref(false)

const packageTypeText = computed(() => {
  return packageType.value === 'free' ? '免费券包' : '付费券包'
})

const form = reactive({
  name: '',
  validityRange: [] as string[],
  receiveType: 'free',
  price: 9.9,
  points: 100,
  coupons: [] as { id: string; name: string; type: string; value: string; count: number }[],
  total: 1000,
  perLimit: 1,
  targetType: 'all',
  targetGroups: [] as string[],
  targetLevels: [] as string[],
  targetTags: [] as string[],
  stopType: 'any',
  returnToPool: false,
  poolStatus: 'reissue',
  showCustomer: true,
  showMerchant: false,
  hidePromote: false,
  allowShare: true,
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
      form.coupons.push({ ...c, count: 1 })
    }
  })
  showCouponSelect.value = false
}

function removeCoupon(index: number) {
  form.coupons.splice(index, 1)
}

function handleCancel() {
  router.push('/marketing/coupon-package')
}

function handleSave() {
  if (!form.name) {
    ElMessage.warning('请输入券包名称')
    return
  }
  if (form.coupons.length === 0) {
    ElMessage.warning('请至少选择一张优惠券')
    return
  }
      // 提交审核
    auditStore.submit({
      bizType: '优惠券',
      name: form.name || '未命名',
      applyer: 'admin',
      targetModule: 'CouponPackage',
      payloadData: { ...form },
    })
    ElMessage.success('已提交审核，等待审批')
  router.push('/marketing/coupon-package')
}

onMounted(() => {
  const type = route.query.type as string
  if (type === 'paid') {
    packageType.value = 'paid'
    form.receiveType = 'paid'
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
.block-tip {
  display: block;
  margin: 0 0 8px;
  padding: 8px 12px;
  background: #f5f7fa;
  border-radius: 4px;
}
.upload-box {
  width: 120px;
  height: 80px;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #8c939d;
  transition: all 0.3s;
  &:hover {
    border-color: #1890ff;
    color: #1890ff;
  }
}
.upload-text {
  font-size: 12px;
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
