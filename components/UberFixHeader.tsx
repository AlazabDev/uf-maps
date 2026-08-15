/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useUberFixStore } from '@/lib/uberfix-store';
import { useMapStore } from '@/lib/state';
import {
  Wrench,
  Store,
  AlertTriangle,
  Users,
  CheckCircle2,
  PlusCircle,
  MapPin,
  Globe,
  Filter,
} from 'lucide-react';

export const UberFixHeader: React.FC = () => {
  const {
    language,
    setLanguage,
    stores,
    tickets,
    setIsNewTicketModalOpen,
    setIsStoreModalOpen,
    setSelectedStoreId,
  } = useUberFixStore();

  const isAr = language === 'ar';

  const totalStores = stores.length;
  const activeTickets = tickets.filter((t) => t.status !== 'resolved').length;
  const highUrgencyTickets = tickets.filter(
    (t) => t.urgency === 'high' && t.status !== 'resolved'
  ).length;
  const resolvedTickets = tickets.filter((t) => t.status === 'resolved').length;
  const completionRate =
    tickets.length > 0 ? Math.round((resolvedTickets / tickets.length) * 100) : 100;

  const handleShowAllStoresOnMap = () => {
    const { setMarkers, setPreventAutoFrame, setCameraTarget } = useMapStore.getState();
    const mapMarkers = stores.map((s) => ({
      position: { lat: s.lat, lng: s.lng, altitude: 10 },
      label: isAr ? s.nameAr : s.nameEn,
      showLabel: true,
    }));
    setPreventAutoFrame(false);
    setMarkers(mapMarkers);
  };

  return (
    <header className="uberfix-header-bar" dir={isAr ? 'rtl' : 'ltr'}>
      <div className="header-brand-section">
        <div className="brand-logo-badge">
          <Wrench className="brand-icon" size={22} />
        </div>
        <div className="brand-title-group">
          <h1 className="brand-title">
            أوبرا فيكس <span className="brand-en">UberFix</span>
          </h1>
          <p className="brand-subtitle">
            {isAr
              ? 'نظام إدارة الصيانات المعمارية والمرافق للمحلات التجارية'
              : 'Architectural & Store Maintenance Management System'}
          </p>
        </div>
      </div>

      <div className="header-stats-row">
        <div className="kpi-stat-card">
          <Store size={18} className="kpi-icon blue" />
          <div className="kpi-info">
            <span className="kpi-value">{totalStores}</span>
            <span className="kpi-label">{isAr ? 'الفروع' : 'Stores'}</span>
          </div>
        </div>

        <div className="kpi-stat-card">
          <Wrench size={18} className="kpi-icon amber" />
          <div className="kpi-info">
            <span className="kpi-value">{activeTickets}</span>
            <span className="kpi-label">{isAr ? 'بلاغات نشطة' : 'Active Tickets'}</span>
          </div>
        </div>

        <div className="kpi-stat-card alert">
          <AlertTriangle size={18} className="kpi-icon red" />
          <div className="kpi-info">
            <span className="kpi-value">{highUrgencyTickets}</span>
            <span className="kpi-label">{isAr ? 'صيانة طارئة' : 'Urgent Issues'}</span>
          </div>
        </div>

        <div className="kpi-stat-card">
          <CheckCircle2 size={18} className="kpi-icon green" />
          <div className="kpi-info">
            <span className="kpi-value">{completionRate}%</span>
            <span className="kpi-label">{isAr ? 'نسبة الإنجاز' : 'Done Rate'}</span>
          </div>
        </div>
      </div>

      <div className="header-actions-group">
        <button
          className="btn-primary-action"
          onClick={() => setIsNewTicketModalOpen(true)}
          title={isAr ? 'إضافة طلب صيانة معماري جديد' : 'Add New Maintenance Ticket'}
        >
          <PlusCircle size={18} />
          <span>{isAr ? 'طلب صيانة جديد' : 'New Ticket'}</span>
        </button>

        <button
          className="btn-secondary-action"
          onClick={() => setIsStoreModalOpen(true)}
          title={isAr ? 'عرض جدول طلبات الصيانة والفروع' : 'View Maintenance Dashboard'}
        >
          <Filter size={18} />
          <span>{isAr ? 'لوحة البلاغات' : 'Dashboard'}</span>
        </button>

        <button
          className="btn-secondary-action map-view-btn"
          onClick={handleShowAllStoresOnMap}
          title={isAr ? 'عرض جميع المحلات على الخريطة' : 'View Stores on 3D Map'}
        >
          <MapPin size={18} />
          <span>{isAr ? 'فروع الخريطة' : 'Map Stores'}</span>
        </button>

        <button
          className="btn-lang-toggle"
          onClick={() => setLanguage(isAr ? 'en' : 'ar')}
          title="تغيير اللغة Change Language"
        >
          <Globe size={16} />
          <span>{isAr ? 'English' : 'عربي'}</span>
        </button>
      </div>
    </header>
  );
};
