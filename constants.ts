import { Group, Announcement, AnnouncementType } from './types';

export const MOCK_GROUPS: Group[] = [
  {
    id: 'g1',
    name: 'मुख्य गाँव समूह (Main)',
    description: 'पूरे गाँव की चर्चा के लिए',
    icon: 'Users',
    isRestricted: false
  },
  {
    id: 'g2',
    name: 'पंचायत सूचना (Panchayat)',
    description: 'केवल आधिकारिक सूचनाएं',
    icon: 'Landmark',
    isRestricted: true // Only admin posts
  },
  {
    id: 'g3',
    name: 'युवा मंडल (Youth)',
    description: 'खेल और शिक्षा चर्चा',
    icon: 'Zap',
    isRestricted: false
  },
  {
    id: 'g4',
    name: 'किसान सहायता (Farmers)',
    description: 'खेती और मंडी भाव',
    icon: 'Tractor',
    isRestricted: false
  },
  {
    id: 'g5',
    name: 'महिला मंडल (Women)',
    description: 'गृह उद्योग और स्वास्थ्य',
    icon: 'Heart',
    isRestricted: false
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'a1',
    title: 'आम सभा की बैठक',
    description: 'आगामी रविवार को पंचायत भवन में ग्राम सभा की बैठक आयोजित की जाएगी। सभी का आना अनिवार्य है।',
    date: new Date().toISOString().split('T')[0],
    type: AnnouncementType.MEETING,
    authorName: 'सरपंच जी',
    timestamp: Date.now()
  },
  {
    id: 'a2',
    title: 'पानी की आपूर्ति बाधित',
    description: 'मोटर मरम्मत के कारण कल सुबह 8 बजे से 12 बजे तक पानी नहीं आएगा। कृपया पानी भर कर रखें।',
    date: new Date().toISOString().split('T')[0],
    type: AnnouncementType.UTILITY,
    authorName: 'सचिव',
    timestamp: Date.now() - 86400000
  }
];

export const ADMIN_PHONE = '9999999999';
export const DEMO_OTP = '1234';