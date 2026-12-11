<template>
  <div class="page-container">
    <div class="settings-list">
      <el-card class="settings-card" shadow="never" v-for="(item, index) in settingsList" :key="index">
        <template #header>
          <div class="card-header">
            <span class="card-title">{{ item.title }}</span>
            <div class="card-actions">
              <el-tag :type="item.enabled ? 'success' : 'info'" size="small">{{ item.enabled ? '开启' : '关闭' }}</el-tag>
              <el-button link type="primary" size="small" @click="handleEdit(item, index)">编辑</el-button>
            </div>
          </div>
        </template>
        <div class="card-content">
          <div class="info-row" v-if="item.validityType">
            <span class="info-label">海报有效期：</span>
            <span class="info-value">{{ item.validityType === 'forever' ? '永久有效' : item.validityStart + ' 至 ' + item.validityEnd }}</span>
          </div>
          <div class="info-row" v-if="item.imageSize">
            <span class="info-label">建议尺寸：</span>
            <span class="info-value">{{ item.imageSize }}</span>
          </div>
          <div class="info-row" v-if="item.imageFormat">
            <span class="info-label">图片格式：</span>
            <span class="info-value">{{ item.imageFormat }}</span>
          </div>
          <div class="info-row" v-if="item.imageMaxSize">
            <span class="info-label">大小限制：</span>
            <span class="info-value">{{ item.imageMaxSize }}</span>
          </div>
          <div class="image-preview" v-if="item.image">
            <img :src="item.image" class="preview-img" />
          </div>
          <div class="image-placeholder" v-else>
            <el-icon :size="24"><component :is="'Plus'" /></el-icon>
            <span>暂未设置图片</span>
          </div>
        </div>
      </el-card>
    </div>

    <el-dialog v-model="dialogVisible" :title="'编辑' + currentEdit.title" width="500px" destroy-on-close>
      <el-form :model="editForm" label-width="100px">
        <el-form-item label="海报有效期" v-if="currentEdit.hasValidity">
          <el-radio-group v-model="editForm.validityType">
            <el-radio value="forever">永久有效</el-radio>
            <el-radio value="custom">自定义</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="currentEdit.hasValidity && editForm.validityType === 'custom'" label="有效期时间">
          <el-date-picker
            v-model="editForm.validityRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="图片">
          <div class="upload-area" @click="handleUpload">
            <img v-if="editForm.image" :src="editForm.image" class="upload-preview" />
            <div v-else class="upload-placeholder">
              <el-icon :size="24"><component :is="'Plus'" /></el-icon>
              <span>点击上传</span>
            </div>
          </div>
          <div class="upload-tips" v-if="currentEdit.imageSize">
            <span>建议尺寸：{{ currentEdit.imageSize }}，格式{{ currentEdit.imageFormat }}，大小不超过{{ currentEdit.imageMaxSize }}</span>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

interface SettingsItem {
  title: string
  enabled: boolean
  hasValidity: boolean
  validityType: string
  validityStart: string
  validityEnd: string
  image: string
  imageSize: string
  imageFormat: string
  imageMaxSize: string
}

const dialogVisible = ref(false)
const currentIndex = ref(-1)

const settingsList = ref<SettingsItem[]>([
  {
    title: '商品分享海报',
    enabled: false,
    hasValidity: true,
    validityType: 'forever',
    validityStart: '',
    validityEnd: '',
    image: '',
    imageSize: '750*174',
    imageFormat: 'jpg/jpeg/png',
    imageMaxSize: '3M',
  },
  {
    title: '商品分享卡片',
    enabled: false,
    hasValidity: true,
    validityType: 'forever',
    validityStart: '',
    validityEnd: '',
    image: '',
    imageSize: '420*336',
    imageFormat: 'jpg/jpeg/png',
    imageMaxSize: '3M',
  },
  {
    title: '极速达·服务配置',
    enabled: false,
    hasValidity: false,
    validityType: 'forever',
    validityStart: '',
    validityEnd: '',
    image: '',
    imageSize: '宽度702，高度不限',
    imageFormat: 'png/jpg',
    imageMaxSize: '3M',
  },
])

const currentEdit = reactive({
  title: '',
  hasValidity: false,
  imageSize: '',
  imageFormat: '',
  imageMaxSize: '',
})

const editForm = reactive({
  validityType: 'forever',
  validityRange: [] as string[],
  image: '',
})

function handleEdit(item: SettingsItem, index: number) {
  currentIndex.value = index
  Object.assign(currentEdit, {
    title: item.title,
    hasValidity: item.hasValidity,
    imageSize: item.imageSize,
    imageFormat: item.imageFormat,
    imageMaxSize: item.imageMaxSize,
  })
  Object.assign(editForm, {
    validityType: item.validityType,
    validityRange: item.validityStart ? [item.validityStart, item.validityEnd] : [],
    image: item.image,
  })
  dialogVisible.value = true
}

function handleUpload() {
  ElMessage.info('请选择图片上传')
}

function handleSave() {
  if (currentIndex.value > -1) {
    const item = settingsList.value[currentIndex.value]
    item.validityType = editForm.validityType
    if (editForm.validityType === 'custom' && editForm.validityRange?.length === 2) {
      item.validityStart = editForm.validityRange[0]
      item.validityEnd = editForm.validityRange[1]
    }
    item.image = editForm.image
    item.enabled = !!editForm.image
    ElMessage.success('保存成功')
  }
  dialogVisible.value = false
}
</script>

<style scoped lang="scss">
.settings-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 800px;
}

.settings-card {
  :deep(.el-card__header) {
    padding: 12px 20px;
  }
  :deep(.el-card__body) {
    padding: 16px 20px;
  }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
}

.card-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-row {
  display: flex;
  font-size: 13px;
  color: #606266;
}

.info-label {
  color: #909399;
  min-width: 80px;
}

.info-value {
  color: #303133;
}

.image-preview {
  margin-top: 8px;

  .preview-img {
    max-width: 200px;
    max-height: 100px;
    border-radius: 4px;
    border: 1px solid #ebeef5;
  }
}

.image-placeholder {
  width: 200px;
  height: 80px;
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8c939d;
  margin-top: 8px;

  span {
    margin-top: 4px;
    font-size: 12px;
  }
}

.upload-area {
  cursor: pointer;
}

.upload-preview {
  max-width: 300px;
  max-height: 150px;
  border-radius: 4px;
  border: 1px solid #ebeef5;
}

.upload-placeholder {
  width: 200px;
  height: 120px;
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8c939d;

  span {
    margin-top: 8px;
    font-size: 12px;
  }
}

.upload-tips {
  margin-top: 8px;
  font-size: 12px;
  color: #909399;
}
</style>
