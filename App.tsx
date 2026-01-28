import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import { User, UserRole, UserStatus, ViewState, Announcement, Message, Group, AnnouncementType } from './types';
import { ADMIN_PHONE, DEMO_OTP, INITIAL_ANNOUNCEMENTS, MOCK_GROUPS } from './constants';
import { Icons } from './components/ui/Icons';
import AnnouncementCard from './components/AnnouncementCard';
import AdminPanel from './components/AdminPanel';
import GroupChat from './components/GroupChat';

const App = () => {
  // --- STATE ---
  const [view, setView] = useState<ViewState>('AUTH');
  const [user, setUser] = useState<User | null>(null);
  
  // Data State (Simulating Database)
  const [users, setUsers] = useState<User[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [groups, setGroups] = useState<Group[]>(MOCK_GROUPS);
  const [messages, setMessages] = useState<Record<string, Message[]>>({}); // groupId -> messages[]
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);

  // Auth Forms State
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [regForm, setRegForm] = useState({ name: '', fatherName: '', ward: '', village: '' });

  // --- EFFECTS ---
  
  // Load initial data (Simulate persistence)
  useEffect(() => {
    const storedUsers = localStorage.getItem('mera_gav_users');
    if (storedUsers) setUsers(JSON.parse(storedUsers));
    
    // Check if logged in
    const storedUser = localStorage.getItem('mera_gav_current_user');
    if (storedUser) {
      const u = JSON.parse(storedUser);
      setUser(u);
      if (u.status === UserStatus.ACTIVE) setView('DASHBOARD');
      else if (u.status === UserStatus.PENDING) setView('PENDING');
    }
  }, []);

  // Save users on change
  useEffect(() => {
    if (users.length > 0) localStorage.setItem('mera_gav_users', JSON.stringify(users));
  }, [users]);

  // --- ACTIONS ---

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) return alert('कृपया सही मोबाइल नंबर डालें');
    setShowOtp(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== DEMO_OTP) return alert('गलत ओटीपी। (Use 1234)');

    const existingUser = users.find(u => u.phone === phone);
    
    if (existingUser) {
      setUser(existingUser);
      localStorage.setItem('mera_gav_current_user', JSON.stringify(existingUser));
      if (existingUser.status === UserStatus.PENDING) setView('PENDING');
      else if (existingUser.status === UserStatus.BLOCKED) alert('आपका खाता ब्लॉक कर दिया गया है।');
      else setView('DASHBOARD');
    } else {
      setView('REGISTER');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: Date.now().toString(),
      phone,
      name: regForm.name,
      fatherName: regForm.fatherName,
      ward: regForm.ward,
      villageName: regForm.village,
      role: phone === ADMIN_PHONE ? UserRole.ADMIN : UserRole.USER,
      status: phone === ADMIN_PHONE ? UserStatus.ACTIVE : UserStatus.PENDING, // Auto approve admin phone
      joinedAt: Date.now()
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    setUser(newUser);
    localStorage.setItem('mera_gav_current_user', JSON.stringify(newUser));
    
    if (newUser.status === UserStatus.ACTIVE) setView('DASHBOARD');
    else setView('PENDING');
  };

  const logout = () => {
    localStorage.removeItem('mera_gav_current_user');
    setUser(null);
    setView('AUTH');
    setPhone('');
    setOtp('');
    setShowOtp(false);
  };

  // Admin Actions
  const approveUser = (id: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: UserStatus.ACTIVE } : u));
  };

  const blockUser = (id: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: UserStatus.BLOCKED } : u));
  };

  const postAnnouncement = (title: string, description: string, type: AnnouncementType, date: string) => {
    const newAnn: Announcement = {
      id: Date.now().toString(),
      title,
      description,
      type,
      date,
      authorName: user?.name || 'Admin',
      timestamp: Date.now()
    };
    setAnnouncements([newAnn, ...announcements]);
  };

  const deleteAnnouncement = (id: string) => {
    setAnnouncements(announcements.filter(a => a.id !== id));
  };

  // Chat Actions
  const sendMessage = (text: string) => {
    if (!selectedGroupId || !user) return;
    const msg: Message = {
      id: Date.now().toString(),
      groupId: selectedGroupId,
      userId: user.id,
      userName: user.name,
      content: text,
      timestamp: Date.now()
    };
    setMessages(prev => ({
      ...prev,
      [selectedGroupId]: [...(prev[selectedGroupId] || []), msg]
    }));
  };

  // --- RENDER HELPERS ---

  if (view === 'AUTH') {
    return (
      <div className="h-screen w-full bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm text-center border-t-4 border-village-green">
          <div className="bg-village-light w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-4">
             <div className="text-village-green flex flex-col items-center">
                <Icons.Home size={32} />
             </div>
          </div>
          <h1 className="text-2xl font-bold text-village-green mb-1">मेरा गाव</h1>
          <p className="text-slate-500 mb-6 text-sm">डिजिटल ग्राम संपर्क</p>

          {!showOtp ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="text-left">
                <label className="text-xs font-bold text-slate-700 ml-1">मोबाइल नंबर</label>
                <div className="flex items-center border border-slate-300 rounded-lg px-3 py-2 mt-1 focus-within:border-village-green focus-within:ring-1 focus-within:ring-village-green">
                   <span className="text-slate-500 mr-2">+91</span>
                   <input 
                     type="tel" 
                     className="flex-1 outline-none text-lg tracking-widest"
                     placeholder="0000000000"
                     value={phone}
                     onChange={(e) => setPhone(e.target.value.replace(/\D/g,'').slice(0, 10))}
                     autoFocus
                   />
                </div>
              </div>
              <p className="text-xs text-slate-400">एडमिन डेमो: 9999999999</p>
              <button className="w-full bg-village-green text-white py-3 rounded-lg font-bold shadow-lg shadow-green-200 active:scale-95 transition-transform">
                ओटीपी भेजें
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4 animate-in fade-in slide-in-from-right-4">
               <div className="text-left">
                <label className="text-xs font-bold text-slate-700 ml-1">ओटीपी दर्ज करें</label>
                <input 
                  type="text" 
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 mt-1 text-center text-2xl tracking-[0.5em] focus:border-village-green outline-none"
                  placeholder="----"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.slice(0, 4))}
                  autoFocus
                />
              </div>
              <p className="text-xs text-slate-400">डेमो ओटीपी: 1234</p>
              <button className="w-full bg-village-blue text-white py-3 rounded-lg font-bold shadow-lg shadow-blue-200 active:scale-95 transition-transform">
                लॉगिन करें
              </button>
              <button type="button" onClick={() => setShowOtp(false)} className="text-sm text-slate-500 underline">नंबर बदलें</button>
            </form>
          )}
        </div>
      </div>
    );
  }

  if (view === 'REGISTER') {
    return (
      <div className="h-screen w-full bg-slate-50 p-4 overflow-y-auto">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 mt-4">नया पंजीकरण</h2>
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">आपका नाम</label>
            <input required type="text" className="w-full p-3 rounded-lg border border-slate-300 mt-1" 
              value={regForm.name} onChange={e => setRegForm({...regForm, name: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">पिता का नाम</label>
            <input required type="text" className="w-full p-3 rounded-lg border border-slate-300 mt-1" 
              value={regForm.fatherName} onChange={e => setRegForm({...regForm, fatherName: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">गाँव का नाम</label>
            <input required type="text" className="w-full p-3 rounded-lg border border-slate-300 mt-1" 
              value={regForm.village} onChange={e => setRegForm({...regForm, village: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">मोहल्ला / वार्ड</label>
            <input required type="text" className="w-full p-3 rounded-lg border border-slate-300 mt-1" 
              value={regForm.ward} onChange={e => setRegForm({...regForm, ward: e.target.value})} />
          </div>
          <button className="w-full bg-village-green text-white py-3 rounded-lg font-bold mt-4 shadow-lg">रजिस्टर करें</button>
        </form>
      </div>
    );
  }

  if (view === 'PENDING') {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center p-8 text-center bg-slate-50">
        <Icons.Clock size={64} className="text-yellow-500 mb-4" />
        <h2 className="text-2xl font-bold text-slate-800 mb-2">सत्यापन लंबित है</h2>
        <p className="text-slate-600 mb-8">आपका खाता व्यवस्थापक (Admin) द्वारा अनुमोदन की प्रतीक्षा कर रहा है। कृपया कुछ समय बाद देखें।</p>
        <button onClick={logout} className="text-village-green font-bold">लॉग आउट करें</button>
      </div>
    );
  }

  // --- PROTECTED VIEWS ---

  const renderContent = () => {
    switch (view) {
      case 'DASHBOARD':
        return (
          <div className="p-4 pb-20">
            {announcements.length === 0 ? (
               <div className="text-center py-10 opacity-50">
                  <Icons.Megaphone size={48} className="mx-auto mb-2" />
                  <p>कोई नई सूचना नहीं है</p>
               </div>
            ) : (
               announcements.map(ann => (
                 <AnnouncementCard 
                    key={ann.id} 
                    data={ann} 
                    isAdmin={user?.role === UserRole.ADMIN} 
                    onDelete={deleteAnnouncement}
                 />
               ))
            )}
          </div>
        );
      
      case 'GROUPS':
        return (
          <div className="p-4 grid gap-4">
            {groups.map(g => (
              <div 
                key={g.id} 
                onClick={() => { setSelectedGroupId(g.id); setView('CHAT'); }}
                className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4 active:bg-slate-50 transition-colors"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${
                  g.id === 'g1' ? 'bg-village-green' : 'bg-village-blue'
                }`}>
                  {/* Dynamic icon rendering based on string name, fallback to Users */}
                  <Icons.Users /> 
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-800">{g.name}</h3>
                  <p className="text-xs text-slate-500">{g.description}</p>
                </div>
                <Icons.User className="text-slate-300" size={16} />
              </div>
            ))}
          </div>
        );

      case 'CHAT':
        if (!selectedGroupId) return null;
        const currentGroup = groups.find(g => g.id === selectedGroupId);
        if (!currentGroup) return null;
        return (
          <GroupChat 
            group={currentGroup} 
            currentUser={user!} 
            messages={messages[selectedGroupId] || []}
            onSendMessage={sendMessage}
          />
        );

      case 'ADMIN':
        return (
          <AdminPanel 
            users={users} 
            onApproveUser={approveUser} 
            onBlockUser={blockUser}
            onPostAnnouncement={postAnnouncement}
          />
        );

      case 'PROFILE':
        return (
          <div className="p-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 text-center mb-6">
               <div className="w-20 h-20 bg-slate-100 rounded-full mx-auto mb-4 flex items-center justify-center text-slate-400">
                 <Icons.User size={40} />
               </div>
               <h2 className="text-xl font-bold text-slate-800">{user?.name}</h2>
               <p className="text-village-green text-sm font-medium">{user?.role === UserRole.ADMIN ? 'व्यवस्थापक (Sarpanch/Admin)' : 'ग्राम निवासी'}</p>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 space-y-3 mb-6">
              <div className="flex justify-between border-b border-slate-50 pb-2">
                <span className="text-slate-500 text-sm">पिता का नाम</span>
                <span className="font-medium text-slate-800 text-sm">{user?.fatherName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 pb-2">
                <span className="text-slate-500 text-sm">मोबाइल</span>
                <span className="font-medium text-slate-800 text-sm">{user?.phone}</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 pb-2">
                <span className="text-slate-500 text-sm">गाँव</span>
                <span className="font-medium text-slate-800 text-sm">{user?.villageName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 text-sm">वार्ड</span>
                <span className="font-medium text-slate-800 text-sm">{user?.ward}</span>
              </div>
            </div>

            <button onClick={logout} className="w-full bg-red-50 text-red-600 py-3 rounded-lg font-bold flex items-center justify-center gap-2">
              <Icons.LogOut size={20} /> लॉग आउट
            </button>
          </div>
        );
      
      default:
        return null;
    }
  };

  const getHeaderTitle = () => {
    if (view === 'CHAT' && selectedGroupId) {
      return groups.find(g => g.id === selectedGroupId)?.name || 'Chat';
    }
    switch (view) {
      case 'DASHBOARD': return 'मेरा गाव - सूचनाएं';
      case 'GROUPS': return 'ग्राम समूह';
      case 'ADMIN': return 'व्यवस्थापक पैनल';
      case 'PROFILE': return 'मेरी प्रोफाइल';
      default: return 'मेरा गाव';
    }
  };

  return (
    <Layout 
      currentView={view} 
      onChangeView={setView} 
      userRole={user?.role}
      title={getHeaderTitle()}
      showBack={view === 'CHAT'}
      onBack={() => setView('GROUPS')}
      unreadCount={users.filter(u => u.status === UserStatus.PENDING).length}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;