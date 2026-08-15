/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';

export type MaintenanceCategory =
  | 'architectural_facade' // الواجهات المعمارية
  | 'flooring_tiling'      // الأرضيات والسيراميك والرخام
  | 'glass_aluminum'       // الزجاج والألومنيوم والواجهات الزجاجية
  | 'ceilings_gypsum'      // الأسقف المعلقة والجبس بورد
  | 'paint_finishes'       // الدهانات والديكورات
  | 'plumbing_sanitation'  // السباكة والصرف الصحي
  | 'electrical_lighting'  // الكهرباء والإضاءة
  | 'hvac_cooling';        // التكييف والتهوية

export type TicketUrgency = 'high' | 'medium' | 'low';
export type TicketStatus = 'open' | 'dispatched' | 'in_progress' | 'inspection' | 'resolved';

export interface StoreBranch {
  id: string;
  nameAr: string;
  nameEn: string;
  cityAr: string;
  cityEn: string;
  addressAr: string;
  addressEn: string;
  lat: number;
  lng: number;
  typeAr: string;
  typeEn: string;
  managerName: string;
  phone: string;
  healthStatus: 'critical' | 'warning' | 'good';
  activeTicketsCount: number;
}

export interface MaintenanceTicket {
  id: string;
  ticketNumber: string;
  storeId: string;
  storeNameAr: string;
  storeNameEn: string;
  category: MaintenanceCategory;
  categoryLabelAr: string;
  categoryLabelEn: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  urgency: TicketUrgency;
  status: TicketStatus;
  reportedDate: string;
  targetDate: string;
  assignedContractorAr: string;
  assignedContractorEn: string;
  estimatedCostEGP: number;
  location: {
    lat: number;
    lng: number;
  };
}

export interface MaintenanceTechnician {
  id: string;
  nameAr: string;
  nameEn: string;
  specialtyAr: string;
  specialtyEn: string;
  phone: string;
  statusAr: string;
  statusEn: string;
  assignedTicketsCount: number;
}

export const INITIAL_STORES: StoreBranch[] = [
  {
    id: 'store-1',
    nameAr: 'فرع مول العرب - 6 أكتوبر',
    nameEn: 'Mall of Arabia Branch - 6th October',
    cityAr: 'الجيزة',
    cityEn: 'Giza',
    addressAr: 'ميدان جهينة، مول العرب، بوابة 4',
    addressEn: 'Juhayna Square, Mall of Arabia, Gate 4',
    lat: 30.0074,
    lng: 30.9734,
    typeAr: 'متجر أزياء رئيسي',
    typeEn: 'Flagship Fashion Store',
    managerName: 'أحمد مصطفى',
    phone: '+20 100 123 4567',
    healthStatus: 'critical',
    activeTicketsCount: 2,
  },
  {
    id: 'store-2',
    nameAr: 'فرع سيتي سنتر الماظة - مصر الجديدة',
    nameEn: 'City Centre Almaza Branch - Heliopolis',
    cityAr: 'القاهرة',
    cityEn: 'Cairo',
    addressAr: 'طريق السويس، سيتي سنتر الماظة، الدور الأول',
    addressEn: 'Suez Road, City Centre Almaza, 1st Floor',
    lat: 30.0883,
    lng: 31.3654,
    typeAr: 'معرض إلكترونيات وأثاث',
    typeEn: 'Electronics & Home Outlet',
    managerName: 'مريم خليل',
    phone: '+20 101 234 5678',
    healthStatus: 'warning',
    activeTicketsCount: 1,
  },
  {
    id: 'store-3',
    nameAr: 'فرع المعادي الدائري',
    nameEn: 'Maadi Ring Road Branch',
    cityAr: 'القاهرة',
    cityEn: 'Cairo',
    addressAr: 'طريق النصر، المعادي، بجوار كارفور',
    addressEn: 'El Nasr Road, Maadi, Near Carrefour',
    lat: 29.9723,
    lng: 31.2988,
    typeAr: 'هايبر ماركت',
    typeEn: 'Hypermarket',
    managerName: 'محمود عبد السلام',
    phone: '+20 102 345 6789',
    healthStatus: 'critical',
    activeTicketsCount: 3,
  },
  {
    id: 'store-4',
    nameAr: 'فرع شارع 9 - المعادي',
    nameEn: 'Road 9 Branch - Maadi',
    cityAr: 'القاهرة',
    cityEn: 'Cairo',
    addressAr: '72 شارع 9، المعادي، بالقرب من المحطة',
    addressEn: '72 Road 9, Maadi, near Metro station',
    lat: 29.9582,
    lng: 31.2583,
    typeAr: 'بوتيك مجوهرات وديكور',
    typeEn: 'Boutique Showroom',
    managerName: 'سارة فهمي',
    phone: '+20 103 456 7890',
    healthStatus: 'good',
    activeTicketsCount: 0,
  },
  {
    id: 'store-5',
    nameAr: 'فرع كيرو بيزنس بارك - التجمع الخامس',
    nameEn: 'Cairo Business Park Branch - New Cairo',
    cityAr: 'القاهرة الجديدة',
    cityEn: 'New Cairo',
    addressAr: 'شارع التسعين الشمالي، التجمع الخامس',
    addressEn: 'North 90th Street, 5th Settlement',
    lat: 30.0331,
    lng: 31.4702,
    typeAr: 'مركز خدمات رئيسي',
    typeEn: 'Flagship Service Hub',
    managerName: 'خالد توفيق',
    phone: '+20 104 567 8901',
    healthStatus: 'warning',
    activeTicketsCount: 2,
  },
  {
    id: 'store-6',
    nameAr: 'فرع سان ستيفانو - الإسكندرية',
    nameEn: 'San Stefano Branch - Alexandria',
    cityAr: 'الإسكندرية',
    cityEn: 'Alexandria',
    addressAr: 'طريق الكورنيش، سان ستيفانو جراند بلازا',
    addressEn: 'Corniche Road, San Stefano Grand Plaza',
    lat: 31.2435,
    lng: 29.9631,
    typeAr: 'متجر ملابس راقية',
    typeEn: 'Luxury Apparel Outlet',
    managerName: 'طارق حسني',
    phone: '+20 105 678 9012',
    healthStatus: 'good',
    activeTicketsCount: 0,
  },
  {
    id: 'store-7',
    nameAr: 'فرع سيتي ستارز - مدينة نصر',
    nameEn: 'City Stars Mall Branch - Nasr City',
    cityAr: 'القاهرة',
    cityEn: 'Cairo',
    addressAr: 'شارع عمر بن الخطاب، مول سيتي ستارز، الدور الأول',
    addressEn: 'Omar Ibn El Khattab St, City Stars Mall, 1st Floor',
    lat: 30.0734298,
    lng: 31.3473235,
    typeAr: 'فرع مول تجاري رئيسي',
    typeEn: 'Primary Mall Showroom',
    managerName: 'عمرو عبد الله',
    phone: '+20 106 789 0123',
    healthStatus: 'warning',
    activeTicketsCount: 1,
  },
  {
    id: 'store-8',
    nameAr: 'فرع كايرو فيستيفال سيتي - التجمع',
    nameEn: 'Cairo Festival City Branch',
    cityAr: 'القاهرة الجديدة',
    cityEn: 'New Cairo',
    addressAr: 'تقاطع الطريق الدائري مع شارع التسعين، بجوار النافورة',
    addressEn: 'Ring Road with 90th Street, Near Fountain',
    lat: 30.0911375,
    lng: 31.1970426,
    typeAr: 'متجر توكيل تجاري',
    typeEn: 'Brand Outlet',
    managerName: 'نورهان صبري',
    phone: '+20 107 890 1234',
    healthStatus: 'good',
    activeTicketsCount: 0,
  },
  {
    id: 'store-9',
    nameAr: 'فرع الكوربة - مصر الجديدة',
    nameEn: 'El Korba Branch - Heliopolis',
    cityAr: 'القاهرة',
    cityEn: 'Cairo',
    addressAr: '18 شارع نزيه خليفة، الكوربة، مصر الجديدة',
    addressEn: '18 Nazih Khalifa Street, El Korba, Heliopolis',
    lat: 30.0912698,
    lng: 31.3264289,
    typeAr: 'فرع تراثي معماري',
    typeEn: 'Heritage Boutique',
    managerName: 'ياسر فاروق',
    phone: '+20 108 901 2345',
    healthStatus: 'critical',
    activeTicketsCount: 1,
  },
  {
    id: 'store-10',
    nameAr: 'فرع الزمالك - شارع البرازيل',
    nameEn: 'Zamalek Branch - Brazil St',
    cityAr: 'القاهرة',
    cityEn: 'Cairo',
    addressAr: '5 شارع البرازيل، الزمالك، أمام أورنج',
    addressEn: '5 Brazil Street, Zamalek',
    lat: 30.0607482,
    lng: 31.2226419,
    typeAr: 'متجر راقي بالزمالك',
    typeEn: 'Zamalek Luxury Store',
    managerName: 'منى شريف',
    phone: '+20 109 012 3456',
    healthStatus: 'good',
    activeTicketsCount: 0,
  },
];

export const INITIAL_TICKETS: MaintenanceTicket[] = [
  {
    id: 'ticket-101',
    ticketNumber: 'UB-2026-001',
    storeId: 'store-1',
    storeNameAr: 'فرع مول العرب - 6 أكتوبر',
    storeNameEn: 'Mall of Arabia Branch',
    category: 'architectural_facade',
    categoryLabelAr: 'الواجهات المعمارية',
    categoryLabelEn: 'Architectural Facade',
    titleAr: 'شرخ واجهة ألومنيوم وكلادينج عند المدخل الرئيسي',
    titleEn: 'Exterior Cladding & Aluminum Panel Crack at Main Entrance',
    descriptionAr: 'تضرر في ألواح الكلادينج الخارجية نتيجة الرياح القوية مع سقوط قطعة ديكور، يتطلب إصلاح وإعادة تثبيت وتطبيق مواد عزل.',
    descriptionEn: 'Damaged exterior cladding panels due to high wind, requires structural re-anchoring, sealant, and safety inspection.',
    urgency: 'high',
    status: 'in_progress',
    reportedDate: '2026-08-02',
    targetDate: '2026-08-05',
    assignedContractorAr: 'شركة النيل للمقاولات والديكور المعماري',
    assignedContractorEn: 'Nile Architectural Contracting Co.',
    estimatedCostEGP: 18500,
    location: { lat: 30.0074, lng: 30.9734 },
  },
  {
    id: 'ticket-102',
    ticketNumber: 'UB-2026-002',
    storeId: 'store-1',
    storeNameAr: 'فرع مول العرب - 6 أكتوبر',
    storeNameEn: 'Mall of Arabia Branch',
    category: 'flooring_tiling',
    categoryLabelAr: 'الأرضيات والرخام',
    categoryLabelEn: 'Flooring & Marble',
    titleAr: 'تلف بلاطات رخام بورسلين بالمدخل الداخلي',
    titleEn: 'Cracked Porcelain Tiles in Interior Showroom',
    descriptionAr: 'شرخ وتخلخل في 6 بلاطات رخامية مقاس 80x80 بالمدخل يؤثر على حركة العملاء ويتطلب استبدال فورياً.',
    descriptionEn: 'Loose and broken marble tiles in customer walkway requiring replacement and grouting.',
    urgency: 'medium',
    status: 'dispatched',
    reportedDate: '2026-08-03',
    targetDate: '2026-08-06',
    assignedContractorAr: 'المهندس كريم حسام (فني رخام)',
    assignedContractorEn: 'Eng. Karim Hossam (Flooring Specialist)',
    estimatedCostEGP: 6200,
    location: { lat: 30.0074, lng: 30.9734 },
  },
  {
    id: 'ticket-103',
    ticketNumber: 'UB-2026-003',
    storeId: 'store-3',
    storeNameAr: 'فرع المعادي الدائري',
    storeNameEn: 'Maadi Ring Road Branch',
    category: 'ceilings_gypsum',
    categoryLabelAr: 'الأسقف المعلقة والجبس',
    categoryLabelEn: 'Gypsum Ceilings',
    titleAr: 'هبوط بسقف الجبس بورد بسبب تسريب مياه تكييف',
    titleEn: 'Gypsum Board Ceiling Sagging due to HVAC Leak',
    descriptionAr: 'رطوبة عالية وهبوط في بلاطات الجبس فوق كاونتر الدفع مع خطر السقوط، يحتاج فك السقف المعطوب وإعادة التركيب والدهان.',
    descriptionEn: 'Moisture damage and sagging gypsum tiles above cash counter; needs panel removal, HVAC drainage fix, and repainting.',
    urgency: 'high',
    status: 'open',
    reportedDate: '2026-08-04',
    targetDate: '2026-08-05',
    assignedContractorAr: 'فريق صيانة أوبرا فيكس الطارئة',
    assignedContractorEn: 'UberFix Emergency Tech Team',
    estimatedCostEGP: 12400,
    location: { lat: 29.9723, lng: 31.2988 },
  },
  {
    id: 'ticket-104',
    ticketNumber: 'UB-2026-004',
    storeId: 'store-3',
    storeNameAr: 'فرع المعادي الدائري',
    storeNameEn: 'Maadi Ring Road Branch',
    category: 'glass_aluminum',
    categoryLabelAr: 'الزجاج والألومنيوم',
    categoryLabelEn: 'Glass & Aluminum Facade',
    titleAr: 'شرخ واجهة زجاجية سيكوريت مقاس 2x3m',
    titleEn: 'Cracked Tempered Glass Display Window (2x3m)',
    descriptionAr: 'شرخ شعري ممتد بكرستال الزجاج الخارجي للواجهة، يتطلب تثبيت شريط أمان مؤقت ثم تركيب لوح سيكوريت جديد.',
    descriptionEn: 'Hairline crack across tempered exterior storefront panel; requires safety tape stabilization and custom glass panel fitting.',
    urgency: 'high',
    status: 'in_progress',
    reportedDate: '2026-08-01',
    targetDate: '2026-08-04',
    assignedContractorAr: 'شركة الرواد للزجاج المعماري',
    assignedContractorEn: 'El-Ruwad Architectural Glass Co.',
    estimatedCostEGP: 2200,
    location: { lat: 29.9723, lng: 31.2988 },
  },
  {
    id: 'ticket-105',
    ticketNumber: 'UB-2026-005',
    storeId: 'store-2',
    storeNameAr: 'فرع سيتي سنتر الماظة',
    storeNameEn: 'City Centre Almaza Branch',
    category: 'paint_finishes',
    categoryLabelAr: 'الدهانات والديكور',
    categoryLabelEn: 'Paint & Finishes',
    titleAr: 'تقشير دهانات جداري بالمعرض الخلفي',
    titleEn: 'Wall Paint Peeling & Surface Prep in Rear Showroom',
    descriptionAr: 'تقشير طبقة دهان البلاستيك الجداري بسبب الرطوبة السابقة، يتطلب معالجة معجون وسنفرة ورش دهان مقاوم للرطوبة.',
    descriptionEn: 'Peeling paint requiring wall sanding, primer coat, and anti-moisture finish coat.',
    urgency: 'low',
    status: 'dispatched',
    reportedDate: '2026-08-02',
    targetDate: '2026-08-07',
    assignedContractorAr: 'المعلم مصطفى (ديكورات ودهانات)',
    assignedContractorEn: 'Master Mostafa Finishing',
    estimatedCostEGP: 4500,
    location: { lat: 30.0883, lng: 31.3654 },
  },
  {
    id: 'ticket-106',
    ticketNumber: 'UB-2026-006',
    storeId: 'store-5',
    storeNameAr: 'فرع كيرو بيزنس بارك - التجمع',
    storeNameEn: 'Cairo Business Park Branch',
    category: 'hvac_cooling',
    categoryLabelAr: 'التكييف والتهوية',
    categoryLabelEn: 'HVAC & Air Conditioning',
    titleAr: 'عطل في وحدة التكييف المركزي VRF وتدفق الهواء',
    titleEn: 'VRF Central HVAC Unit Fault & Poor Airflow',
    descriptionAr: 'ارتفاع حرارة صالة العرض الكبرى بسبب توقف وحدة التكييف المركزي رقم 2 وتراكم الأتربة بالفلاتر والمكثف.',
    descriptionEn: 'Overheating in main showroom area caused by compressor fault on VRF Outdoor Unit #2.',
    urgency: 'medium',
    status: 'open',
    reportedDate: '2026-08-04',
    targetDate: '2026-08-06',
    assignedContractorAr: 'شركة كول بريز لخدمات التكييف',
    assignedContractorEn: 'CoolBreeze HVAC Engineering',
    estimatedCostEGP: 9800,
    location: { lat: 30.0331, lng: 31.4702 },
  },
];

export const INITIAL_TECHNICIANS: MaintenanceTechnician[] = [
  {
    id: 'tech-1',
    nameAr: 'م. عصام عبد الرحمن',
    nameEn: 'Eng. Essam Abdelrahman',
    specialtyAr: 'استشاري مباني وواجهات معمارية',
    specialtyEn: 'Architectural Facades Specialist',
    phone: '+20 111 888 9900',
    statusAr: 'متاح للتحرك',
    statusEn: 'Available for Dispatch',
    assignedTicketsCount: 2,
  },
  {
    id: 'tech-2',
    nameAr: 'الأسطى إبراهيم حسن',
    nameEn: 'Ibrahim Hassan',
    specialtyAr: 'فني زجاج سيكوريت وألومنيوم',
    specialtyEn: 'Tempered Glass & Aluminum Technician',
    phone: '+20 122 777 6655',
    statusAr: 'قيد تنفيذ صيانة بالميدان',
    statusEn: 'In Field Work',
    assignedTicketsCount: 1,
  },
  {
    id: 'tech-3',
    nameAr: 'م. سامح جودة',
    nameEn: 'Eng. Sameh Gouda',
    specialtyAr: 'مهندس أسقف معلقة وجبس بورد',
    specialtyEn: 'Gypsum Board & Ceiling Engineer',
    phone: '+20 100 555 4433',
    statusAr: 'متاح للتحرك',
    statusEn: 'Available for Dispatch',
    assignedTicketsCount: 1,
  },
];

interface UberFixState {
  language: 'ar' | 'en';
  stores: StoreBranch[];
  tickets: MaintenanceTicket[];
  technicians: MaintenanceTechnician[];
  selectedStoreId: string | null;
  selectedTicketId: string | null;
  selectedCategory: MaintenanceCategory | 'all';
  selectedUrgencyFilter: TicketUrgency | 'all';
  isNewTicketModalOpen: boolean;
  isStoreModalOpen: boolean;
  isTechnicianRouteActive: boolean;

  // Actions
  setLanguage: (lang: 'ar' | 'en') => void;
  setSelectedStoreId: (storeId: string | null) => void;
  setSelectedTicketId: (ticketId: string | null) => void;
  setSelectedCategory: (cat: MaintenanceCategory | 'all') => void;
  setSelectedUrgencyFilter: (urgency: TicketUrgency | 'all') => void;
  setIsNewTicketModalOpen: (isOpen: boolean) => void;
  setIsStoreModalOpen: (isOpen: boolean) => void;
  setIsTechnicianRouteActive: (active: boolean) => void;
  
  addTicket: (ticket: Omit<MaintenanceTicket, 'id' | 'ticketNumber' | 'reportedDate'>) => void;
  updateTicketStatus: (ticketId: string, status: TicketStatus) => void;
}

export const useUberFixStore = create<UberFixState>((set, get) => ({
  language: 'ar',
  stores: INITIAL_STORES,
  tickets: INITIAL_TICKETS,
  technicians: INITIAL_TECHNICIANS,
  selectedStoreId: null,
  selectedTicketId: null,
  selectedCategory: 'all',
  selectedUrgencyFilter: 'all',
  isNewTicketModalOpen: false,
  isStoreModalOpen: false,
  isTechnicianRouteActive: false,

  setLanguage: (language) => set({ language }),
  setSelectedStoreId: (selectedStoreId) => set({ selectedStoreId }),
  setSelectedTicketId: (selectedTicketId) => set({ selectedTicketId }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setSelectedUrgencyFilter: (selectedUrgencyFilter) => set({ selectedUrgencyFilter }),
  setIsNewTicketModalOpen: (isNewTicketModalOpen) => set({ isNewTicketModalOpen }),
  setIsStoreModalOpen: (isStoreModalOpen) => set({ isStoreModalOpen }),
  setIsTechnicianRouteActive: (isTechnicianRouteActive) => set({ isTechnicianRouteActive }),

  addTicket: (newTicketData) => {
    const state = get();
    const count = state.tickets.length + 1;
    const ticketNumber = `UB-2026-${count.toString().padStart(3, '0')}`;
    const id = `ticket-${Date.now()}`;
    const reportedDate = new Date().toISOString().split('T')[0];

    const newTicket: MaintenanceTicket = {
      ...newTicketData,
      id,
      ticketNumber,
      reportedDate,
    };

    // Update store active count & status
    const updatedStores = state.stores.map((s) => {
      if (s.id === newTicketData.storeId) {
        return {
          ...s,
          activeTicketsCount: s.activeTicketsCount + 1,
          healthStatus: newTicketData.urgency === 'high' ? 'critical' : 'warning',
        };
      }
      return s;
    });

    set({
      tickets: [newTicket, ...state.tickets],
      stores: updatedStores as StoreBranch[],
      isNewTicketModalOpen: false,
    });
  },

  updateTicketStatus: (ticketId, status) => {
    const state = get();
    const updatedTickets = state.tickets.map((t) => {
      if (t.id === ticketId) {
        return { ...t, status };
      }
      return t;
    });

    // Check store health status based on remaining tickets
    const storeIds = Array.from(new Set(updatedTickets.map(t => t.storeId)));
    const updatedStores = state.stores.map(s => {
      const activeForStore = updatedTickets.filter(t => t.storeId === s.id && t.status !== 'resolved');
      const hasHighUrgency = activeForStore.some(t => t.urgency === 'high');
      return {
        ...s,
        activeTicketsCount: activeForStore.length,
        healthStatus: activeForStore.length === 0 ? 'good' : (hasHighUrgency ? 'critical' : 'warning')
      };
    });

    set({ tickets: updatedTickets, stores: updatedStores as StoreBranch[] });
  },
}));
