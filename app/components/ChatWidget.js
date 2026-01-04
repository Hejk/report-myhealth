'use client';

import { useState } from 'react';
import { MessageCircle, Send, User, Bot, X } from 'lucide-react';
import styles from './chat.module.css';

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([
        { role: 'assistant', content: '您好！我是您的AI健康顾问。关于体检报告或健康问题，随时问我。' }
    ]);
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        // Real RAG Call
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-invite-code': localStorage.getItem('invite_code') || ''
                },
                body: JSON.stringify({ message: input.trim() }),
            });

            const data = await response.json();
            setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'assistant', content: "系统连接失败，请稍后再试。" }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Floating Button */}
            <button
                className={styles.fab}
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={28} />}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className={styles.chatWindow}>
                    <div className={styles.header}>
                        <div className={styles.avatar}>
                            <Bot size={20} color="white" />
                        </div>
                        <span>AI 全科医生 (24h)</span>
                    </div>

                    <div className={styles.content}>
                        {messages.map((m, i) => (
                            <div key={i} className={`${styles.message} ${styles[m.role]}`}>
                                {m.content}
                            </div>
                        ))}
                        {isLoading && <div className={styles.typing}>AI 正在查询知识库...</div>}
                    </div>

                    <div className={styles.inputArea}>
                        <input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && handleSend()}
                            placeholder="例如：尿酸高不能吃什么？"
                            className={styles.input}
                        />
                        <button onClick={handleSend} className={styles.sendBtn}>
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
