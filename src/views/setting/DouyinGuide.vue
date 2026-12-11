<template>
  <div class="page-container">
    <div class="table-container">
      <h3 class="page-title">抖音小程序x抖音团购开通配置指引</h3>

      <el-alert type="info" show-icon :closable="false" class="section-alert">
        <template #title>
          <span>灵智系统集成抖音小程序，支持商家在灵智后台创建抖音团购活动。配置指引包括判断企业是否可接入、组建三方飞书群、抖音来客入驻及绑定等环节。</span>
        </template>
      </el-alert>

      <el-divider content-position="left">一、判断企业是否可接入</el-divider>
      <el-card shadow="hover" class="section-card" :body-style="{ padding: '18px' }">
        <div class="card-head">
          <el-icon :size="22" color="#409EFF"><component :is="'Select'" /></el-icon>
          <span class="card-title">适用经营范围</span>
        </div>
        <p class="card-text">
          适用于生活服务行业下除<strong>餐饮</strong>、<strong>酒旅</strong>外的综合行业商家，如美业、丽人、休闲娱乐、运动健身、教育培训、生活服务等业态。
        </p>
        <div class="tag-row">
          <el-tag type="success" effect="plain">美业/丽人</el-tag>
          <el-tag type="success" effect="plain">休闲娱乐</el-tag>
          <el-tag type="success" effect="plain">运动健身</el-tag>
          <el-tag type="success" effect="plain">教育培训</el-tag>
          <el-tag type="success" effect="plain">生活服务</el-tag>
        </div>
        <div class="tag-row">
          <span class="row-label">不适用：</span>
          <el-tag type="danger" effect="plain">餐饮</el-tag>
          <el-tag type="danger" effect="plain">酒旅</el-tag>
        </div>
      </el-card>

      <el-divider content-position="left">二、组建三方飞书群</el-divider>
      <el-card shadow="never" class="section-card">
        <p class="card-text">
          商家接入抖音小程序前，需先组建包含<strong>抖音侧</strong>、<strong>商家侧</strong>、<strong>灵智侧</strong>的三方沟通群，用于协调入驻资质审核、团购活动配置、支付结算及日常运营等问题。
        </p>
        <div class="role-list">
          <div class="role-item">
            <el-tag type="primary">抖音侧</el-tag>
            <span>负责来客入驻审核、团购活动上线及平台政策同步</span>
          </div>
          <div class="role-item">
            <el-tag type="success">商家侧</el-tag>
            <span>提供企业资质、配置门店及团购商品信息</span>
          </div>
          <div class="role-item">
            <el-tag type="warning">灵智侧</el-tag>
            <span>负责系统对接、技术支持与配置指导</span>
          </div>
        </div>
      </el-card>

      <el-divider content-position="left">三、抖音来客入驻及绑定</el-divider>
      <el-card shadow="never" class="section-card">
        <el-steps direction="vertical" :active="4" finish-status="success">
          <el-step title="提交企业营业执照" description="在抖音来客后台提交企业营业执照，完成主体资质认证。" />
          <el-step title="提交法人身份证" description="上传法人身份证正反面照片，进行实名信息核验。" />
          <el-step title="等待审核" description="提交后等待平台审核，审核周期约 1-3 个工作日。" />
          <el-step title="绑定收款账户" description="审核通过后，绑定企业对公收款账户，用于团购交易结算。" />
        </el-steps>
      </el-card>

      <el-divider content-position="left">四、配置流程</el-divider>
      <el-card shadow="never" class="section-card">
        <el-steps :active="5" finish-status="success" align-center>
          <el-step title="资质审核" description="完成抖音来客入驻与资质审核" />
          <el-step title="组建沟通群" description="组建抖音、商家、灵智三方飞书群" />
          <el-step title="小程序授权" description="抖音小程序授权绑定至灵智后台" />
          <el-step title="门店与商品配置" description="配置门店信息及抖音团购商品" />
          <el-step title="活动上线" description="创建抖音团购活动并发布上线" />
        </el-steps>
      </el-card>

      <el-alert type="warning" show-icon :closable="false" class="notice-alert">
        <template #title>
          <span>注意事项</span>
        </template>
        <template #default>
          <ul class="notice-list">
            <li>抖音来客入驻主体必须与灵智后台企业主体保持一致，否则无法完成绑定。</li>
            <li>审核期间请保持联系电话畅通，以便抖音侧及时联系核对资质信息。</li>
            <li>收款账户须为企业对公账户，暂不支持个人账户结算。</li>
            <li>团购活动上线前请确认门店及商品信息准确无误，避免影响核销与结算。</li>
          </ul>
        </template>
      </el-alert>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
.section-alert {
  margin-bottom: 8px;
}
.section-card {
  margin-bottom: 12px;
}
.card-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.card-title {
  font-size: 15px;
  font-weight: 600;
}
.card-text {
  font-size: 13px;
  color: #606266;
  line-height: 1.8;
  margin-bottom: 12px;
}
.tag-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
.row-label {
  font-size: 13px;
  color: #909399;
}
.role-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.role-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: #606266;
}
.notice-alert {
  margin-top: 12px;
}
.notice-list {
  margin-top: 6px;
  padding-left: 18px;
  font-size: 13px;
  line-height: 1.9;
  color: #606266;
}
</style>
