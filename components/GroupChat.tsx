import React, { useState, useEffect, useRef } from 'react';
import { Group, Message, User } from '../types';
import { Icons } from './ui/Icons';

interface GroupChatProps {
  group: Group;
  currentUser: User;
  messages: Message[];
  onSendMessage: (text: string) => void;
}

const GroupChat: React.FC<GroupChatProps> = ({ group, currentUser, messages, onSendMessage }) => {
  const [text, setText] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!text.trim()) return;
    onSendMessage(text);
    setText('');
  };

  // If group is restricted and user is not admin
  const isReadOnly = group.isRestricted && currentUser.role !== 'ADMIN';

  return (
    <div className="flex flex-col h-full bg-[#e5ddd5]">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-20">
        <div className="text-center my-4">
           <span className="bg-white/60 text-slate-600 text-xs py-1 px-3 rounded shadow-sm">
             {group.description}
           </span>
        </div>
        
        {messages.map((msg) => {
          const isMe = msg.userId === currentUser.id;
          return (
            <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
              <div 
                className={`max-w-[80%] p-2 rounded-lg shadow-sm relative text-sm ${
                  isMe ? 'bg-village-light text-slate-800 rounded-tr-none' : 'bg-white text-slate-800 rounded-tl-none'
                }`}
              >
                {!isMe && <p className="text-[10px] font-bold text-orange-600 mb-0.5">{msg.userName}</p>}
                <p>{msg.content}</p>
                <span className="text-[9px] text-slate-400 block text-right mt-1">
                  {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Input Area - Fixed at bottom of the main container (Layout handles the page bottom) */}
      <div className="bg-white p-2 flex items-center gap-2 border-t border-slate-200">
        {isReadOnly ? (
          <div className="w-full text-center py-3 text-slate-500 text-sm bg-slate-50 rounded italic">
            <Icons.Lock className="inline w-4 h-4 mr-1" />
            केवल एडमिन संदेश भेज सकते हैं
          </div>
        ) : (
          <>
            <input 
              type="text" 
              className="flex-1 bg-slate-100 rounded-full py-2 px-4 outline-none focus:ring-1 focus:ring-village-green"
              placeholder="संदेश लिखें..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              disabled={!text.trim()}
              className="bg-village-green text-white p-2.5 rounded-full disabled:opacity-50 hover:bg-village-darkGreen transition-colors"
            >
              <Icons.Send size={20} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default GroupChat;