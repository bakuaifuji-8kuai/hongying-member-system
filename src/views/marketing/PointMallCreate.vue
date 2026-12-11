<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="积分商城" class="page-header" @back="handleBack" />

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
            <div class="upload-tip">建议尺寸 750*300px，支持 JPG/PNG，大小不超过 2M</div>
          </el-form-item>
          <ScopePicker :model-value="scopeModel" @change="onScopeChange" />
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">活动规则</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="兑换类型">
            <el-radio-group v-model="form.exchangeType">
              <el-radio-button label="商品兑换" />
              <el-radio-button label="优惠券兑换" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="兑换选择">
            <el-button type="primary" link @click="selectDialogVisible = true">
              {{ form.exchangeType === '商品兑换' ? '选择商品' : '选择优惠券' }}
            </el-button>
            <span class="form-tip">已选择 {{ exchangeList.length }} 个{{ form.exchangeType === '商品兑换' ? '商品' : '优惠券' }}</span>
          </el-form-item>
          <el-form-item label="">
            <el-table :data="exchangeList" border style="width: 100%; max-width: 800px">
              <el-table-column prop="name" label="名称" min-width="200" show-overflow-tooltip />
              <el-table-column prop="code" label="编码" width="140" />
              <el-table-column label="所需积分" width="140" align="center">
                <template #default="{ row }">
                  <el-input-number v-model="row.points" :min="0" :max="999999" :controls="false" style="width: 100px" />
                </template>
              </el-table-column>
              <el-table-column label="库存" width="120" align="center">
                <template #default="{ row }">
                  <el-input-number v-model="row.stock" :min="0" :max="9999999" :controls="false" style="width: 80px" />
                </template>
              </el-table-column>
              <el-table-column label="每人限购" width="120" align="center">
                <template #default="{ row }">
                  <el-input-number v-model="row.perLimit" :min="0" :max="999" :controls="false" style="width: 80px" />
                </template>
              </el-table-column>
              <el-table-column label="操作" width="80" align="center">
                <template #default="{ $index }">
                  <el-button type="danger" link size="small" @click="exchangeList.splice($index, 1)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-form-item>
          <el-form-item label="积分规则">
            <el-input
              v-model="form.pointRule"
              type="textarea"
              :rows="4"
              placeholder="请输入积分规则说明"
              style="width: 500px"
              maxlength="200"
              show-word-limit
            />
          </el-form-item>
          <el-form-item label="活动结束倒计时">
            <el-switch v-model="form.countdownEnable" />
            <span class="form-tip">开启后，活动页面将展示倒计时</span>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">提交审核</el-button>
        <el-button @click="handleBack">取消</el-button>
      </div>
    </div>

    <el-dialog v-model="selectDialogVisible" :title="form.exchangeType === '商品兑换' ? '选择商品' : '选择优惠券'" width="700px">
      <div class="select-search">
        <el-input v-model="selectKeyword" placeholder="请输入名称搜索" style="width: 240px" clearable />
        <el-button type="primary" @click="handleSelectSearch">搜索</el-button>
      </div>
      <el-table :data="selectList" border height="400" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="50" />
        <el-table-column prop="name" label="名称" min-width="200" show-overflow-tooltip />
        <el-table-column prop="code" label="编码" width="140" />
        <el-table-column prop="type" label="类型" width="100" align="center" />
      </el-table>
      <template #footer>
        <el-button @click="selectDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmSelect">确定</el-button>
      </template>
    </el-dialog>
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
const storeDialogVisible = ref(false)
const shopDialogVisible = ref(false)
const selectDialogVisible = ref(false)
const storeTreeRef = ref()
const shopTreeRef = ref()
const selectedStores = ref<number[]>([])
const selectedShops = ref<number[]>([])
const selectKeyword = ref('')
const selectedItems = ref<any[]>([])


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
  activityTime: [],
  imageType: '系统默认图片',
  image: '',
  businessType: [] as number[],
  commercialIds: [] as string[],
  shopType: '全部店铺',
  selectedShops: [] as string[],
  exchangeType: '商品兑换',
  pointRule: '',
  countdownEnable: false,
})

interface ExchangeItem {
  id: number
  name: string
  code: string
  type: string
  points: number
  stock: number
  perLimit: number
}

const exchangeList = ref<ExchangeItem[]>([
  { id: 1, name: '星巴克咖啡兑换券', code: 'DH001', type: '优惠券', points: 500, stock: 200, perLimit: 5 },
  { id: 2, name: '腾讯视频VIP月卡', code: 'HY001', type: '会员权益', points: 350, stock: 100, perLimit: 3 },
])

const selectList = ref([
  { id: 1, name: '星巴克咖啡兑换券', code: 'DH001', type: '优惠券' },
  { id: 2, name: '腾讯视频VIP月卡', code: 'HY001', type: '会员权益' },
  { id: 3, name: '瑞幸咖啡25元代金券', code: 'DH002', type: '优惠券' },
  { id: 4, name: '麦当劳30元早餐券', code: 'DH003', type: '优惠券' },
  { id: 5, name: '爱奇艺黄金会员季卡', code: 'HY002', type: '会员权益' },
  { id: 6, name: '小米充电宝10000mAh', code: 'SP001', type: '实物商品' },
  { id: 7, name: '10元话费充值券', code: 'XN001', type: '虚拟商品' },
])

function handleBack() {
  router.back()
}

function handleSelectSearch() {
  ElMessage.info('搜索功能')
}

function handleSelectionChange(val: any[]) {
  selectedItems.value = val
}

function handleConfirmSelect() {
  const existingIds = exchangeList.value.map(item => item.id)
  selectedItems.value.forEach(item => {
    if (!existingIds.includes(item.id)) {
      exchangeList.value.push({
        ...item,
        points: 100,
        stock: 0,
        perLimit: 1,
      })
    }
  })
  selectDialogVisible.value = false
  ElMessage.success('已添加')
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
  if (exchangeList.value.length === 0) {
    ElMessage.warning('请至少选择一个兑换商品/优惠券')
    return
  }
  saving.value = true
  setTimeout(() => {
    saving.value = false
        // 提交审核
    auditStore.submit({
      bizType: '积分商城',
      name: form.name || '未命名',
      applyer: 'admin',
      targetModule: 'PointMall',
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
.activity-image-upload {
  .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    width: 300px;
    height: 120px;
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
.form-tip {
  margin-left: 10px;
  font-size: 12px;
  color: #909399;
}
.select-search {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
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
