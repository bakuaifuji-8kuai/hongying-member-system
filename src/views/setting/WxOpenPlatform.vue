<template>
  <div class="page-container">
    <div class="table-container">
      <h3 class="page-title">微信开放平台的注册与绑定小程序</h3>

      <el-divider content-position="left">一、功能说明</el-divider>
      <el-alert type="info" show-icon :closable="false">
        <template #title>
          <span>UnionID 机制说明</span>
        </template>
        <template #default>
          <div class="alert-body">
            <p>小程序绑定微信开放平台账号后，可与该账号下的其他移动应用、网站应用及公众号打通。通过 UnionID 机制，同一用户在不同应用和公众号中可使用统一的用户账号标识，从而满足在多个应用和公众号之间统一用户账号的需求。</p>
          </div>
        </template>
      </el-alert>

      <el-divider content-position="left">二、注册微信开放平台</el-divider>
      <el-card shadow="never" class="section-card">
        <el-steps direction="vertical" :active="3" finish-status="success">
          <el-step title="登录开放平台官网" description="访问 open.weixin.qq.com，点击右上角“注册”进入注册流程。" />
          <el-step title="注册账号" description="填写邮箱、密码并完成邮箱激活，提交企业主体信息进行注册。" />
          <el-step title="完成开发者资质认证" description="提交企业营业执照、对公账户及管理员信息，支付认证审核费用，等待审核通过后获得开发者资质。" />
        </el-steps>
      </el-card>

      <el-divider content-position="left">三、绑定小程序流程</el-divider>
      <el-card shadow="never" class="section-card">
        <el-steps direction="vertical" :active="6" finish-status="success">
          <el-step title="登录微信开放平台" description="使用已通过开发者资质认证的开放平台账号登录 open.weixin.qq.com。" />
          <el-step title="进入管理中心" description="在顶部导航栏点击“管理中心”，进入应用管理页面。" />
          <el-step title="选择小程序" description="在管理中心左侧菜单中选择“小程序”模块。" />
          <el-step title="绑定小程序" description="点击“绑定小程序”按钮，进入绑定流程。" />
          <el-step title="输入账号密码" description="输入需绑定的小程序账号（邮箱/手机号）及密码，进行身份校验。" />
          <el-step title="扫码验证" description="小程序管理员使用绑定的微信号扫码确认，完成绑定。" />
        </el-steps>
      </el-card>

      <el-alert type="error" show-icon :closable="false" class="notice-alert">
        <template #title>
          <span>注意事项：微信开放平台帐号必须完成开发者资质认证才可以绑定小程序，未认证帐号无法进行绑定操作。</span>
        </template>
      </el-alert>

      <el-divider content-position="left">四、灵智后台绑定</el-divider>
      <el-card shadow="never" class="section-card">
        <el-steps :active="2" finish-status="success" simple>
          <el-step title="扫码验证" description="在灵智后台发起绑定，小程序管理员扫码验证身份" />
          <el-step title="关联开放平台" description="扫码验证通过后，选择“关联已有开放平台”，完成灵智与微信开放平台的绑定" />
        </el-steps>
        <div class="tip-text">
          <el-icon><component :is="'InfoFilled'" /></el-icon>
          <span>绑定完成后，系统将通过 UnionID 实现小程序与公众号、移动应用等之间的用户身份统一。</span>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
.alert-body {
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.7;
  color: #606266;
}
.section-card {
  margin-bottom: 12px;
}
.notice-alert {
  margin: 12px 0;
}
.tip-text {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 16px;
  font-size: 13px;
  color: #909399;
}
</style>
