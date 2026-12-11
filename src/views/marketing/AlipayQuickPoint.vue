<template>
  <div class="page-container">
    <div class="table-container">
      <div class="page-header">
        <h3 class="page-title">支付宝快速积分</h3>
        <el-link type="primary" :underline="false" @click="handleHelp">【支付宝快速积分配置说明】</el-link>
      </div>

      <div class="intro-card">
        <h4 class="intro-title">支付宝快速积分功能简介</h4>
        <div class="intro-text">
          <p>1、购百门店开通支付宝快速积分后，顾客扫码领取支付宝会员卡，在对应门店下已完成圈店的店铺消费，使用支付宝支付可直接获得积分。</p>
          <p>2、请根据【支付宝快速积分配置说明】按步骤完善各项配置并开通，若有疑问可咨询泓盈平台运营人员</p>
        </div>
      </div>

      <div class="steps-list">
        <div v-for="(step, index) in steps" :key="index" class="step-item">
          <div class="step-number">{{ index + 1 }}</div>
          <div class="step-content">
            <div class="step-title">
              {{ step.title }}
              <el-tag v-if="step.completed" type="success" size="small" effect="light" style="margin-left: 8px">
                <el-icon><Check /></el-icon>
              </el-tag>
            </div>
            <div class="step-desc">{{ step.desc }}</div>
            <div v-if="step.button" class="step-action">
              <el-button :type="step.buttonType || 'primary'" size="small" @click="handleStepAction(step)">
                {{ step.button }}
              </el-button>
            </div>
          </div>
        </div>
      </div>

      <div class="help-links">
        <el-link type="primary" @click="handleHelp">拍小票积分&快速积分整体介绍（用前必读）</el-link>
        <el-link type="primary" @click="handleHelp">支付宝快速积分配置说明</el-link>
      </div>
    </div>

    <el-dialog v-model="repeatDialogVisible" title="重复消费识别规则" width="560px">
      <el-form :model="repeatForm" label-width="280px">
        <el-form-item label="同一个用户在同一个店铺、同一个消费时间段">
          <el-input-number v-model="repeatForm.seconds" :min="1" :max="9999" style="width: 120px" />
          <span style="margin-left: 8px">秒内有多笔相同金额的积分记录时，系统将判定为重复积分，需要人工审核</span>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="repeatDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveRepeat">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="callbackDialogVisible" title="商圈会员配置-查看回调地址" width="560px">
      <el-form label-width="120px">
        <el-form-item label="回调地址">
          <el-input v-model="callbackUrl" readonly>
            <template #append>
              <el-button @click="handleCopy(callbackUrl, '回调地址')">复制</el-button>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item label="AppID">
          <el-input v-model="callbackAppId" readonly>
            <template #append>
              <el-button @click="handleCopy(callbackAppId, 'AppID')">复制</el-button>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item label="公钥">
          <el-input v-model="callbackPublicKey" readonly type="textarea" :rows="2">
          </el-input>
          <el-button style="margin-top: 8px" @click="handleCopy(callbackPublicKey, '公钥')">复制公钥</el-button>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="callbackDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Check } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'

const router = useRouter()

interface StepItem {
  title: string
  desc: string
  button?: string
  buttonType?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default'
  action?: string
  completed?: boolean
}

const steps = ref<StepItem[]>([
  {
    title: '申请企业支付宝账号并入驻开放平台',
    desc: '集团/门店申请企业支付宝账户，并入驻支付宝开放平台',
  },
  {
    title: '业务准备与开通',
    desc: '请完成商圈应用配置并创建商圈',
  },
  {
    title: '授权商圈快速积分应用并填写应用APPID',
    desc: '请扫描授权二维码或打开授权链接，勾选快速积分应用进行授权（授权成功之后，请勿重新操作授权或取消授权，否则会影响快速积分功能正常使用）',
    button: '扫码授权',
    action: 'auth',
    completed: true,
  },
  {
    title: '配置支付宝会员卡模板',
    desc: '请按照步骤完善信息，配置支付宝会员卡模板',
    button: '前往配置',
    action: 'cardTemplate',
    completed: true,
  },
  {
    title: '开通会员卡交易通知授权',
    desc: '完成上一步卡模板配置后，需为会员卡模板开通交易通知授权',
    button: '查看回调地址',
    buttonType: 'success',
    action: 'callback',
  },
  {
    title: '配置快速积分规则',
    desc: '请前往 [会员-会员权益-积分管理] 配置快速积分规则',
    button: '前往配置',
    action: 'pointsRule',
  },
  {
    title: '重复消费识别规则',
    desc: '此配置适用于微信快速积分与支付宝快速积分功能，修改后相关设置将实时同步生效',
    button: '修改配置',
    buttonType: 'warning',
    action: 'repeatRule',
  },
  {
    title: '配置门店支付宝MALLID',
    desc: '请前往 [设置-授权管理-门店快速积分] 配置',
    button: '前往配置',
    action: 'storeConfig',
  },
  {
    title: '圈店管理',
    desc: '请完成圈店权限开通及圈定快速积分店铺',
  },
  {
    title: '开通成功',
    desc: '请完成功能验证',
  },
  {
    title: '支付宝快速积分推广',
    desc: '在商城装修配置「快速积分页面」入口，并前往 [运营-快速积分-快速积分推广] 下载海报进行推广',
    button: '推广',
    buttonType: 'success',
    action: 'promotion',
  },
])

const repeatDialogVisible = ref(false)
const callbackDialogVisible = ref(false)
const callbackUrl = ref('https://mall.lzstack.com/api/alipay/callback')
const callbackAppId = ref('2021001234567890')
const callbackPublicKey = ref('MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx')

const repeatForm = reactive({
  seconds: 30,
})

function handleStepAction(step: StepItem) {
  if (step.action === 'repeatRule') {
    repeatDialogVisible.value = true
  } else if (step.action === 'callback') {
    callbackDialogVisible.value = true
  } else if (step.action === 'promotion') {
    router.push('/marketing/quick-point-promotion')
  } else if (step.action === 'cardTemplate') {
    router.push('/marketing/alipay-card-template')
  } else {
    ElMessage.info(`跳转到：${step.title}`)
  }
}

function handleSaveRepeat() {
  ElMessage.success('保存成功')
  repeatDialogVisible.value = false
}

function handleCopy(value: string, label: string) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(value)
  }
  ElMessage.success(`已复制${label}`)
}

function handleHelp() {
  ElMessage.info('打开帮助文档')
}
</script>

<style scoped lang="scss">
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;

  .page-title {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    color: #303133;
  }
}

.intro-card {
  background: #fff;
  border-radius: 4px;
  padding: 20px;
  margin-bottom: 20px;

  .intro-title {
    margin: 0 0 12px;
    font-size: 14px;
    font-weight: 600;
    color: #303133;
  }

  .intro-text {
    font-size: 13px;
    color: #606266;
    line-height: 1.8;

    p {
      margin: 0 0 8px;

      &:last-child {
        margin-bottom: 0;
      }
    }
  }
}

.steps-list {
  background: #fff;
  border-radius: 4px;
  padding: 20px;
  margin-bottom: 20px;
}

.step-item {
  display: flex;
  padding: 16px 0;
  border-bottom: 1px solid #ebeef5;

  &:last-child {
    border-bottom: none;
  }
}

.step-number {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #409eff;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  flex-shrink: 0;
}

.step-content {
  flex: 1;
  margin-left: 16px;
}

.step-title {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
}

.step-desc {
  font-size: 13px;
  color: #909399;
  margin-bottom: 10px;
}

.step-action {
  margin-top: 8px;
}

.help-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0 4px;

  .el-link {
    font-size: 13px;
  }
}
</style>
