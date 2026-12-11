import{d as E,o as n,c as s,a as f,g as l,w as a,b as o,F as d,k as m,K as v,f as N,L as A,r,j as T,ao as B,ap as I,X as P,x as S,_ as w}from"./index-CyOiyf1B.js";/* empty css                    *//* empty css                 */const J={class:"page-container"},L={class:"table-container"},M={class:"action-bar"},O=["innerHTML"],Q=E({__name:"WalletIntro",setup(j){const _=r("intro"),p=r(!1),g=r([]),c=r([{name:"intro",label:"功能介绍",content:`<p><strong>泓盈会员钱包</strong>是为会员及企业会员提供的电子账户服务，支持余额充值、消费支付、积分抵扣、退款等功能。</p>
<p>通过钱包账户，用户可在泓盈旗下门店、小程序、APP 等渠道进行快捷支付，享受会员专属优惠。</p>
<p>钱包主要功能包括：</p>
<ul>
<li><strong>余额管理</strong>：支持购卡充值、批量充值、线上充值等多种充值方式。</li>
<li><strong>消费支付</strong>：支持线下门店扫码支付、线上商城订单支付等场景。</li>
<li><strong>积分抵扣</strong>：钱包余额可与积分组合使用，积分抵扣比例可在后台配置。</li>
<li><strong>交易记录</strong>：提供完整的钱包交易流水，方便会员查询对账。</li>
</ul>`},{name:"flow",label:"使用流程",content:`<p><strong>会员钱包开通与使用流程：</strong></p>
<p>1. 会员在钱包页面完成实名认证并开通钱包账户。</p>
<p>2. 选择充值面额或参与活动进行余额充值。</p>
<p>3. 在收银台或线上支付时选择"钱包支付"。</p>
<p>4. 交易完成后可在交易记录中查看明细。</p>
<p><strong>购卡与充值流程：</strong></p>
<p>1. 会员选择所需购物卡面额并完成支付。</p>
<p>2. 支付成功后，卡内余额自动关联到会员钱包。</p>
<p>3. 企业会员可使用批量充值功能为多个账户同时充值。</p>`},{name:"notice",label:"注意事项",content:`<p>• 钱包余额不可提现，仅限泓盈体系内消费使用。</p>
<p>• 账户余额设有有效期，过期前请尽快使用。</p>
<p>• 如需退卡退款，请提交退卡申请并等待审核。</p>
<p>• 请妥善保管账户密码及支付验证码。</p>
<p>• 连续5次支付密码错误将触发账户锁定，请注意输入正确密码。</p>
<p>• 开启免密支付后，单笔消费将自动扣款，建议设置合理的限额。</p>`},{name:"faq",label:"常见问题",content:`<p><strong>Q：钱包余额可以转赠他人吗？</strong></p>
<p>A：目前仅支持企业钱包向指定会员账户划拨，个人钱包暂不支持转赠。</p>
<p><strong>Q：充值后多久到账？</strong></p>
<p>A：线上支付一般实时到账，批量充值以批次处理完成时间为准。</p>
<p><strong>Q：购物卡可以退卡吗？</strong></p>
<p>A：未使用的购物卡可在购卡后7天内申请无理由退卡，已使用的卡不支持退卡。</p>
<p><strong>Q：忘记支付密码怎么办？</strong></p>
<p>A：可通过会员APP"我的-设置-支付密码"进行密码重置，需通过短信验证码验证身份。</p>`},{name:"openGuide",label:"C端钱包开通说明",content:"<p>钱包开通说明，需以图片形式上传。</p><p>要求：建议尺寸750*942px，请上传大小不超过2M的图片；支持jpg/jpeg/png格式。</p>"},{name:"charter",label:"预付卡管理章程",content:"<p>预付卡管理章程内容，用于展示给顾客购卡前查阅。</p><p>按照相关规定，顾客购买预付卡或进行线上钱包充值前，需明确相关购卡协议、章程等。</p>"},{name:"agreement",label:"钱包使用协议",content:"<p>钱包使用协议内容，用于展示给顾客开通钱包前查阅。</p><p>可通过此模块上传、修改相关协议，确保线上钱包业务的合规性。</p>"},{name:"cardGuide",label:"购物卡使用指引",content:"<p>购物卡使用指引内容，用于指导顾客正确使用购物卡。</p><p>包含购物卡的购买、绑定、使用、转赠、退卡等操作说明。</p>"}]);function b(){p.value=!1,S.success("保存成功")}function k(){c.value=JSON.parse(JSON.stringify(g.value)),p.value=!1}return g.value=JSON.parse(JSON.stringify(c.value)),(U,e)=>{const i=N,u=T,y=P,C=I,V=B;return n(),s("div",J,[f("div",L,[f("div",M,[p.value?(n(),s(v,{key:1},[o(u,{type:"primary",onClick:b},{default:a(()=>[o(i,null,{default:a(()=>[(n(),l(d("Check")))]),_:1}),e[3]||(e[3]=m("保存 ",-1))]),_:1}),o(u,{onClick:k},{default:a(()=>[o(i,null,{default:a(()=>[(n(),l(d("Close")))]),_:1}),e[4]||(e[4]=m("取消 ",-1))]),_:1})],64)):(n(),l(u,{key:0,type:"primary",onClick:e[0]||(e[0]=t=>p.value=!0)},{default:a(()=>[o(i,null,{default:a(()=>[(n(),l(d("Edit")))]),_:1}),e[2]||(e[2]=m("编辑 ",-1))]),_:1}))]),o(V,{modelValue:_.value,"onUpdate:modelValue":e[1]||(e[1]=t=>_.value=t),type:"border-card"},{default:a(()=>[(n(!0),s(v,null,A(c.value,t=>(n(),l(C,{key:t.name,label:t.label,name:t.name},{default:a(()=>[p.value?(n(),l(y,{key:1,modelValue:t.content,"onUpdate:modelValue":x=>t.content=x,type:"textarea",rows:18,placeholder:"请输入内容"},null,8,["modelValue","onUpdate:modelValue"])):(n(),s("div",{key:0,class:"rich-text",innerHTML:t.content},null,8,O))]),_:2},1032,["label","name"]))),128))]),_:1},8,["modelValue"])])])}}}),H=w(Q,[["__scopeId","data-v-49b50eb5"]]);export{H as default};
