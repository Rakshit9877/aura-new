import { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Mic, MicOff, Volume2 } from 'lucide-react';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';

const ChatPanel = ({ 
  messages, 
  onSendMessage, 
  onSendAudio,
  isSending, 
  disabled,
  isAudioMode = false,
  isRecording = false,
  onStartRecording,
  onStopRecording,
  isTranscribing = false,
  autoPlayAudio = true,
  onAudioPlay,
  onAudioEnd,
}) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isSending, isTranscribing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isSending && !disabled) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleRecordToggle = () => {
    console.log('[ChatPanel] Record toggle clicked, isRecording:', isRecording, 'isAudioMode:', isAudioMode);
    if (isRecording) {
      console.log('[ChatPanel] Stopping recording...');
      onStopRecording?.();
    } else {
      console.log('[ChatPanel] Starting recording...');
      onStartRecording?.();
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-950 overflow-hidden">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 flex items-center justify-center border border-slate-800">
                <Send className="w-7 h-7 text-blue-400" />
              </div>
              <p className="text-slate-400 font-medium">Start the conversation</p>
              <p className="text-slate-500 text-sm mt-1">
                {isAudioMode ? 'Use the mic button to speak' : 'Type a message below'}
              </p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message, index) => (
              <MessageBubble
                key={index}
                role={message.role}
                content={message.content}
                audioUrl={message.audioUrl}
                autoPlayAudio={autoPlayAudio && index === messages.length - 1 && message.role === 'assistant'}
                onAudioPlay={onAudioPlay}
                onAudioEnd={onAudioEnd}
              />
            ))}
            {isTranscribing && (
              <div className="flex items-center gap-2 text-slate-400 text-sm px-4 py-2 bg-slate-900/50 rounded-lg w-fit">
                <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                <span>Transcribing...</span>
              </div>
            )}
            {isSending && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-3 border-t border-slate-800/50 bg-slate-900/50">
        <div className="flex items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isAudioMode ? "Or type here..." : "Type your message..."}
              disabled={disabled || isSending || isRecording}
              rows={1}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 resize-none min-h-[48px] max-h-32 transition-colors"
              style={{
                height: 'auto',
                minHeight: '48px',
              }}
            />
          </div>
          <button
            type="submit"
            disabled={!input.trim() || isSending || disabled || isRecording}
            className="h-12 w-12 flex items-center justify-center rounded-xl bg-blue-500 hover:bg-blue-400 text-white transition-all disabled:opacity-30 disabled:bg-slate-700 shadow-lg shadow-blue-500/20 disabled:shadow-none"
          >
            {isSending ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
        <p className="text-xs text-slate-500 mt-2 text-center">
          {isAudioMode 
            ? 'Use mic on left to speak, or type here'
            : 'Enter to send · Shift+Enter for new line'
          }
        </p>
      </form>
    </div>
  );
};

export default ChatPanel;
