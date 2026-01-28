import React from 'react';
import { Announcement, AnnouncementType, UserRole } from '../types';
import { Icons } from './ui/Icons';

interface Props {
  data: Announcement;
  isAdmin: boolean;
  onDelete?: (id: string) => void;
}

const getIcon = (type: AnnouncementType) => {
  switch(type) {
    case AnnouncementType.MEETING: return <Icons.Users className="text-purple-600" />;
    case AnnouncementType.UTILITY: return <Icons.Zap className="text-yellow-600" />;
    case AnnouncementType.SCHEME: return <Icons.Landmark className="text-blue-600" />;
    case AnnouncementType.EVENT: return <Icons.Calendar className="text-pink-600" />;
    default: return <Icons.Megaphone className="text-gray-600" />;
  }
};

const getBadgeColor = (type: AnnouncementType) => {
  switch(type) {
    case AnnouncementType.MEETING: return 'bg-purple-100 text-purple-800';
    case AnnouncementType.UTILITY: return 'bg-yellow-100 text-yellow-800';
    case AnnouncementType.SCHEME: return 'bg-blue-100 text-blue-800';
    case AnnouncementType.EVENT: return 'bg-pink-100 text-pink-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getTypeLabel = (type: AnnouncementType) => {
    switch(type) {
        case AnnouncementType.MEETING: return 'बैठक';
        case AnnouncementType.UTILITY: return 'बिजली/पानी';
        case AnnouncementType.SCHEME: return 'योजना';
        case AnnouncementType.EVENT: return 'कार्यक्रम';
        default: return 'सूचना';
    }
}

const AnnouncementCard: React.FC<Props> = ({ data, isAdmin, onDelete }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-start mb-2">
        <div className={`px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 ${getBadgeColor(data.type)}`}>
          {getIcon(data.type)}
          <span>{getTypeLabel(data.type)}</span>
        </div>
        <span className="text-xs text-slate-400">{new Date(data.date).toLocaleDateString('hi-IN')}</span>
      </div>
      
      <h3 className="text-lg font-bold text-slate-800 mb-1">{data.title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed mb-3 whitespace-pre-wrap">{data.description}</p>
      
      <div className="flex justify-between items-center pt-2 border-t border-slate-50">
        <span className="text-xs font-medium text-village-green">द्वारा: {data.authorName}</span>
        {isAdmin && onDelete && (
          <button 
            onClick={() => onDelete(data.id)}
            className="text-red-500 hover:bg-red-50 p-1 rounded transition-colors"
          >
            <Icons.X size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default AnnouncementCard;