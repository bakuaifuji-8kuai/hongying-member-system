import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Phone, Crown, ChevronLeft, Camera, MapPin, UserCheck, Home, Building2 } from 'lucide-react'
import { Toast } from 'antd-mobile'
import request, { getUserInfo, saveAuth, getToken } from '../services/request'

interface MemberData {
  id: number
  name: string
  wechatName?: string
  phone: string
  avatar: string
  gender?: string
  age?: number
  birthday?: string
  registerSource?: string
  guide?: string
  mailProvince?: string
  mailCity?: string
  mailDistrict?: string
  mailDetail?: string
  level: string
  levelName: string
  cardNo: string
}

const PROVINCES = ['北京市', '上海市', '广东省', '浙江省', '江苏省', '四川省', '湖北省', '湖南省']
const CITIES: Record<string, string[]> = {
  广东省: ['广州市', '深圳市', '东莞市', '佛山市', '珠海市'],
  浙江省: ['杭州市', '宁波市', '温州市', '绍兴市'],
  江苏省: ['南京市', '苏州市', '无锡市', '常州市'],
}
const DISTRICTS: Record<string, string[]> = {
  深圳市: ['南山区', '福田区', '罗湖区', '宝安区', '龙岗区', '龙华区'],
  广州市: ['天河区', '越秀区', '海珠区', '番禺区'],
  杭州市: ['西湖区', '滨江区', '余杭区', '上城区'],
}

export default function ProfileEdit() {
  const navigate = useNavigate()
  const [nickname, setNickname] = useState('')
  const [phone, setPhone] = useState('')
  const [avatar, setAvatar] = useState('')
  const [gender, setGender] = useState('')
  const [birthday, setBirthday] = useState('')
  const [age, setAge] = useState(0)
  const [registerSource, setRegisterSource] = useState('')
  const [guide, setGuide] = useState('')
  const [mailProvince, setMailProvince] = useState('')
  const [mailCity, setMailCity] = useState('')
  const [mailDistrict, setMailDistrict] = useState('')
  const [mailDetail, setMailDetail] = useState('')
  const [levelName, setLevelName] = useState('')
  const [cardNo, setCardNo] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    request
      .get<unknown, MemberData>('/capp/member')
      .then((d) => {
        setNickname(d.wechatName || d.name || '')
        setPhone(d.phone || '')
        setAvatar(d.avatar || '')
        setGender(d.gender || '')
        setBirthday(d.birthday || '')
        setAge(d.age || 0)
        setRegisterSource(d.registerSource || '')
        setGuide(d.guide || '')
        setMailProvince(d.mailProvince || '')
        setMailCity(d.mailCity || '')
        setMailDistrict(d.mailDistrict || '')
        setMailDetail(d.mailDetail || '')
        setLevelName(d.levelName || '')
        setCardNo(d.cardNo || '')
      })
      .catch(() => {
        const local = getUserInfo()
        if (local) {
          setNickname(local.name || '')
          setPhone(local.phone || '')
          setAvatar(local.avatar || '')
          setLevelName(local.levelName || '')
        }
      })
  }, [])

  // 省份变了 → 清空市/区
  useEffect(() => {
    if (mailProvince && !CITIES[mailProvince]?.includes(mailCity)) {
      setMailCity('')
      setMailDistrict('')
    }
  }, [mailProvince])

  // 市变了 → 清空区
  useEffect(() => {
    if (mailCity && !DISTRICTS[mailCity]?.includes(mailDistrict)) {
      setMailDistrict('')
    }
  }, [mailCity])

  const handleSave = async () => {
    if (!nickname.trim()) {
      Toast.show({ content: '请输入昵称', icon: 'fail' })
      return
    }
    setLoading(true)
    try {
      await request.put('/capp/profile', {
        wechatName: nickname.trim(),
        gender,
        birthday,
        mailProvince,
        mailCity,
        mailDistrict,
        mailDetail,
      })
      // 更新本地
      const local = getUserInfo()
      if (local) {
        saveAuth(getToken() || '', { ...local, name: nickname.trim(), avatar })
      }
      Toast.show({ content: '保存成功', icon: 'success' })
      navigate(-1)
    } catch (e) {
      Toast.show({ content: (e as Error).message, icon: 'fail' })
    } finally {
      setLoading(false)
    }
  }

  const handleAvatarChange = () => {
    Toast.show({ content: '头像上传功能开发中' })
  }

  return (
    <div className="page profile-edit-page">
      <header className="pe-header">
        <button className="pe-back" onClick={() => navigate(-1)} aria-label="返回">
          <ChevronLeft size={22} />
        </button>
        <span className="pe-title">编辑资料</span>
        <button className="pe-save" disabled={loading} onClick={handleSave}>
          保存
        </button>
      </header>

      <div className="pe-body">
        {/* Avatar */}
        <div className="pe-avatar-section" onClick={handleAvatarChange}>
          <div className="pe-avatar">
            {avatar ? (
              <img src={avatar} alt="头像" />
            ) : (
              <span>{nickname.slice(0, 1) || 'U'}</span>
            )}
          </div>
          <div className="pe-avatar-camera">
            <Camera size={14} />
          </div>
          <span className="pe-avatar-hint">点击更换头像</span>
        </div>

        {/* 基础信息 */}
        <section className="card pe-section">
          <div className="pe-section-title">基础信息</div>

          <div className="pe-field">
            <div className="pe-field-left">
              <User size={17} className="pe-field-icon" />
              <span className="pe-field-label">昵称</span>
            </div>
            <input
              className="pe-field-input"
              type="text"
              maxLength={20}
              placeholder="请输入昵称"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
            />
          </div>

          <div className="pe-field">
            <div className="pe-field-left">
              <Phone size={17} className="pe-field-icon" />
              <span className="pe-field-label">手机号</span>
            </div>
            <span className="pe-field-value">{phone || '未绑定'}</span>
          </div>

          <div className="pe-field">
            <div className="pe-field-left">
              <Crown size={17} className="pe-field-icon" />
              <span className="pe-field-label">会员等级</span>
            </div>
            <span className="pe-field-value pe-field-level">{levelName || '金卡会员'}</span>
          </div>

          <div className="pe-field">
            <div className="pe-field-left">
              <User size={17} className="pe-field-icon" />
              <span className="pe-field-label">性别</span>
            </div>
            <div className="pe-field-radio">
              {['男', '女', '保密'].map((g) => (
                <button
                  key={g}
                  className={`pe-radio-btn ${gender === g ? 'pe-radio-active' : ''}`}
                  onClick={() => setGender(g)}
                  type="button"
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="pe-field">
            <div className="pe-field-left">
              <User size={17} className="pe-field-icon" />
              <span className="pe-field-label">生日</span>
            </div>
            <input
              className="pe-field-input"
              type="date"
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
            />
          </div>

          <div className="pe-field">
            <div className="pe-field-left">
              <User size={17} className="pe-field-icon" />
              <span className="pe-field-label">年龄</span>
            </div>
            <span className="pe-field-value">{age > 0 ? `${age}岁（自动计算）` : '—'}</span>
          </div>
        </section>

        {/* 来源信息（只读） */}
        <section className="card pe-section">
          <div className="pe-section-title">来源信息</div>

          <div className="pe-field">
            <div className="pe-field-left">
              <Building2 size={17} className="pe-field-icon" />
              <span className="pe-field-label">注册来源</span>
            </div>
            <span className="pe-field-value">{registerSource || '—'}</span>
          </div>

          <div className="pe-field">
            <div className="pe-field-left">
              <UserCheck size={17} className="pe-field-icon" />
              <span className="pe-field-label">推荐人</span>
            </div>
            <span className="pe-field-value">{guide || '—'}</span>
          </div>
        </section>

        {/* 邮寄地址 */}
        <section className="card pe-section">
          <div className="pe-section-title">邮寄地址</div>

          <div className="pe-address-row">
            <select className="pe-address-select" value={mailProvince} onChange={(e) => setMailProvince(e.target.value)}>
              <option value="">省</option>
              {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
            <select className="pe-address-select" value={mailCity} onChange={(e) => setMailCity(e.target.value)} disabled={!mailProvince}>
              <option value="">市</option>
              {(CITIES[mailProvince] || []).map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select className="pe-address-select" value={mailDistrict} onChange={(e) => setMailDistrict(e.target.value)} disabled={!mailCity}>
              <option value="">区</option>
              {(DISTRICTS[mailCity] || []).map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          <div className="pe-field">
            <div className="pe-field-left">
              <MapPin size={17} className="pe-field-icon" />
              <span className="pe-field-label">详细地址</span>
            </div>
            <input
              className="pe-field-input"
              type="text"
              placeholder="街道、门牌等"
              maxLength={100}
              value={mailDetail}
              onChange={(e) => setMailDetail(e.target.value)}
            />
          </div>
        </section>

        <button className="pe-save-btn" disabled={loading} onClick={handleSave}>
          {loading ? '保存中…' : '保存修改'}
        </button>
      </div>

      <style>{`
        .pe-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .pe-back { width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; color: var(--ink); border: none; background: none; cursor: pointer; }
        .pe-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .pe-save { font-size: 14px; font-weight: 600; color: var(--primary); border: none; background: none; cursor: pointer; }
        .pe-save:disabled { color: var(--text-muted); cursor: not-allowed; }
        .pe-body { padding: 16px 12px; display: flex; flex-direction: column; gap: 12px; }
        .pe-avatar-section { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 0; cursor: pointer; }
        .pe-avatar { width: 72px; height: 72px; border-radius: 50%; background: linear-gradient(135deg, #1d4ed8, #2563eb); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 28px; font-weight: 700; overflow: hidden; position: relative; }
        .pe-avatar img { width: 100%; height: 100%; object-fit: cover; }
        .pe-avatar-camera { position: absolute; bottom: 28px; right: calc(50% - 36px - 14px); width: 24px; height: 24px; border-radius: 50%; background: var(--primary); color: #fff; display: flex; align-items: center; justify-content: center; border: 2px solid var(--bg-elevated); }
        .pe-avatar-hint { font-size: 12px; color: var(--text-muted); }
        .pe-section { padding: 0; overflow: hidden; }
        .pe-section-title { padding: 12px 16px 0; font-size: 13px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; }
        .pe-field { display: flex; align-items: center; gap: 10px; padding: 14px 16px; border-bottom: 1px solid var(--line-soft); }
        .pe-field:last-child { border-bottom: none; }
        .pe-field-left { display: flex; align-items: center; gap: 8px; width: 90px; flex-shrink: 0; }
        .pe-field-icon { color: var(--text-muted); }
        .pe-field-label { font-size: 14px; color: var(--ink); }
        .pe-field-input { flex: 1; border: none; background: none; outline: none; font-size: 14px; color: var(--ink); text-align: right; padding: 4px 0; }
        .pe-field-value { flex: 1; text-align: right; font-size: 14px; color: var(--text-muted); }
        .pe-field-level { color: var(--primary); font-weight: 600; }
        .pe-field-radio { flex: 1; display: flex; gap: 8px; justify-content: flex-end; }
        .pe-radio-btn { padding: 4px 12px; border-radius: 999px; font-size: 13px; border: 1px solid var(--line); background: transparent; color: var(--text-muted); cursor: pointer; transition: all .15s; }
        .pe-radio-active { border-color: var(--primary); color: var(--primary); background: rgba(37,99,235,.08); }
        .pe-address-row { display: flex; gap: 8px; padding: 12px 16px; border-bottom: 1px solid var(--line-soft); }
        .pe-address-select { flex: 1; padding: 8px 10px; border: 1px solid var(--line); border-radius: 8px; font-size: 13px; color: var(--ink); background: var(--bg); outline: none; }
        .pe-address-select:disabled { opacity: 0.4; cursor: not-allowed; }
        .pe-save-btn { width: 100%; margin-top: 8px; height: 46px; border: none; border-radius: 12px; background: linear-gradient(135deg, #1d4ed8, #2563eb); color: #fff; font-size: 16px; font-weight: 700; cursor: pointer; transition: all .2s; }
        .pe-save-btn:active { transform: scale(.98); }
        .pe-save-btn:disabled { opacity: 0.6; cursor: not-allowed; }
      `}</style>
    </div>
  )
}
