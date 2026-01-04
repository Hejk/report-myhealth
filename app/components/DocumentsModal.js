'use client';
import { X, BookOpen, Camera, Shield, FileText } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function DocumentsModal({ onClose }) {
    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(5px)',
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
                    maxWidth: '800px',
                    maxHeight: '85vh',
                    display: 'flex',
                    flexDirection: 'column',
                    background: '#ffffff',
                    color: '#1f2937',
                    overflow: 'hidden',
                    position: 'relative'
                }}
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div style={{
                    padding: '20px',
                    borderBottom: '1px solid #e5e7eb',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '10px', color: '#111827' }}>
                        <BookOpen size={24} color="#0ea5e9" />
                        使用指南与文档
                    </h2>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: '#6b7280'
                        }}
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div style={{ overflowY: 'auto', padding: '30px', display: 'flex', flexDirection: 'column', gap: '30px' }}>

                    <section>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px', color: '#111827' }}>
                            <Camera size={20} color="#0ea5e9" />
                            如何拍摄清晰的体检报告？
                        </h3>
                        <div style={{ background: '#f9fafb', padding: '15px', borderRadius: '8px', fontSize: '0.95rem', lineHeight: '1.6' }}>
                            <ul style={{ paddingLeft: '20px', margin: 0 }}>
                                <li><strong>光线充足</strong>：请在光线明亮的地方拍摄，避免阴影遮挡文字。</li>
                                <li><strong>垂直拍摄</strong>：尽量保持手机与纸面平行，防止透视变形。</li>
                                <li><strong>聚焦清晰</strong>：点击屏幕对焦，确保文字锐利，不模糊。</li>
                                <li><strong>分段拍摄</strong>：如果报告很长，建议切分成多张图片上传，不要强行拍在一张里。</li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px', color: '#111827' }}>
                            <FileText size={20} color="#10b981" />
                            常见指标简易解读
                        </h3>
                        <div style={{ fontSize: '0.95rem', lineHeight: '1.6', color: '#374151' }}>
                            <p>MediExplain AI 会自动识别并解释以下常见类别：</p>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
                                <div style={{ padding: '10px', background: '#f0f9ff', borderRadius: '6px' }}>🩸 <strong>血常规</strong>：白细胞（炎症）、红细胞（贫血）、血小板（凝血）。</div>
                                <div style={{ padding: '10px', background: '#f0fdf4', borderRadius: '6px' }}>🍺 <strong>肝功能</strong>：转氨酶（肝损伤）、胆红素（黄疸）。</div>
                                <div style={{ padding: '10px', background: '#fffbeb', borderRadius: '6px' }}>🥨 <strong>肾功能</strong>：肌酐、尿素氮、尿酸（痛风风险）。</div>
                                <div style={{ padding: '10px', background: '#fef2f2', borderRadius: '6px' }}>🍩 <strong>血脂血糖</strong>：甘油三酯、胆固醇、空腹血糖。</div>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px', color: '#111827' }}>
                            <Shield size={20} color="#6366f1" />
                            隐私与免责声明
                        </h3>
                        <div style={{ fontSize: '0.9rem', color: '#6b7280', lineHeight: '1.6' }}>
                            <p><strong>隐私承诺</strong>：您的上传的图片和生成的数据仅用于即时分析，不会被用于训练公共模型。如果是“高级版”用户，数据将加密存储于私有云空间。</p>
                            <p style={{ marginTop: '10px' }}><strong>免责声明</strong>：MediExplain AI 提供的解读仅供参考，不构成医疗诊断建议。AI 可能会产生幻觉或识别错误，请务必以医生出具的正式报告和诊断为准。如有身体不适，请及时就医。</p>
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
}
