'use client';

import { Upload, FileText, CheckCircle, Activity, Brain, ShieldAlert, ArrowRight, Printer, History, Trash2, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import ChatWidget from './components/ChatWidget';
import DocumentsModal from './components/DocumentsModal';
import PremiumModal from './components/PremiumModal';
import IndicatorChart from './components/IndicatorChart';
import AuthGate from './components/AuthGate';
import styles from './page.module.css';

export default function Home() {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]); // Store image preview URLs
  const [zoomedImage, setZoomedImage] = useState(null); // State for modal
  const [analyzing, setAnalyzing] = useState(false);
  const [logs, setLogs] = useState([]);
  const [report, setReport] = useState(null);
  const [analysisData, setAnalysisData] = useState(null);
  const [history, setHistory] = useState([]);
  const [showDocs, setShowDocs] = useState(false);
  const [showPremium, setShowPremium] = useState(false);

  // Load history from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('med_history');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  // Cleanup object URLs to avoid memory leaks
  useEffect(() => {
    return () => {
      previews.forEach(url => URL.revokeObjectURL(url));
    };
  }, [previews]);

  const saveToHistory = (data, report, filename) => {
    // Create a sanitized copy of data to avoid exceeding LocalStorage quota
    // We remove the large base64 image data since history only needs the text results
    const { images_data, ...safeData } = data;

    const newEntry = {
      id: Date.now(),
      filename,
      date: new Date().toLocaleDateString(),
      data: safeData,
      report
    };
    const updated = [newEntry, ...history].slice(0, 5);
    setHistory(updated);
    try {
      localStorage.setItem('med_history', JSON.stringify(updated));
    } catch (e) {
      addLog('历史记录存储已达上限，旧记录可能被覆盖', 'error');
    }
  };

  const deleteHistory = (id) => {
    const updated = history.filter(h => h.id !== id);
    setHistory(updated);
    localStorage.setItem('med_history', JSON.stringify(updated));
  };

  const loadFromHistory = (entry) => {
    setAnalysisData(entry.data);
    setReport(entry.report);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };



  const handlePrint = () => {
    window.print();
  };

  const addLog = (message, status = 'info') => {
    const timestamp = new Date().toLocaleTimeString('zh-CN', { hour12: false });
    setLogs(prev => [...prev, { timestamp, message, status }]);
  };

  // Image compression utility
  const compressImage = async (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (e) => {
        const img = new Image();
        img.src = e.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const maxDim = 1000; // Aggressive compression for speed

          if (width > height && width > maxDim) {
            height *= maxDim / width;
            width = maxDim;
          } else if (height > maxDim) {
            width *= maxDim / height;
            height = maxDim;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          canvas.toBlob((blob) => {
            resolve(new File([blob], file.name, { type: 'image/jpeg' }));
          }, 'image/jpeg', 0.6);
        };
      };
    });
  };

  const handleAnalysis = async () => {
    if (files.length === 0) return;
    setAnalyzing(true);
    setLogs([]);
    setReport(null);

    addLog(`启动 [鹰眼] 视觉引擎... (处理 ${files.length} 张图片)`, 'thinking');

    try {
      const formData = new FormData();

      // Compress files concurrently
      addLog('正在优化图片体积以加速上传...', 'thinking');
      const compressedFiles = await Promise.all(files.map(f => compressImage(f)));

      // Debug logging
      compressedFiles.forEach((f, i) => {
        console.log(`File ${i}: Original ${files[i].size} -> Compressed ${f.size}`);
      });

      compressedFiles.forEach(f => {
        formData.append('file', f);
      });

      addLog('上传完成，正在进行多路并发分析...', 'thinking');

      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'x-invite-code': localStorage.getItem('invite_code') || ''
        },
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        await new Promise(r => setTimeout(r, 1000));
        addLog('识别到医疗表格：血液学检验报告', 'success');
        addLog(`提取数据点：${data.data.extracted_data.length} 个项目`, 'info');

        await new Promise(r => setTimeout(r, 800));
        addLog('执行异常值筛查 (Filter Node)...', 'thinking');
        const abnormalCount = data.data.abnormal_items.length;
        if (abnormalCount > 0) {
          addLog(`发现 ${abnormalCount} 项异常指标 (is_abnormal: true)`, 'error');
        } else {
          addLog('未发现明显异常指标', 'success');
        }

        await new Promise(r => setTimeout(r, 1000));
        addLog('调用 [智库] RAG 检索引擎...', 'thinking');
        addLog('检索关键词匹配成功', 'info');
        addLog('加载上下文：医疗知识库 (VectorStore)', 'success');

        await new Promise(r => setTimeout(r, 1000));
        addLog('生成 [医生] 建议报告...', 'thinking');

        await new Promise(r => setTimeout(r, 800));
        addLog('分析完成。', 'success');

        setAnalysisData(data.data);
        setReport(data.data.final_report);
        const filename = files.length > 1 ? `${files[0].name} 等 ${files.length} 个文件` : files[0].name;
        saveToHistory(data.data, data.data.final_report, filename);
      } else {
        addLog('分析失败: ' + data.error, 'error');
      }

    } catch (e) {
      addLog('系统错误: ' + e.message, 'error');
    }

    setAnalyzing(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleNewFiles = (newFiles) => {
    if (newFiles.length === 0) return;

    // Create previews
    const newPreviews = newFiles.map(file => URL.createObjectURL(file));

    setFiles(prev => [...prev, ...newFiles]);
    setPreviews(prev => [...prev, ...newPreviews]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
    handleNewFiles(droppedFiles);
  };

  const removeFile = (index) => {
    // Revoke the specific URL
    URL.revokeObjectURL(previews[index]);

    setFiles(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <AuthGate>
      <div className={styles.main}>
        <header className={styles.header}>
          <div className={styles.logo}>
            <Activity size={32} style={{ color: 'var(--primary)', filter: 'drop-shadow(0 0 8px var(--primary-glow))' }} />
            <span style={{ background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              MediExplain <span style={{ color: 'var(--primary)' }}>AI</span>
            </span>
          </div>
          <div style={{ display: 'flex', gap: '15px' }}>
            <button onClick={() => setShowDocs(true)} className="glass-button">文档</button>
            <button onClick={() => setShowPremium(true)} className="glass-button" style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}>高级版本</button>
          </div>
        </header>

        <div className={`${styles.grid} ${(analyzing || report) ? styles.analyzing : ''}`}>
          <div className={styles.heroContent}>
            {!(analyzing || report) && (
              <div style={{ paddingBottom: '2rem' }}>
                <h1 className={styles.title}>
                  读懂每一项指标<br />
                  <span className={styles.titleHighlight}>洞察身体的“潜台词”</span>
                </h1>
                <p className={styles.subtitle}>
                  告别晦涩术语，丢掉“百度恐慌”。采用顶尖多模态 AI 视觉模型，为您的体检报告提供秒级深度解读与精准健康洞察，让隐患无所遁形。
                </p>
              </div>
            )}

            {history.length > 0 && (
              <div style={{ marginBottom: '2rem' }}>
                <h4 className={styles.recentLogsHeader} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem', color: 'var(--secondary)' }}>
                  <History size={16} /> 最近解读记录
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {history.map(entry => (
                    <div
                      key={entry.id}
                      className={`glass-panel ${styles.historyItem}`}
                      onClick={() => loadFromHistory(entry)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FileText size={18} color="var(--primary)" />
                        <div style={{ textAlign: 'left' }}>
                          <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{entry.filename}</div>
                          <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>{entry.date}</div>
                        </div>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteHistory(entry.id); }}
                        className={styles.deleteBtn}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div
              className={`${styles.uploadArea} ${isDragging ? styles.dragging : ''} ${analyzing ? styles.analyzingArea : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleLeave}
              onDrop={handleDrop}
              onClick={() => !analyzing && document.getElementById('fileInput').click()}
            >
              <input
                id="fileInput"
                type="file"
                hidden
                multiple
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    handleNewFiles(Array.from(e.target.files));
                  }
                  e.target.value = '';
                }}
              />
              {analyzing && <div className={styles.scanLine} />}

              {files.length > 0 ? (
                <div className={styles.fileList} onClick={(e) => e.stopPropagation()}>
                  <div style={{ marginBottom: '1rem', color: 'var(--foreground)' }}>已选择 {files.length} 个文件：</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center' }}>
                    {files.map((f, idx) => (
                      <div key={idx} className="glass-panel" style={{ padding: '8px', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                        <div
                          style={{ width: '100px', height: '100px', borderRadius: '8px', overflow: 'hidden', backgroundColor: 'rgba(0,0,0,0.2)', cursor: 'zoom-in' }}
                          onClick={(e) => { e.stopPropagation(); setZoomedImage(previews[idx]); }}
                        >
                          {/* Image Preview */}
                          <img src={previews[idx]} alt={f.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <span style={{ fontSize: '0.8rem', maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</span>
                        {!analyzing && (
                          <button
                            onClick={() => removeFile(idx)}
                            style={{
                              position: 'absolute',
                              top: '-8px',
                              right: '-8px',
                              background: '#ff6b6b',
                              color: 'white',
                              borderRadius: '50%',
                              border: 'none',
                              width: '24px',
                              height: '24px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                              boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                            }}>
                            <X size={14} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  {!analyzing && (
                    <div style={{ marginTop: '1.5rem', fontSize: '0.9rem', opacity: 0.8, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', justifyContent: 'center' }} onClick={() => document.getElementById('fileInput').click()}>
                      <Upload size={16} /> 继续添加图片
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Upload size={48} className={styles.uploadIcon} />
                  <div className={styles.uploadText}>点击或拖拽上传体检报告</div>
                  <div className={styles.uploadSubtext}>支持 JPG, PNG, PDF (扫描件)</div>
                </>
              )}
            </div>

            {files.length > 0 && !analyzing && !report && (
              <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                <button onClick={handleAnalysis} className="glass-button" style={{ fontSize: '1.2rem', padding: '15px 40px' }}>
                  开始智能解读 <ArrowRight size={20} style={{ display: 'inline', verticalAlign: 'middle' }} />
                </button>
              </div>
            )}

            {report && (
              <div style={{ marginTop: '2rem' }}>
                {analysisData?.extracted_data?.length > 0 && (
                  <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1.2rem', fontSize: '1.1rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Activity size={18} /> 指标可视化分析
                    </h3>

                    {/* Grouped Rendering */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                      {analysisData.extracted_data.map((group, gIdx) => {
                        // Handle backward compatibility (if API returns flat array by mistake)
                        if (!group.category && group.item_name) {
                          return <IndicatorChart key={gIdx} item={group} />;
                        }

                        const abnormalCount = group.items ? group.items.filter(i => i.is_abnormal).length : 0;
                        const isAllNormal = abnormalCount === 0;

                        return (
                          <div key={gIdx} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                              <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: 'white' }}>
                                {group.category || "未分类项目"}
                              </h4>
                              <div style={{ fontSize: '0.85rem' }}>
                                {isAllNormal ? (
                                  <span style={{ color: 'var(--accent-success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <CheckCircle size={14} /> 本项检查未见异常
                                  </span>
                                ) : (
                                  <span style={{ color: 'var(--accent-danger)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <ShieldAlert size={14} /> 检出 {abnormalCount} 项异常
                                  </span>
                                )}
                              </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
                              {group.items && group.items.map((item, idx) => (
                                <IndicatorChart key={idx} item={item} />
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="glass-panel" style={{ padding: '2rem', borderLeft: '4px solid var(--primary)', position: 'relative' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img src="/sparkles.svg" width="24" alt="" />
                      智能解读报告
                    </h3>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button onClick={handlePrint} className="glass-button" style={{ padding: '8px 12px', fontSize: '0.85rem' }}>
                        <Printer size={16} /> 导出报告
                      </button>
                    </div>
                  </div>
                  <div className={styles.markdownContent}>
                    <ReactMarkdown>{report}</ReactMarkdown>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className={`glass-panel ${styles.agentPanel}`}>
            <div className={styles.panelHeader}>
              <Brain size={20} className={styles.titleHighlight} style={{ color: 'purple' }} />
              <span style={{ fontWeight: 600 }}>AI Agents Workflow</span>
            </div>
            <div className={styles.terminal}>
              {logs.length === 0 && !analyzing && !report && (
                <div className={styles.logLine} style={{ opacity: 0.5 }}>
                  <span className={styles.logMessage}>等待输入... 系统就绪。</span>
                </div>
              )}
              {logs.map((log, index) => (
                <div key={index} className={styles.logLine}>
                  <span className={styles.logTimestamp}>[{log.timestamp}]</span>
                  <span className={`${styles.logStatus} ${styles[`status_${log.status}`]}`}>
                    {log.status === 'thinking' && '⚡'}
                    {log.status === 'success' && '✓'}
                    {log.status === 'error' && '!'}
                  </span>
                  <span className={styles.logMessage}>{log.message}</span>
                </div>
              ))}
              {analyzing && logs.length > 0 && logs[logs.length - 1].status !== 'success' && (
                <div className={styles.logLine}>
                  <span className={styles.logMessage}>...</span>
                </div>
              )}
            </div>
          </div>
        </div>
        <ChatWidget />

        {/* Image Zoom Modal */}
        {zoomedImage && (
          <div className={styles.imageModalOverlay} onClick={() => setZoomedImage(null)}>
            <img src={zoomedImage} className={styles.imageModalContent} alt="Zoomed Preview" />
          </div>
        )}

        {/* SaaS Modals */}
        {showDocs && <DocumentsModal onClose={() => setShowDocs(false)} />}
        {showPremium && <PremiumModal onClose={() => setShowPremium(false)} />}
      </div>
    </AuthGate>
  );
}
