import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Send, Paperclip } from 'lucide-react';

// Donn9es statiques pour la d9mo
const conversationsData = [
  {
    id: 1,
    name: 'Mme. Ciss9',
    role: 'Prof. de Math9matiques',
    avatar: 'https://i.pravatar.cc/150?u=3',
    lastMessage: 'Bonjour, je vous confirme la bonne r9ception du devoir.',
    time: '10:42',
    unread: 0,
    messages: [
      { from: 'other', text: 'Bonjour, le devoir de Math9matiques a bien 9t9 soumis.', time: '09:15' },
      { from: 'me', text: 'Merci pour la confirmation !', time: '09:20' },
      { from: 'other', text: 'Bonjour, je vous confirme la bonne r9ception du devoir.', time: '10:42' },
    ]
  },
  {
    id: 2,
    name: 'Administration',
    role: 'Secr9tariat de l\'9cole',
    avatar: 'https://i.pravatar.cc/150?u=school',
    lastMessage: 'Le certificat de scolarit9 est pr9t.',
    time: 'Hier',
    unread: 1,
    messages: [
        { from: 'other', text: 'Le certificat de scolarit9 est pr9t.', time: 'Hier' },
    ]
  },
  {
    id: 3,
    name: 'M. Kon9',
    role: 'Prof. de Physique-Chimie',
    avatar: 'https://i.pravatar.cc/150?u=4',
    lastMessage: 'Oui, pas de souci.',
    time: '12/09',
    unread: 0,
    messages: []
  }
];

const MessagesPage = () => {
  const [selectedConversation, setSelectedConversation] = useState(conversationsData[0]);

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-shrink-0 mb-6"
      >
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Messagerie
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Communiquez avec les professeurs et l'administration.
          </p>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-grow flex bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        {/* Conversations List */}
        <div className="w-1/3 border-r border-slate-200 dark:border-slate-700 flex flex-col">
            <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input type="text" placeholder="Rechercher..." className="pl-10 w-full rounded-xl border-slate-300 dark:bg-slate-700 dark:border-slate-600" />
                </div>
            </div>
            <div className="flex-grow overflow-y-auto">
                {conversationsData.map(conv => (
                    <div key={conv.id} onClick={() => setSelectedConversation(conv)} className={`p-4 flex items-center space-x-3 cursor-pointer border-l-4 ${selectedConversation.id === conv.id ? 'border-blue-500 bg-blue-500/5' : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-700/50'}`}>
                        <img src={conv.avatar} alt={conv.name} className="w-12 h-12 rounded-full" />
                        <div className="flex-grow truncate">
                            <div className="flex justify-between">
                                <p className="font-bold text-slate-800 dark:text-white">{conv.name}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">{conv.time}</p>
                            </div>
                            <div className="flex justify-between">
                                <p className="text-sm text-slate-600 dark:text-slate-400 truncate">{conv.lastMessage}</p>
                                {conv.unread > 0 && <span className="w-5 h-5 text-xs flex items-center justify-center bg-blue-500 text-white rounded-full">{conv.unread}</span>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Chat Window */}
        <div className="w-2/3 flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center space-x-3 flex-shrink-0">
                <img src={selectedConversation.avatar} alt={selectedConversation.name} className="w-10 h-10 rounded-full" />
                <div>
                    <p className="font-bold text-slate-900 dark:text-white">{selectedConversation.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{selectedConversation.role}</p>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-grow p-6 overflow-y-auto space-y-4">
                {selectedConversation.messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${msg.from === 'me' ? 'bg-blue-500 text-white rounded-br-none' : 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-white rounded-bl-none'}`}>                            <p>{msg.text}</p>
                            <p className={`text-xs mt-1 ${msg.from === 'me' ? 'text-blue-200' : 'text-slate-500'}`}>{msg.time}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Message Input */}
            <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-700 flex-shrink-0">
                <div className="relative">
                    <input type="text" placeholder="9crivez votre message..." className="w-full rounded-xl border-slate-300 dark:bg-slate-700 dark:border-slate-600 pr-24" />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex space-x-1">
                        <button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-600"><Paperclip className="w-5 h-5 text-slate-500" /></button>
                        <button className="p-2 rounded-full bg-blue-500 hover:bg-blue-600"><Send className="w-5 h-5 text-white" /></button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
