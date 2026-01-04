import { useState, useEffect } from 'react';
import { Lock } from 'lucide-react';

export default function AuthGate({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [inputCode, setInputCode] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage on mount
        const savedCode = localStorage.getItem('invite_code');
        if (savedCode) {
            verifyCode(savedCode);
        } else {
            setLoading(false);
        }
    }, []);

    const verifyCode = async (code) => {
        setLoading(true);
        try {
            // Real Server-Side Verification
            const response = await fetch('/api/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code })
            });

            if (response.ok) {
                localStorage.setItem('invite_code', code);
                setIsAuthenticated(true);
                setError('');
            } else {
                setError('验证失败：邀请码错误');
                setIsAuthenticated(false);
                // Don't auto-clear input so user can fix typo
            }
        } catch (e) {
            setError('网络错误，请稍后重试');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputCode.trim().length > 0) {
            verifyCode(inputCode.trim());
        }
    };

    if (loading) {
        return (
            <div style={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#0f172a',
                color: '#fff'
            }}>
                Loading...
            </div>
        );
    }

    if (isAuthenticated) {
        return children;
    }

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(15, 23, 42, 0.98)',
            backdropFilter: 'blur(10px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
        }}>
            <div style={{
                background: 'rgba(30, 41, 59, 0.7)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '2.5rem',
                borderRadius: '24px',
                maxWidth: '400px',
                width: '100%',
                textAlign: 'center',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
            }}>
                <div style={{
                    background: 'rgba(56, 189, 248, 0.1)',
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem auto'
                }}>
                    <Lock size={32} color="#38bdf8" />
                </div>

                <h2 style={{ color: '#fff', marginBottom: '0.5rem', fontSize: '1.5rem' }}>
                    体验邀请
                </h2>
                <p style={{ color: '#94a3b8', marginBottom: '2rem', lineHeight: '1.6' }}>
                    本项目目前处于内部预览阶段。<br />
                    请输入<span style={{ color: '#38bdf8' }}>邀请码</span>以解锁完整功能。
                </p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input
                        type="text"
                        value={inputCode}
                        onChange={(e) => setInputCode(e.target.value)}
                        placeholder="输入邀请码"
                        style={{
                            background: 'rgba(15, 23, 42, 0.6)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            padding: '1rem',
                            borderRadius: '12px',
                            color: '#fff',
                            fontSize: '1rem',
                            textAlign: 'center',
                            outline: 'none',
                            letterSpacing: '2px'
                        }}
                    />

                    <button
                        type="submit"
                        className="glass-button"
                        style={{
                            width: '100%',
                            justifyContent: 'center',
                            background: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
                            border: 'none',
                            padding: '1rem'
                        }}
                    >
                        解锁体验
                    </button>
                </form>

                <p style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: '#64748b' }}>
                    如需获取邀请码，请联系开发者
                </p>
            </div>
        </div>
    );
}
