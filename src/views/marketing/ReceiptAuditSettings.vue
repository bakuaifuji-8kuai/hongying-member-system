<template>
  <div class="page-container">
    <div class="table-container">
      <div class="settings-form">
        <div class="settings-section">
          <h5 class="section-title">小票审核设置</h5>

          <el-form :model="form" label-width="160px" :disabled="!isEditing">
            <el-form-item label="消费有效期">
              <el-input-number v-model="form.expireDays" :min="0" :max="9999" style="width: 120px" />
              <span class="hint">天（消费后xx天内可审核积分，0则表示不限制）</span>
            </el-form-item>

            <el-form-item label="重复消费识别规则">
              <el-input-number v-model="form.duplicateRule" :min="0" :max="99999" style="width: 120px" />
              <span class="hint">天内重复消费不允许积分</span>
            </el-form-item>

            <el-form-item label="拍小票须知">
              <el-input v-model="form.notice" type="textarea" :rows="5" placeholder="请输入拍小票须知" maxlength="200" show-word-limit />
              <div class="form-tip">针对顾客如何正确上传小票进行规范说明，显示在顾客端，未配置则使用默认文案，最多支持200个字符</div>
            </el-form-item>
          </el-form>
        </div>

        <div class="settings-section">
          <h5 class="section-title">参与活动设置</h5>

          <el-form :model="form" label-width="160px" :disabled="!isEditing">
            <el-form-item label="参与活动设置">
              <el-radio-group v-model="form.activityRule">
                <el-radio-button label="不允许" />
                <el-radio-button label="允许" />
              </el-radio-group>
              <span class="hint">小票未赠送积分，{{ form.activityRule === '允许' ? '允许' : '不允许' }}参与活动</span>
            </el-form-item>
          </el-form>
        </div>
      </div>

      <div class="action-area">
        <el-button v-if="!isEditing" type="primary" @click="handleEdit">编辑</el-button>
        <template v-else>
          <el-button @click="handleCancel">取消</el-button>
          <el-button type="primary" @click="handleSave">保存</el-button>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const isEditing = ref(false)

const form = reactive({
  expireDays: 0,
  duplicateRule: 300,
  notice: '1、请确认消费门店与当前定位门店一致；\n2、请上传完整清晰的购物小票（切勿遮挡到店铺名称、消费时间、消费金额以及销售单号信息）；\n3、每次仅可上传1张小票，已经享受过积分的小票不可再次申请；\n4、提交成功后，客服会进行审核，审核通过后积分将自动发放到您的账号中；\n5、如有疑问，请联系专属导购',
  activityRule: '不允许',
})

const originalForm = reactive({ ...form })

function handleEdit() {
  isEditing.value = true
}

function handleCancel() {
  Object.assign(form, originalForm)
  isEditing.value = false
}

function handleSave() {
  Object.assign(originalForm, form)
  isEditing.value = false
  ElMessage.success('保存成功')
}
</script>

<style scoped lang="scss">
.settings-form {
  background: #fff;
  border-radius: 4px;
  padding: 24px;
}

.settings-section {
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }
}

.section-title {
  margin: 0 0 16px;
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}

.hint {
  margin-left: 8px;
  color: #909399;
  font-size: 13px;
}

.form-tip {
  font-size: 12px;
  color: #909399;
  line-height: 1.5;
  margin-top: 4px;
}

.action-area {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}
</style>