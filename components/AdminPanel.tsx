import React, { useState } from 'react';
import { AnnouncementType, User, UserStatus } from '../types';
import { Icons } from './ui/Icons';

interface AdminPanelProps {
  users: User[];
  onApproveUser: (id: string) => void;
  onBlockUser: (id: string) => void;
  onPostAnnouncement: (title: string, desc: string, type: AnnouncementType, date: string) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ users, onApproveUser, onBlockUser, onPostAnnouncement }) => {
  const [activeTab, setActiveTab] = useState<'USERS' | 'POST'>('POST');
  
  // Form State
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [type, setType] = useState<AnnouncementType>(AnnouncementType.OTHER);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const pendingUsers = users.filter(u => u.status === UserStatus.PENDING);
  const activeUsers = users.filter(u => u.status === UserStatus.ACTIVE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!title.trim() || !desc.trim()) return;
    onPostAnnouncement(title, desc, type, date);
    setTitle('');
    setDesc('');
    alert('सूचना सफलतापूर्वक पोस्ट की गई!');
  };

  return (
    <div className="p-4 space-y-4">
      {/* Admin Tabs */}
      <div className="flex p-1 bg-slate-200 rounded-lg">
        <button 
          onClick={() => setActiveTab('POST')}
          className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${activeTab === 'POST' ? 'bg-white shadow text-village-green' : 'text-slate-500'}`}
        >
          नई घोषणा
        </button>
        <button 
          onClick={() => setActiveTab('USERS')}
          className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${activeTab === 'USERS' ? 'bg-white shadow text-village-green' : 'text-slate-500'}`}
        >
          उपयोगकर्ता ({pendingUsers.length})
        </button>
      </div>

      {activeTab === 'POST' ? (
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 space-y-4">
          <h2 className="font-bold text-lg text-slate-800">घोषणा प्रकाशित करें</h2>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">शीर्षक (Title)</label>
            <input 
              type="text" 
              className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-village-green outline-none"
              placeholder="जैसे: बिजली कटौती की सूचना"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">प्रकार (Category)</label>
            <select 
              className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-village-green outline-none bg-white"
              value={type}
              onChange={(e) => setType(e.target.value as AnnouncementType)}
            >
              <option value={AnnouncementType.OTHER}>सामान्य सूचना</option>
              <option value={AnnouncementType.MEETING}>ग्राम सभा / बैठक</option>
              <option value={AnnouncementType.UTILITY}>बिजली / पानी</option>
              <option value={AnnouncementType.SCHEME}>सरकारी योजना</option>
              <option value={AnnouncementType.EVENT}>शादी / कार्यक्रम</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">दिनांक (Date)</label>
            <input 
              type="date" 
              className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-village-green outline-none"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">विवरण (Description)</label>
            <textarea 
              rows={4}
              className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-village-green outline-none resize-none"
              placeholder="पूरी जानकारी यहाँ लिखें..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-village-green text-white py-3 rounded-lg font-bold shadow-lg shadow-green-200 hover:bg-village-darkGreen transition-colors flex items-center justify-center gap-2"
          >
            <Icons.Megaphone size={20} />
            पोस्ट करें
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          {pendingUsers.length > 0 && (
             <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-200">
               <h3 className="font-bold text-yellow-800 mb-3 flex items-center gap-2">
                 <Icons.AlertCircle size={18} /> लंबित अनुरोध (Pending)
               </h3>
               <div className="space-y-3">
                 {pendingUsers.map(user => (
                   <div key={user.id} className="bg-white p-3 rounded-lg shadow-sm flex justify-between items-center">
                     <div>
                       <p className="font-bold text-slate-800">{user.name}</p>
                       <p className="text-xs text-slate-500">{user.villageName} | वार्ड: {user.ward}</p>
                       <p className="text-xs text-slate-500">पिता: {user.fatherName}</p>
                     </div>
                     <div className="flex gap-2">
                       <button 
                         onClick={() => onApproveUser(user.id)}
                         className="bg-green-100 text-green-700 p-2 rounded-full hover:bg-green-200"
                       >
                         <Icons.CheckCircle size={20} />
                       </button>
                       <button 
                         onClick={() => onBlockUser(user.id)}
                         className="bg-red-100 text-red-700 p-2 rounded-full hover:bg-red-200"
                       >
                         <Icons.X size={20} />
                       </button>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
          )}

          <div className="bg-white p-4 rounded-xl border border-slate-100">
             <h3 className="font-bold text-slate-800 mb-3">सक्रिय ग्रामीण (Active Users)</h3>
             <div className="space-y-2">
                {activeUsers.map(user => (
                  <div key={user.id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                        <Icons.User size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{user.name}</p>
                        <p className="text-[10px] text-slate-400">{user.phone}</p>
                      </div>
                    </div>
                    <button onClick={() => onBlockUser(user.id)} className="text-red-400 text-xs">ब्लॉक करें</button>
                  </div>
                ))}
                {activeUsers.length === 0 && <p className="text-center text-slate-400 text-sm py-4">कोई सक्रिय उपयोगकर्ता नहीं</p>}
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;