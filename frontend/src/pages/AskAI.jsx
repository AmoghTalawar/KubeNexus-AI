import { useState, useRef, useEffect } from 'react';
import { useAskAiSimulation } from '../hooks/useMetricsStream';

const presetQuestions = [
  { icon: 'bolt', text: 'Why is auth-service slow?' },
  { icon: 'troubleshoot', text: 'Diagnose recent crashloop' },
  { icon: 'summarize', text: 'Summarize ingress errors' },
];

export default function AskAI() {
  const [input, setInput] = useState('');
  const { messages, isTyping, simulateAiResponse } = useAskAiSimulation();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSubmit = (e, presetText = null) => {
    e?.preventDefault();
    const textToSend = presetText || input;
    if (!textToSend.trim() || isTyping) return;
    
    simulateAiResponse(textToSend);
    setInput('');
  };

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-56px)] relative">
      <main className="flex-grow overflow-y-auto bg-background flex flex-col items-center pt-xl pb-[180px] px-lg">
        <div className="w-full max-w-[800px] flex flex-col gap-xl">
          
          {messages.map((msg, idx) => (
            msg.role === 'user' ? (
              <div key={idx} className="self-end bg-void-surface border border-outline-variant/30 rounded-2xl rounded-tr-sm p-lg max-w-[85%] shadow-sm">
                <p className="font-body-lg text-body-lg text-on-surface">{msg.text}</p>
              </div>
            ) : (
              <div key={idx} className="self-start bg-void-surface border border-outline-variant border-l-[4px] border-l-primary rounded-2xl rounded-tl-sm p-lg max-w-[90%] shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
                <div className="flex items-center gap-sm mb-md text-primary font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[18px]">psychology</span>
                  <span>Nexus Analysis Complete</span>
                </div>
                <p className="font-body-base text-body-base text-on-surface mb-md">
                  {msg.text}
                </p>
                
                {msg.analysisComplete && (
                  <div className="bg-void-abyss border border-outline-variant/50 rounded-lg p-md mb-md">
                    <div className="flex items-start gap-md">
                      <span className="material-symbols-outlined text-signal-warning mt-1">warning</span>
                      <div>
                        <h4 className="font-headline-xl text-headline-xl text-on-surface mb-xs text-[16px]">Connection Pool Exhaustion</h4>
                        <p className="font-body-base text-body-base text-text-muted">
                          Pod <span className="font-label-sm text-label-sm text-text-code bg-void-elevated px-1 py-0.5 rounded">auth-service-7f8b9d-4x2kl</span> is reporting 100% connection pool utilization. Upstream <span className="font-label-sm text-label-sm text-text-code bg-void-elevated px-1 py-0.5 rounded">postgres-auth-primary</span> is showing increased CPU contention.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {msg.hasTable && (
                  <div className="border border-outline-variant/50 rounded-lg overflow-hidden bg-void-abyss">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-void-surface border-b border-outline-variant/50 text-text-muted font-label-sm text-label-sm">
                          <th className="py-sm px-md font-medium">Pod Name</th>
                          <th className="py-sm px-md font-medium">CPU (cores)</th>
                          <th className="py-sm px-md font-medium">% Limit</th>
                        </tr>
                      </thead>
                      <tbody className="font-label-sm text-label-sm">
                        {msg.tableData.map((row, i) => (
                          <tr key={i} className={`${row.alt ? 'bg-void-elevated ' : ''}border-b border-outline-variant/30 hover:bg-void-highlight/20 transition-colors group`}>
                            <td className="py-md px-md text-text-code relative">
                              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-secondary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                              {row.name}
                            </td>
                            <td className="py-md px-md text-on-surface">{row.cpu}</td>
                            <td className={`py-md px-md ${row.color}`}>{row.pct}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )
          ))}

          {isTyping && (
             <div className="self-start bg-void-surface border border-outline-variant border-l-[4px] border-l-primary rounded-2xl rounded-tl-sm p-lg max-w-[90%] shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
                <div className="flex items-center gap-sm text-primary font-label-sm text-label-sm animate-pulse">
                  <span className="material-symbols-outlined text-[18px]">psychology</span>
                  <span>Nexus AI is thinking...</span>
                </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 right-0 p-xl pt-32 bg-gradient-to-t from-background via-background/90 to-transparent flex flex-col items-center pointer-events-none">
        <div className="w-full max-w-[800px] pointer-events-auto">
          <div className="flex flex-wrap gap-sm mb-md justify-center">
            {presetQuestions.map((q, i) => (
              <button key={i} onClick={(e) => handleSubmit(e, q.text)} className="px-md py-sm rounded-full border border-outline-variant/50 bg-void-surface text-text-muted hover:border-secondary hover:text-secondary hover:bg-void-highlight/20 transition-all cursor-pointer text-label-sm font-label-sm flex items-center gap-xs">
                <span className="material-symbols-outlined text-[14px]">{q.icon}</span>
                {q.text}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="flex items-center bg-void-surface border border-outline-variant rounded-xl px-md py-sm focus-within:border-secondary focus-within:shadow-[0_0_20px_rgba(116,255,225,0.15)] transition-all shadow-lg relative">
            <span className="material-symbols-outlined text-text-muted ml-sm mr-md">psychology</span>
            <input
              className="bg-transparent border-none outline-none flex-grow text-on-surface font-body-lg text-body-lg placeholder-text-muted/60 py-sm focus:ring-0"
              placeholder="Ask KubeNexus AI about your clusters, metrics, or anomalies..."
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isTyping}
            />
            <button type="submit" disabled={isTyping || !input.trim()} className="p-sm text-text-muted hover:text-secondary disabled:opacity-50 transition-colors rounded-full hover:bg-void-highlight/30 flex items-center justify-center">
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
          <div className="text-center mt-sm text-text-muted/50 font-label-sm text-[10px]">AI can make mistakes. Verify critical actions via direct terminal access.</div>
        </div>
      </div>
    </div>
  );
}
