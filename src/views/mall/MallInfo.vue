<template>
  <div class="page-container">
    <div class="page-title">商城信息</div>
    <div class="table-container">
      <el-form :model="form" label-width="140px" style="max-width: 720px">
        <el-form-item label="商城名称">
          <el-input v-model="form.name" placeholder="请输入商城名称" />
        </el-form-item>
        <el-form-item label="商城LOGO">
          <div class="logo-upload">
            <el-upload
              class="avatar-uploader"
              :show-file-list="false"
              :on-change="handleLogoChange"
              accept="image/*"
            >
              <img v-if="form.logo" :src="form.logo" class="logo-preview" />
              <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
            </el-upload>
            <div class="logo-tip">上传图片大小不超过500kb，需上传宽高1:1的图片，支持 JPG、PNG 格式</div>
          </div>
        </el-form-item>
        <el-form-item label="商城门店资质">
          <el-radio-group v-model="form.showQualification">
            <el-radio :value="1">显示</el-radio>
            <el-radio :value="0">不显示</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="客服电话1">
          <el-input v-model="form.servicePhone1" placeholder="请输入客服电话1" />
        </el-form-item>
        <el-form-item label="客服电话2">
          <el-input v-model="form.servicePhone2" placeholder="请输入客服电话2" />
        </el-form-item>
        <el-form-item label="客服服务时间">
          <el-time-picker v-model="form.serviceStartTime" placeholder="开始时间" format="HH:mm" value-format="HH:mm" style="width: 150px" />
          <span style="margin: 0 8px">至</span>
          <el-time-picker v-model="form.serviceEndTime" placeholder="结束时间" format="HH:mm" value-format="HH:mm" style="width: 150px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSave">保存</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const form = reactive({
  name: '泓盈会员商城',
  logo: 'https://via.placeholder.com/120x120/409EFF/FFFFFF?text=LOGO',
  showQualification: 1,
  servicePhone1: '400-123-4567',
  servicePhone2: '0755-88888888',
  serviceStartTime: '09:00',
  serviceEndTime: '22:00',
})

function handleLogoChange(file: any) {
  if (file.raw) {
    const reader = new FileReader()
    reader.onload = (e) => {
      form.logo = e.target?.result as string
    }
    reader.readAsDataURL(file.raw)
  }
}

function handleSave() {
  ElMessage.success('商城信息保存成功')
}
</script>

<style scoped>
.logo-upload {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}
.avatar-uploader :deep(.el-upload) {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: border-color 0.3s;
}
.avatar-uploader :deep(.el-upload:hover) {
  border-color: #409eff;
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 120px;
  height: 120px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
}
.logo-preview {
  width: 120px;
  height: 120px;
  display: block;
  object-fit: cover;
}
.logo-tip {
  margin-top: 8px;
  color: #909399;
  font-size: 12px;
}
</style>
