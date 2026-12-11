<template>
  <div class="page-container">
    <div class="table-container">
      <div class="page-header">
        <h3 class="page-title">微信快速积分</h3>
        <el-link type="primary" :underline="false" @click="handleHelp">【微信快速积分配置说明】</el-link>
      </div>

      <div class="intro-card">
        <h4 class="intro-title">微信快速积分功能简介</h4>
        <div class="intro-text">
          <p>1、购百门店开通微信快速积分后，顾客在小程序端授权开通快速积分，在对应门店下已完成圈店的店铺消费，使用微信支付可直接获得积分</p>
          <p>2、请根据【微信快速积分配置说明】按步骤完善各项配置并开通，若有疑问可咨询泓盈平台运营人员</p>
        </div>
      </div>

      <div class="steps-list">
        <div v-for="(step, index) in steps" :key="index" class="step-item">
          <div class="step-number">{{ index + 1 }}</div>
          <div class="step-content">
            <div class="step-title">{{ step.title }}</div>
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
        <el-link type="primary" @click="handleHelp">微信快速积分配置说明</el-link>
        <el-link type="primary" @click="handleHelp">集团性微信快速积分（服务商模式）配置指引</el-link>
        <el-link type="primary" @click="handleHelp">单体项目微信快速积分配置指引</el-link>
        <el-link type="primary" @click="handleHelp">集团性微信快速积分（直连模式）配置指引</el-link>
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

    <el-dialog v-model="registerDialogVisible" title="会员注册配置" width="560px">
      <el-form :model="registerForm" label-width="280px">
        <el-form-item label="设置会员注册时，是否必须开通快速积分">
          <el-radio-group v-model="registerForm.mustOpen">
            <el-radio label="是">是</el-radio>
            <el-radio label="否">否</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="registerDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveRegister">保存</el-button>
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
        <el-form-item label="Token">
          <el-input v-model="callbackToken" readonly>
            <template #append>
              <el-button @click="handleCopy(callbackToken, 'Token')">复制</el-button>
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
import { useRouter } from 'vue-router'

const router = useRouter()

interface StepItem {
  title: string
  desc: string
  button?: string
  buttonType?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default'
  action?: string
}

const steps = ref<StepItem[]>([
  {
    title: '申请微信支付商户号并入驻品牌',
    desc: '集团/门店申请微信支付商户号，并认证成为微信支付品牌',
  },
  {
    title: '开通商圈会员快速积分',
    desc: '微信小程序申请商圈快速积分插件后，操作品牌绑定小程序',
  },
  {
    title: '集团与门店建立关联关系',
    desc: '集团品牌邀请门店成为子品牌',
  },
  {
    title: '配置快速积分规则',
    desc: '请前往 [会员-会员权益-积分管理] 配置快速积分规则',
    button: '前往配置',
    action: 'pointsRule',
  },
  {
    title: '配置快速积分微信支付商户号并关联门店',
    desc: '请前往 [设置-授权管理-微信快速积分商户号] 配置',
    button: '前往配置',
    action: 'merchantConfig',
  },
  {
    title: '配置门店微信支付商户号',
    desc: '请前往 [设置-授权管理-门店快速积分] 配置',
    button: '前往配置',
    action: 'storeConfig',
  },
  {
    title: '商圈会员配置',
    desc: '请完成微信会员卡、商圈边界、会员积分等配置',
    button: '查看回调地址',
    buttonType: 'success',
    action: 'callback',
  },
  {
    title: '重复消费识别规则',
    desc: '此配置适用于微信快速积分与支付宝快速积分功能，修改后相关设置将实时同步生效',
    button: '修改配置',
    buttonType: 'warning',
    action: 'repeatRule',
  },
  {
    title: '圈店管理',
    desc: '请完成圈店权限开通及圈定快速积分店铺',
  },
  {
    title: '会员注册配置',
    desc: '设置会员注册时，是否必须开通快速积分',
    button: '修改配置',
    buttonType: 'warning',
    action: 'registerConfig',
  },
  {
    title: '开通成功',
    desc: '请完成功能验证',
  },
  {
    title: '微信快速积分推广',
    desc: '在商城装修配置「快速积分页面」入口，并前往 [运营-快速积分-快速积分推广] 下载海报进行推广',
    button: '推广',
    buttonType: 'success',
    action: 'promotion',
  },
])

const repeatDialogVisible = ref(false)
const registerDialogVisible = ref(false)
const callbackDialogVisible = ref(false)
const callbackUrl = ref('https://mall.lzstack.com/api/wechat/callback')
const callbackToken = ref('TH_WX_CALLBACK_TOKEN_8f2a9b3c1d')
const callbackAppId = ref('wx1234567890abcdef')

const repeatForm = reactive({
  seconds: 30,
})

const registerForm = reactive({
  mustOpen: '否',
})

function handleStepAction(step: StepItem) {
  if (step.action === 'repeatRule') {
    repeatDialogVisible.value = true
  } else if (step.action === 'registerConfig') {
    registerDialogVisible.value = true
  } else if (step.action === 'callback') {
    callbackDialogVisible.value = true
  } else if (step.action === 'promotion') {
    router.push('/marketing/quick-point-promotion')
  } else {
    ElMessage.info(`跳转到：${step.title}`)
  }
}

function handleSaveRepeat() {
  ElMessage.success('保存成功')
  repeatDialogVisible.value = false
}

function handleSaveRegister() {
  ElMessage.success('保存成功')
  registerDialogVisible.value = false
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