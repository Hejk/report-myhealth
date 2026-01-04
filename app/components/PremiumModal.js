'use client';
import { X, Crown, CheckCircle, Zap, Cloud, Users, ArrowRight } from 'lucide-react';

export default function PremiumModal({ onClose }) {
    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px'
        }} onClick={onClose}>
            <div
                className="glass-panel"
                style={{
                    width: '100%',
                    maxWidth: '900px',
                    display: 'flex',
                    background: '#0f172a', // Dark theme for premium feel
                    color: 'white',
                    overflow: 'hidden',
                    borderRadius: '24px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }}
                onClick={e => e.stopPropagation()}
            >
                {/* Left Side: Visual/Marketing */}
                <div style={{
                    flex: '1',
                    background: 'linear-gradient(135deg, #4f46e5 0%, #0ea5e9 100%)',
                    padding: '40px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                }} className="premium-sidebar">
                    {/* Decorative background elements */}
                    <div style={{ position: 'absolute', top: '-50px', left: '-50px', width: '200px', height: '200px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                    <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', width: '150px', height: '150px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>

                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: '600', opacity: 0.9, marginBottom: '10px' }}>MediExplain Pro</div>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', lineHeight: '1.1', marginBottom: '20px' }}>
                            升级您的<br />健康管理方式
                        </h2>
                        <p style={{ fontSize: '1.1rem', opacity: 0.9, lineHeight: '1.6' }}>
                            不仅仅是解读报告，更是您全家人的终身健康管家。
                        </p>
                    </div>
                </div>

                {/* Right Side: Features & Pricing */}
                <div style={{ flex: '1.5', padding: '40px', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
                        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af' }}><X size={24} /></button>
                    </div>

                    <div style={{ marginBottom: '30px' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Crown size={28} color="#fbbf24" fill="#fbbf24" />
                            会员专属权益
                        </h3>

                        <div style={{ display: 'grid', gap: '20px' }}>
                            <FeatureItem
                                icon={<Cloud size={20} color="#0ea5e9" />}
                                title="云端健康档案"
                                desc="永久保存所有体检记录，随时随地查阅，设备丢失也不怕。"
                            />
                            <FeatureItem
                                icon={<ActivityChartIcon />}
                                title="健康趋势分析"
                                desc="自动抓取历年数据，生成血压、血糖等关键指标的长期走势图。"
                            />
                            <FeatureItem
                                icon={<Users size={20} color="#ec4899" />}
                                title="家庭账户管理"
                                desc="一个账号守护全家，为父母、子女建立独立的健康档案。"
                            />
                            <FeatureItem
                                icon={<Zap size={20} color="#eab308" />}
                                title="极速优先通道"
                                desc="高峰期免排队，分析速度提升 50%，支持更高清原图上传。"
                            />
                        </div>
                    </div>

                    <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '15px' }}>
                            <div>
                                <span style={{ fontSize: '2rem', fontWeight: '700', color: 'white' }}>¥199</span>
                                <span style={{ color: '#9ca3af' }}> / 年</span>
                            </div>
                            <div style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#34d399', padding: '4px 10px', borderRadius: '12px', fontSize: '0.85rem' }}>
                                每天仅需 0.5 元
                            </div>
                        </div>
                        <button style={{
                            width: '100%',
                            padding: '16px',
                            background: 'linear-gradient(to right, #4f46e5, #0ea5e9)',
                            border: 'none',
                            borderRadius: '12px',
                            color: 'white',
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '10px',
                            transition: 'transform 0.2s'
                        }}
                            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.02)'}
                            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            立即开通会员 <ArrowRight size={20} />
                        </button>
                        <p style={{ textAlign: 'center', fontSize: '0.8rem', color: '#6b7280', marginTop: '10px' }}>
                            演示模式：点击按钮不会实际扣费
                        </p>
                    </div>
                </div>
            </div>

            {/* Mobile css override style block */}
            <style jsx global>{`
        @media (max-width: 768px) {
          .premium-sidebar {
            display: none !important;
          }
        }
      `}</style>
        </div>
    );
}

function FeatureItem({ icon, title, desc }) {
    return (
        <div style={{ display: 'flex', gap: '15px' }}>
            <div style={{
                width: '40px', height: '40px',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.05)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0
            }}>
                {icon}
            </div>
            <div>
                <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '4px', color: '#f3f4f6' }}>{title}</h4>
                <p style={{ fontSize: '0.85rem', color: '#9ca3af', lineHeight: '1.4' }}>{desc}</p>
            </div>
        </div>
    );
}

function ActivityChartIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 3v18h18" />
            <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
        </svg>
    );
}
