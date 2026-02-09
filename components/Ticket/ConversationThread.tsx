
import React, { useState, useRef, useEffect } from 'react';
import { Ticket, Message, User, UserRole } from '../../types';
import { MOCK_USERS } from '../../constants';
import { Badge } from '../common/Badge';

interface ConversationThreadProps {
  ticket: Ticket;
  messages: Message[];
  currentUser: User;
  onAddMessage: (body: string, isInternal: boolean) => void;
}

export const ConversationThread: React.FC<ConversationThreadProps> = ({ 
  ticket, 
  messages, 
  currentUser, 
  onAddMessage 
}) => {
  const [replyText, setReplyText] = useState('');
  const [isInternal, setIsInternal] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = () => {
    if (!replyText.trim()) return;
    onAddMessage(replyText, isInternal);
    setReplyText('');
  };

  const getAuthor = (id: string) => MOCK_USERS.find(u => u.id === id) || { name: 'Unknown', avatar: '' };

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Scrollable Message Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
        {/* Initial Description */}
        <div className="flex gap-4">
          <img src={getAuthor(ticket.requesterId).avatar} className="w-10 h-10 rounded-full" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-sm">{getAuthor(ticket.requesterId).name}</span>
              <span className="text-xs text-gray-400">{new Date(ticket.createdAt).toLocaleString()}</span>
            </div>
            <h1 className="text-xl font-bold mb-4">{ticket.subject}</h1>
            <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
              {ticket.description}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 my-4"></div>

        {/* Replies */}
        {messages.map((msg) => {
          const author = getAuthor(msg.authorId);
          return (
            <div key={msg.id} className={`flex gap-4 ${msg.isInternal ? 'bg-amber-50 -mx-6 px-6 py-4 border-y border-amber-100' : ''}`}>
              <img src={author.avatar} className="w-10 h-10 rounded-full" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-sm">{author.name}</span>
                  {msg.isInternal && <Badge colorClass="bg-amber-100 text-amber-700 border-amber-200">Internal Note</Badge>}
                  <span className="text-xs text-gray-400">{new Date(msg.createdAt).toLocaleString()}</span>
                </div>
                <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                  {msg.body}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Persistent Reply Area */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-2xl">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-2">
            <button 
              onClick={() => setIsInternal(false)}
              className={`text-xs font-bold uppercase tracking-wider pb-1 border-b-2 transition-colors ${!isInternal ? 'text-indigo-600 border-indigo-600' : 'text-gray-400 border-transparent'}`}
            >
              Public Reply
            </button>
            <button 
              onClick={() => setIsInternal(true)}
              className={`text-xs font-bold uppercase tracking-wider pb-1 border-b-2 transition-colors ${isInternal ? 'text-amber-600 border-amber-600' : 'text-gray-400 border-transparent'}`}
            >
              Internal Note
            </button>
          </div>
          <div className={`border rounded-lg overflow-hidden transition-colors ${isInternal ? 'border-amber-200 bg-amber-50' : 'border-gray-300'}`}>
            <textarea
              className="w-full p-3 text-sm focus:outline-none bg-transparent resize-none h-24"
              placeholder={isInternal ? "Visible only to other agents..." : "Send a reply to the customer..."}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                  handleSubmit();
                }
              }}
            ></textarea>
            <div className="bg-gray-50 p-2 flex justify-between items-center border-t border-inherit">
              <span className="text-[11px] text-gray-400">Cmd/Ctrl + Enter to send</span>
              <button 
                onClick={handleSubmit}
                className={`px-4 py-1.5 rounded text-sm font-medium transition-all ${isInternal ? 'bg-amber-600 text-white hover:bg-amber-700' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
              >
                Submit {isInternal ? 'Internal Note' : 'as Solved'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
