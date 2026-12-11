<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" :content="isEdit ? '编辑团抵券' : '新增团抵券'" class="page-header" @back="handleBack" />

    <div class="create-form">
      <div class="form-section">
        <div class="section-title">基本信息</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="券名称">
            <el-input v-model="form.name" placeholder="券名称在顾客端显示" style="width: 400px" maxlength="30" show-word-limit />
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
              <el-radio-button label="无图片" />
              <el-radio-button label="系统默认" />
              <el-radio-button label="自定义上传" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.imageType === '自定义上传'" label="">
            <el-upload class="activity-image-upload" action="#" :auto-upload="false" :show-file-list="false" :on-change="handleImageChange">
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
          <el-form-item label="优惠方式">
            <div class="rule-tip">
              <span class="rule-tip-text">团</span>
              <span class="rule-tip-highlight">X</span>
              <span class="rule-tip-text">元抵</span>
              <span class="rule-tip-highlight">Y</span>
              <span class="rule-tip-text">元</span>
              <span class="rule-tip-desc">（X 为团金额，Y 为抵金额，即消费满 X 元可使用此券抵扣 Y 元）</span>
            </div>
          </el-form-item>
          <el-form-item label="多挡位规则">
            <el-table :data="form.rules" border size="small" style="width: 100%">
              <el-table-column label="层级" type="index" width="60" align="center" />
              <el-table-column label="团金额（元）" min-width="180">
                <template #default="{ row }">
                  <el-input-number
                    v-model="row.threshold"
                    :min="0.01"
                    :precision="2"
                    :step="100"
                    size="small"
                    style="width: 160px"
                    placeholder="请输入团金额"
                  />
                </template>
              </el-table-column>
              <el-table-column label="抵金额（元）" min-width="180">
                <template #default="{ row }">
                  <el-input-number
                    v-model="row.discount"
                    :min="0.01"
                    :precision="2"
                    :step="10"
                    size="small"
                    style="width: 160px"
                    placeholder="请输入抵金额"
                  />
                </template>
              </el-table-column>
              <el-table-column label="操作" width="100" align="center">
                <template #default="{ $index }">
                  <el-button
                    type="danger"
                    link
                    size="small"
                    :disabled="form.rules.length <= 1"
                    @click="handleRemoveRule($index)"
                  >删除</el-button>
                </template>
              </el-table-column>
            </el-table>
            <el-button type="primary" plain size="small" style="margin-top: 10px" @click="handleAddRule">
              <el-icon><Plus /></el-icon>添加挡位
            </el-button>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">其他配置</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="活动商品范围">
            <el-radio-group v-model="form.goodsScope">
              <el-radio-button label="全部参加" />
              <el-radio-button label="指定参加" />
              <el-radio-button label="指定不参加" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="叠加规则">
            <el-radio-group v-model="form.overlayRule">
              <el-radio value="allow" label="允许与其他优惠叠加" />
              <el-radio value="forbid" label="不允许与其他优惠叠加" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="活动结束倒计时">
            <el-switch v-model="form.countdownEnable" />
            <span class="form-tip">开启后，顾客端将显示活动结束倒计时</span>
          </el-form-item>
          <el-form-item label="发券数量限制">
            <el-input-number v-model="form.totalLimit" :min="0" :step="100" :controls="false" style="width: 160px" />
            <span class="unit">张</span>
            <span class="form-tip">0 表示不限</span>
          </el-form-item>
          <el-form-item label="每人限领数量">
            <el-input-number v-model="form.perUserLimit" :min="1" :step="1" :controls="false" style="width: 160px" />
            <span class="unit">张</span>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">保存</el-button>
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
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Plus } from '@element-plus/icons-vue'
import ScopePicker from '@/components/business/ScopePicker.vue'

const route = useRoute()
const router = useRouter()

const STORAGE_KEY = 'groupVouchers'

const isEdit = computed(() => !!route.query.id)
const editingId = computed(() => Number(route.query.id) || 0)

const saving = ref(false)
const storeDialogVisible = ref(false)
const storeTreeRef = ref()
const selectedStores = ref<number[]>([])

interface VoucherRule {
  threshold: number
  discount: number
}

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
  form.businessType = val.businessType as any
  form.commercialIds = val.commercialIds
  form.shopType = val.shopType as any
  form.selectedShops = val.selectedShops
}

const form = reactive({
  name: '',
  activityTime: [] as any[],
  imageType: '系统默认' as '无图片' | '系统默认' | '自定义上传',
  image: '',
  businessType: '购百' as '购百' | '超市',
  commercialIds: [] as string[],
  shopType: '全部' as '全部' | '指定',
  selectedShops: [] as string[],
  rules: [
    { threshold: 500, discount: 50 },
  ] as VoucherRule[],
  goodsScope: '全部参加' as '全部参加' | '指定参加' | '指定不参加',
  overlayRule: 'forbid' as 'allow' | 'forbid',
  countdownEnable: false,
  totalLimit: 0,
  perUserLimit: 1,
})

const storeTree = ref([
  { id: 1, label: '洋湖水街-瑞幸咖啡', children: [] },
  { id: 2, label: '洋湖水街-麦当劳', children: [] },
  { id: 3, label: '洋湖水街-罗森', children: [] },
])

function handleImageChange(uploadFile: any) {
  const reader = new FileReader()
  reader.onload = (e) => {
    form.image = e.target?.result as string
  }
  reader.readAsDataURL(uploadFile.raw)
}

function handleAddRule() {
  const lastThreshold = form.rules.length > 0 ? form.rules[form.rules.length - 1].threshold : 0
  form.rules.push({
    threshold: Number((lastThreshold + 100).toFixed(2)),
    discount: 0,
  })
}

function handleRemoveRule(index: number) {
  if (form.rules.length <= 1) return
  form.rules.splice(index, 1)
}

function handleBack() {
  router.back()
}

function handleConfirmStores() {
  const nodes = storeTreeRef.value.getCheckedNodes()
  selectedStores.value = nodes.map((n: any) => n.id)
  storeDialogVisible.value = false
}

function validateForm(): boolean {
  if (!form.name || !form.name.trim()) {
    ElMessage.warning('请输入券名称')
    return false
  }
  if (!form.activityTime || form.activityTime.length !== 2) {
    ElMessage.warning('请选择活动时间')
    return false
  }
  if (form.rules.length === 0) {
    ElMessage.warning('请至少添加一条挡位规则')
    return false
  }
  for (let i = 0; i < form.rules.length; i++) {
    const rule = form.rules[i]
    if (!rule.threshold || rule.threshold <= 0) {
      ElMessage.warning(`第 ${i + 1} 条规则：团金额必须大于 0`)
      return false
    }
    if (!rule.discount || rule.discount <= 0) {
      ElMessage.warning(`第 ${i + 1} 条规则：抵金额必须大于 0`)
      return false
    }
  }
  for (let i = 1; i < form.rules.length; i++) {
    if (form.rules[i].threshold <= form.rules[i - 1].threshold) {
      ElMessage.warning('团金额必须递增，请检查各挡位的团金额')
      return false
    }
  }
  return true
}

function generateCode(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const seq = String(Math.floor(Math.random() * 900) + 100)
  return `TD${y}${m}${d}${seq}`
}

function formatActivityTime(): string {
  if (!form.activityTime || form.activityTime.length !== 2) return ''
  const format = (d: any) => {
    const date = new Date(d)
    const y = date.getFullYear()
    const m = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}`
  }
  return `${format(form.activityTime[0])} 至 ${format(form.activityTime[1])}`
}

function handleSave() {
  if (!validateForm()) return

  saving.value = true

  setTimeout(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    let list: any[] = []
    if (saved) {
      try {
        list = JSON.parse(saved)
      } catch {
        list = []
      }
    }

    const storeNames = selectedStores.value.length > 0
      ? storeTree.value.filter(s => selectedStores.value.includes(s.id)).map(s => s.label).join('、')
      : '全部门店'

    const now = new Date()
    const createTime = now.toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')

    const item = {
      id: isEdit.value ? editingId.value : Date.now(),
      name: form.name.trim(),
      code: isEdit.value ? (list.find(i => i.id === editingId.value)?.code || generateCode()) : generateCode(),
      image: form.image || '',
      rules: form.rules.map(r => ({ threshold: r.threshold, discount: r.discount })),
      businessType: form.businessType,
      store: storeNames,
      activityTime: formatActivityTime(),
      received: isEdit.value ? (list.find(i => i.id === editingId.value)?.received || 0) : 0,
      used: isEdit.value ? (list.find(i => i.id === editingId.value)?.used || 0) : 0,
      status: isEdit.value ? (list.find(i => i.id === editingId.value)?.status || '待发布') : '待发布',
      creator: isEdit.value ? (list.find(i => i.id === editingId.value)?.creator || 'admin') : 'admin',
      createTime: isEdit.value ? (list.find(i => i.id === editingId.value)?.createTime || createTime) : createTime,
      goodsScope: form.goodsScope,
      overlayRule: form.overlayRule,
      countdownEnable: form.countdownEnable,
      totalLimit: form.totalLimit,
      perUserLimit: form.perUserLimit,
      shopType: form.shopType,
    }

    if (isEdit.value) {
      const idx = list.findIndex(i => i.id === editingId.value)
      if (idx !== -1) {
        list[idx] = item
      }
    } else {
      list.unshift(item)
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))

    saving.value = false
    ElMessage.success(isEdit.value ? '编辑成功' : '新增成功')
    router.push('/marketing/group-voucher')
  }, 600)
}

function loadEditData() {
  if (!isEdit.value) return
  const saved = localStorage.getItem(STORAGE_KEY)
  if (!saved) return
  try {
    const list = JSON.parse(saved)
    const item = list.find((i: any) => i.id === editingId.value)
    if (!item) {
      ElMessage.warning('未找到对应的团抵券数据')
      return
    }
    form.name = item.name || ''
    form.activityTime = []
    form.image = item.image || ''
    form.imageType = item.image ? '自定义上传' : '系统默认'
    form.businessType = item.businessType || '购百'
    form.shopType = item.shopType || '全部'
    form.rules = (item.rules || [{ threshold: 500, discount: 50 }]).map((r: any) => ({ ...r }))
    form.goodsScope = item.goodsScope || '全部参加'
    form.overlayRule = item.overlayRule || 'forbid'
    form.countdownEnable = item.countdownEnable || false
    form.totalLimit = item.totalLimit ?? 0
    form.perUserLimit = item.perUserLimit || 1
  } catch {
    ElMessage.error('数据解析失败')
  }
}

onMounted(() => {
  loadEditData()
})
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

.rule-tip {
  display: flex;
  align-items: center;
  gap: 4px;

  .rule-tip-text {
    color: #606266;
    font-size: 14px;
  }

  .rule-tip-highlight {
    color: #e6a23c;
    font-weight: 600;
    font-size: 16px;
  }

  .rule-tip-desc {
    margin-left: 8px;
    font-size: 12px;
    color: #909399;
  }
}

.activity-image-upload {
  .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    width: 200px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;

    &:hover {
      border-color: #409EFF;
    }
  }
}

.image-preview {
  width: 100%;
  height: 100%;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8c939d;
  font-size: 12px;

  p {
    margin: 4px 0 0;
  }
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