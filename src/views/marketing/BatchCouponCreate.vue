<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="批量发券" class="page-header" @back="handleBack" />

    <div class="create-form">
      <div class="form-section">
        <div class="section-title">基本信息</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="活动名称">
            <el-input v-model="form.activityName" placeholder="请输入活动名称" style="width: 400px" maxlength="30" show-word-limit />
          </el-form-item>
          <el-form-item label="活动类型">
            <el-radio-group v-model="form.activityType">
              <el-radio-button label="活动发券" />
              <el-radio-button label="客诉补偿" />
            </el-radio-group>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">活动规则</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="发行总量">
            <el-input-number v-model="form.totalCount" :min="0" :max="9999999" :controls="false" style="width: 160px" />
            <span class="unit">张</span>
            <span class="form-tip">0表示不限量</span>
          </el-form-item>
          <el-form-item label="活动对象">
            <el-radio-group v-model="form.targetType">
              <el-radio-button label="指定会员" />
              <el-radio-button label="指定会员群组" />
              <el-radio-button label="指定会员等级" />
              <el-radio-button label="指定用户" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.targetType === '指定会员'" label="">
            <el-button type="primary" link>选择会员</el-button>
          </el-form-item>
          <el-form-item v-if="form.targetType === '指定会员群组'" label="">
            <el-button type="primary" link>选择会员群组</el-button>
          </el-form-item>
          <el-form-item v-if="form.targetType === '指定会员等级'" label="">
            <el-checkbox-group v-model="form.memberLevels">
              <el-checkbox label="普通会员" />
              <el-checkbox label="银卡会员" />
              <el-checkbox label="金卡会员" />
              <el-checkbox label="铂金会员" />
              <el-checkbox label="钻石会员" />
            </el-checkbox-group>
          </el-form-item>
          <el-form-item v-if="form.targetType === '指定用户'" label="">
            <el-button type="primary" link>选择用户</el-button>
          </el-form-item>
          <el-form-item label="活动内容">
            <el-button type="primary" link @click="couponDialogVisible = true">选择优惠券</el-button>
            <span v-if="form.couponName" class="selected-coupon">已选择：{{ form.couponName }}</span>
          </el-form-item>
          <el-form-item label="优惠券到账通知">
            <el-radio-group v-model="form.notifyType">
              <el-radio-button label="不通知" />
              <el-radio-button label="短信通知" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="发券方式">
            <el-radio-group v-model="form.sendType">
              <el-radio-button label="发布后立即发券" />
              <el-radio-button label="定时发券" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.sendType === '定时发券'" label="发券时间">
            <el-date-picker
              v-model="form.sendTime"
              type="datetime"
              placeholder="选择发券时间"
              value-format="YYYY-MM-DD HH:mm:ss"
              style="width: 300px"
            />
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">提交审核</el-button>
        <el-button @click="handleBack">取消</el-button>
      </div>
    </div>

    <el-dialog v-model="couponDialogVisible" title="选择优惠券" width="720px">
      <div class="coupon-search">
        <el-input v-model="couponSearch" placeholder="请输入券名称或编码" style="width: 300px" clearable />
        <el-button type="primary" style="margin-left: 10px">搜索</el-button>
      </div>
      <el-table :data="couponList" height="400" border stripe @row-click="handleSelectCoupon">
        <el-table-column label="选择" width="60" align="center">
          <template #default="{ row }">
            <el-radio :model-value="form.couponId" :label="row.id" />
          </template>
        </el-table-column>
        <el-table-column prop="name" label="券名称" min-width="200" show-overflow-tooltip />
        <el-table-column prop="code" label="券编码" width="140" />
        <el-table-column prop="type" label="券类型" width="100" align="center" />
        <el-table-column prop="value" label="面值" width="100" align="center" />
        <el-table-column prop="stock" label="库存" width="100" align="center" />
      </el-table>
      <template #footer>
        <el-button @click="couponDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmCoupon">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft } from '@element-plus/icons-vue'

const router = useRouter()

const saving = ref(false)
const couponDialogVisible = ref(false)
const couponSearch = ref('')

const form = reactive({
  activityName: '',
  activityType: '活动发券',
  totalCount: 100,
  targetType: '指定会员',
  memberLevels: [] as string[],
  couponId: '',
  couponName: '',
  notifyType: '不通知',
  sendType: '发布后立即发券',
  sendTime: '',
})

const couponList = ref([
  { id: 1, name: '10元生日券', code: 'JYXK202607001', type: '商品券', value: '10元', stock: 5000 },
  { id: 2, name: '新人礼包券', code: 'JYXK202607002', type: '礼包券', value: '50元', stock: 2000 },
  { id: 3, name: '满100减10商品券', code: 'JYXK202607003', type: '商品券', value: '10元', stock: 10000 },
  { id: 4, name: '满200减50商品券', code: 'JYXK202607004', type: '商品券', value: '50元', stock: 3000 },
  { id: 5, name: '会员专享9.5折券', code: 'JYXK202607005', type: '折扣券', value: '9.5折', stock: 1500 },
  { id: 6, name: '5元运费券', code: 'JYXK202607006', type: '运费券', value: '5元', stock: 8000 },
  { id: 7, name: '50元无门槛券', code: 'JYXK202607007', type: '商品券', value: '50元', stock: 1000 },
  { id: 8, name: '满300减100商品券', code: 'JYXK202607008', type: '商品券', value: '100元', stock: 600 },
])

function handleBack() {
  router.back()
}

function handleSelectCoupon(row: any) {
  form.couponId = row.id
  form.couponName = row.name
}

function handleConfirmCoupon() {
  if (!form.couponId) {
    ElMessage.warning('请选择优惠券')
    return
  }
  couponDialogVisible.value = false
}

function handleSave() {
  if (!form.activityName) {
    ElMessage.warning('请输入活动名称')
    return
  }
  if (!form.couponId) {
    ElMessage.warning('请选择优惠券')
    return
  }
  if (form.targetType === '指定会员等级' && form.memberLevels.length === 0) {
    ElMessage.warning('请选择会员等级')
    return
  }
  if (form.sendType === '定时发券' && !form.sendTime) {
    ElMessage.warning('请选择发券时间')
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
.unit {
  margin-left: 6px;
  color: #606266;
}
.form-tip {
  margin-left: 10px;
  font-size: 12px;
  color: #909399;
}
.selected-coupon {
  margin-left: 10px;
  color: #409EFF;
  font-size: 14px;
}
.coupon-search {
  margin-bottom: 16px;
  display: flex;
  align-items: center;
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
