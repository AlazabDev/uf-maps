/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  useUberFixStore,
  MaintenanceCategory,
  TicketUrgency,
  TicketStatus,
  MaintenanceTicket,
} from '@/lib/uberfix-store';
import { useMapStore } from '@/lib/state';
import {
  X,
  Filter,
  Plus,
  MapPin,
  AlertOctagon,
  Clock,
  CheckCircle,
  Building2,
  Phone,
  User,
  DollarSign,
  Send,
  Navigation,
  ShieldAlert,
  Search,
  Hammer,
} from 'lucide-react';

export const UberFixDashboard: React.FC = () => {
  const {
    language,
    stores,
    tickets,
    technicians,
    selectedCategory,
    setSelectedCategory,
    selectedUrgencyFilter,
    setSelectedUrgencyFilter,
    isNewTicketModalOpen,
    setIsNewTicketModalOpen,
    isStoreModalOpen,
    setIsStoreModalOpen,
    addTicket,
    updateTicketStatus,
  } = useUberFixStore();

  const isAr = language === 'ar';

  const [searchQuery, setSearchQuery] = useState('');

  // Form State for New Ticket
  const [formStoreId, setFormStoreId] = useState(stores[0]?.id || '');
  const [formCategory, setFormCategory] = useState<MaintenanceCategory>('architectural_facade');
  const [formTitle, setFormTitle] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formUrgency, setFormUrgency] = useState<TicketUrgency>('high');
  const [formContractor, setFormContractor] = useState('فريق صيانة أوبرا فيكس المعماري');
  const [formCost, setFormCost] = useState('8500');

  const categories: { key: MaintenanceCategory | 'all'; ar: string; en: string }[] = [
    { key: 'all', ar: 'جميع الأقسام', en: 'All Categories' },
    { key: 'architectural_facade', ar: 'الواجهات المعمارية', en: 'Architectural Facade' },
    { key: 'flooring_tiling', ar: 'الأرضيات والرخام', en: 'Flooring & Marble' },
    { key: 'glass_aluminum', ar: 'الزجاج والألومنيوم', en: 'Glass & Aluminum' },
    { key: 'ceilings_gypsum', ar: 'الأسقف والجبس', en: 'Gypsum Ceilings' },
    { key: 'paint_finishes', ar: 'الدهانات والديكور', en: 'Paint & Finishes' },
    { key: 'hvac_cooling', ar: 'التكييف والتهوية', en: 'HVAC & Cooling' },
    { key: 'electrical_lighting', ar: 'الكهرباء والإضاءة', en: 'Electrical' },
  ];

  const filteredTickets = tickets.filter((t) => {
    const matchesCat = selectedCategory === 'all' || t.category === selectedCategory;
    const matchesUrgency = selectedUrgencyFilter === 'all' || t.urgency === selectedUrgencyFilter;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      !query ||
      t.titleAr.toLowerCase().includes(query) ||
      t.titleEn.toLowerCase().includes(query) ||
      t.storeNameAr.toLowerCase().includes(query) ||
      t.ticketNumber.toLowerCase().includes(query);
    return matchesCat && matchesUrgency && matchesSearch;
  });

  const handleFocusStoreOnMap = (lat: number, lng: number, title: string) => {
    const { setMarkers, setCameraTarget, setPreventAutoFrame } = useMapStore.getState();
    setPreventAutoFrame(true);
    setMarkers([
      {
        position: { lat, lng, altitude: 20 },
        label: title,
        showLabel: true,
      },
    ]);
    setCameraTarget({
      center: { lat, lng, altitude: 100 },
      range: 1200,
      tilt: 55,
      heading: 0,
      roll: 0,
    });
  };

  const handleShowTechnicianRoute = () => {
    const { setMarkers, setRoutePolyline, setCameraTarget, setPreventAutoFrame } =
      useMapStore.getState();

    // Urgent store locations
    const urgentStores = stores.filter((s) => s.healthStatus === 'critical');
    if (urgentStores.length < 2) return;

    const markers = urgentStores.map((s) => ({
      position: { lat: s.lat, lng: s.lng, altitude: 10 },
      label: `🚗 مسار فني الصيانة: ${s.nameAr}`,
      showLabel: true,
    }));

    // Generate polyline between them
    const polyline = urgentStores.map((s) => ({
      lat: s.lat,
      lng: s.lng,
      altitude: 15,
    }));

    setPreventAutoFrame(false);
    setMarkers(markers);
    setRoutePolyline(polyline);

    setCameraTarget({
      center: {
        lat: (urgentStores[0].lat + urgentStores[1].lat) / 2,
        lng: (urgentStores[0].lng + urgentStores[1].lng) / 2,
        altitude: 50,
      },
      range: 25000,
      tilt: 45,
      heading: 0,
      roll: 0,
    });
  };

  const handleSubmitNewTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedStoreObj = stores.find((s) => s.id === formStoreId) || stores[0];
    const catObj = categories.find((c) => c.key === formCategory);

    addTicket({
      storeId: selectedStoreObj.id,
      storeNameAr: selectedStoreObj.nameAr,
      storeNameEn: selectedStoreObj.nameEn,
      category: formCategory,
      categoryLabelAr: catObj?.ar || 'صيانة معمارية',
      categoryLabelEn: catObj?.en || 'Architectural Maintenance',
      titleAr: formTitle || 'بلاغ صيانة معماري طارئ',
      titleEn: formTitle || 'Emergency Architectural Maintenance',
      descriptionAr: formDescription || 'بلاغ صيانة جديد مسجل عبر منصة أوبرا فيكس',
      descriptionEn: formDescription || 'New maintenance ticket registered via UberFix',
      urgency: formUrgency,
      status: 'open',
      targetDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
      assignedContractorAr: formContractor,
      assignedContractorEn: formContractor,
      estimatedCostEGP: parseFloat(formCost) || 5000,
      location: { lat: selectedStoreObj.lat, lng: selectedStoreObj.lng },
    });

    // Reset Form
    setFormTitle('');
    setFormDescription('');
  };

  if (!isStoreModalOpen && !isNewTicketModalOpen) {
    return null;
  }

  return (
    <>
      {/* Main Dashboard Modal */}
      {isStoreModalOpen && (
        <div className="uberfix-modal-overlay" dir={isAr ? 'rtl' : 'ltr'}>
          <div className="uberfix-modal-card dashboard-modal">
            <div className="modal-header">
              <div className="modal-title-box">
                <Hammer className="modal-title-icon" size={24} />
                <div>
                  <h2>{isAr ? 'لوحة متابعة بلاغات الصيانة المعمارية' : 'Architectural Maintenance Tickets'}</h2>
                  <p>{isAr ? 'إدارة بلاغات الفروع التجارية، الفنيين، وتكلفة الإصلاح' : 'Manage store issues, contractors, and costs'}</p>
                </div>
              </div>
              <button className="btn-close-modal" onClick={() => setIsStoreModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="modal-toolbar-row">
              <div className="search-input-wrapper">
                <Search size={16} className="search-icon" />
                <input
                  type="text"
                  placeholder={isAr ? 'ابحث باسم الفرع، رقم البلاغ، أو نوع الصيانة...' : 'Search store, ticket #, or category...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="filter-pill-group">
                <span className="filter-label">{isAr ? 'الأولوية:' : 'Urgency:'}</span>
                <button
                  className={`urgency-pill ${selectedUrgencyFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedUrgencyFilter('all')}
                >
                  {isAr ? 'الكل' : 'All'}
                </button>
                <button
                  className={`urgency-pill red ${selectedUrgencyFilter === 'high' ? 'active' : ''}`}
                  onClick={() => setSelectedUrgencyFilter('high')}
                >
                  {isAr ? '🚨 طارئ' : 'High'}
                </button>
                <button
                  className={`urgency-pill amber ${selectedUrgencyFilter === 'medium' ? 'active' : ''}`}
                  onClick={() => setSelectedUrgencyFilter('medium')}
                >
                  {isAr ? '⚡ متوسط' : 'Medium'}
                </button>
                <button
                  className={`urgency-pill blue ${selectedUrgencyFilter === 'low' ? 'active' : ''}`}
                  onClick={() => setSelectedUrgencyFilter('low')}
                >
                  {isAr ? '🔧 دوري' : 'Low'}
                </button>
              </div>

              <button className="btn-route-dispatch" onClick={handleShowTechnicianRoute}>
                <Navigation size={16} />
                <span>{isAr ? 'تحديد مسار الفني الميداني' : 'Show Technician Route'}</span>
              </button>
            </div>

            {/* Category Filter Tabs */}
            <div className="category-tabs-scroll">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  className={`category-tab-btn ${selectedCategory === cat.key ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.key)}
                >
                  {isAr ? cat.ar : cat.en}
                </button>
              ))}
            </div>

            {/* Tickets Grid */}
            <div className="tickets-grid-container">
              {filteredTickets.length === 0 ? (
                <div className="no-tickets-empty">
                  <ShieldAlert size={40} className="empty-icon" />
                  <p>{isAr ? 'لا توجد بلاغات صيانة مطابقة للتصفية الحالية' : 'No tickets match the current filters'}</p>
                </div>
              ) : (
                filteredTickets.map((ticket) => (
                  <div key={ticket.id} className={`ticket-item-card urgency-${ticket.urgency}`}>
                    <div className="ticket-card-header">
                      <div className="ticket-number-badge">{ticket.ticketNumber}</div>
                      <div className={`status-badge status-${ticket.status}`}>
                        {ticket.status === 'open' && (isAr ? 'جديد / معلق' : 'Open')}
                        {ticket.status === 'dispatched' && (isAr ? 'تم توجيه فني' : 'Dispatched')}
                        {ticket.status === 'in_progress' && (isAr ? 'قيد العمل' : 'In Progress')}
                        {ticket.status === 'inspection' && (isAr ? 'قيد المعاينة' : 'Inspection')}
                        {ticket.status === 'resolved' && (isAr ? 'مكتمل ومُعتمَد' : 'Resolved')}
                      </div>
                    </div>

                    <h3 className="ticket-title">{isAr ? ticket.titleAr : ticket.titleEn}</h3>
                    <p className="ticket-description">{isAr ? ticket.descriptionAr : ticket.descriptionEn}</p>

                    <div className="ticket-meta-details">
                      <div className="meta-row">
                        <Building2 size={15} className="meta-icon" />
                        <span>{isAr ? ticket.storeNameAr : ticket.storeNameEn}</span>
                      </div>
                      <div className="meta-row">
                        <User size={15} className="meta-icon" />
                        <span>{isAr ? ticket.assignedContractorAr : ticket.assignedContractorEn}</span>
                      </div>
                      <div className="meta-row">
                        <DollarSign size={15} className="meta-icon" />
                        <span>{ticket.estimatedCostEGP.toLocaleString()} EGP</span>
                      </div>
                    </div>

                    <div className="ticket-card-actions">
                      <button
                        className="btn-card-map"
                        onClick={() =>
                          handleFocusStoreOnMap(
                            ticket.location.lat,
                            ticket.location.lng,
                            `${ticket.storeNameAr} - ${ticket.titleAr}`
                          )
                        }
                      >
                        <MapPin size={15} />
                        <span>{isAr ? 'على الخريطة' : 'Show Map'}</span>
                      </button>

                      <select
                        className="status-select-control"
                        value={ticket.status}
                        onChange={(e) =>
                          updateTicketStatus(ticket.id, e.target.value as TicketStatus)
                        }
                      >
                        <option value="open">{isAr ? 'جديد' : 'Open'}</option>
                        <option value="dispatched">{isAr ? 'تم التوجيه' : 'Dispatched'}</option>
                        <option value="in_progress">{isAr ? 'قيد التنفيذ' : 'In Progress'}</option>
                        <option value="inspection">{isAr ? 'قيد المعاينة' : 'Inspection'}</option>
                        <option value="resolved">{isAr ? 'مكتمل (تم الإصلاح)' : 'Resolved'}</option>
                      </select>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* New Ticket Form Modal */}
      {isNewTicketModalOpen && (
        <div className="uberfix-modal-overlay" dir={isAr ? 'rtl' : 'ltr'}>
          <div className="uberfix-modal-card form-modal">
            <div className="modal-header">
              <div className="modal-title-box">
                <Plus size={22} className="modal-title-icon" />
                <div>
                  <h2>{isAr ? 'تسجيل طلب صيانة معماري جديد' : 'New Architectural Maintenance Ticket'}</h2>
                  <p>{isAr ? 'أدخل تفاصيل العطل والفرع لتكليف الفني فوراً' : 'Enter defect & store details'}</p>
                </div>
              </div>
              <button className="btn-close-modal" onClick={() => setIsNewTicketModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmitNewTicket} className="new-ticket-form">
              <div className="form-group-row">
                <label>
                  {isAr ? 'الفرع التجاري:' : 'Store Branch:'}
                  <select value={formStoreId} onChange={(e) => setFormStoreId(e.target.value)}>
                    {stores.map((s) => (
                      <option key={s.id} value={s.id}>
                        {isAr ? s.nameAr : s.nameEn} ({isAr ? s.cityAr : s.cityEn})
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  {isAr ? 'قسم الصيانة المعمارية:' : 'Maintenance Category:'}
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as MaintenanceCategory)}
                  >
                    {categories
                      .filter((c) => c.key !== 'all')
                      .map((c) => (
                        <option key={c.key} value={c.key}>
                          {isAr ? c.ar : c.en}
                        </option>
                      ))}
                  </select>
                </label>
              </div>

              <div className="form-group-row">
                <label>
                  {isAr ? 'عنوان البلاغ / العطل:' : 'Ticket Title:'}
                  <input
                    type="text"
                    required
                    placeholder={isAr ? 'مثال: شرخ بالواجهة الزجاجية الرئيسية' : 'e.g. Glass facade crack'}
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                  />
                </label>

                <label>
                  {isAr ? 'درجة الأهمية والخطورة:' : 'Urgency Level:'}
                  <select
                    value={formUrgency}
                    onChange={(e) => setFormUrgency(e.target.value as TicketUrgency)}
                  >
                    <option value="high">{isAr ? '🚨 طارئ جداً (حرج)' : 'High / Urgent'}</option>
                    <option value="medium">{isAr ? '⚡ متوسط (خلال 48 ساعة)' : 'Medium'}</option>
                    <option value="low">{isAr ? '🔧 صيانة دورية (خلال أسبوع)' : 'Low / Scheduled'}</option>
                  </select>
                </label>
              </div>

              <label className="full-width">
                {isAr ? 'الوصف الفني للعطل والمعاينة:' : 'Detailed Description:'}
                <textarea
                  rows={3}
                  placeholder={isAr ? 'صف العطل بالتفصيل والمواد المطلوبة للإصلاح...' : 'Describe defect details...'}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                />
              </label>

              <div className="form-group-row">
                <label>
                  {isAr ? 'المقاول / الفني المكلف:' : 'Assigned Contractor:'}
                  <input
                    type="text"
                    value={formContractor}
                    onChange={(e) => setFormContractor(e.target.value)}
                  />
                </label>

                <label>
                  {isAr ? 'التكلفة التقديرية (ج.م):' : 'Estimated Cost (EGP):'}
                  <input
                    type="number"
                    value={formCost}
                    onChange={(e) => setFormCost(e.target.value)}
                  />
                </label>
              </div>

              <div className="form-actions-bar">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setIsNewTicketModalOpen(false)}
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button type="submit" className="btn-submit">
                  <Send size={16} />
                  <span>{isAr ? 'حفظ وإرسال التكليف' : 'Save & Issue Ticket'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
