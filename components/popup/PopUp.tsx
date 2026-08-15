/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

// Added FC to the React import.
import React, { FC } from 'react';
import './PopUp.css';

interface PopUpProps {
  onClose: () => void;
}

const PopUp: React.FC<PopUpProps> = ({ onClose }) => {
  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>🛠️</span> نظام أوبرا فيكس (UberFix) لإدارة الصيانات المعمارية
        </h2>
        <div className="popup-scrollable-content">
          <p>
            مرحباً بك في المنصة الذكية المتكاملة لإدارة وخدمات الصيانات المعمارية، الميكانيكية، والكهربائية للمحلات والمتاجر التجارية، المدعومة بالذكاء الاصطناعي <strong>Gemini Live</strong> والخريطة التفاعلية ثلاثية الأبعاد.
          </p>
          <p><strong>مميزات النظام والبدء:</strong></p>
          <ol>
            <li>
              <span className="icon">build</span>
              <div>
                <strong>إدارة طلبات الصيانة المعمارية: &nbsp;</strong>متابعة حالة الواجهات، الرخام والأرضيات، الزجاج والألومنيوم، الأسقف الجبسية، والدهانات لكل فرع تجاري مع تصنيف مستوى الخطورة.
              </div>
            </li>
            <li>
              <span className="icon">record_voice_over</span>
              <div>
                <strong>التحدث مع المساعد الذكي: &nbsp;</strong>اضغط زر <span style={{ background: '#3b82f6', color: '#ffffff', padding: '2px 10px', borderRadius: '16px', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13px', boxShadow: '0 2px 6px rgba(59, 130, 246, 0.4)', margin: '0 4px' }}>▶ تشغيل</span> للتحدث صوتياً مع المساعد الذكي باللغة العربية للاستفسار عن الفروع، توجيه المقاولين، أو فتح أذونات العمل.
              </div>
            </li>
            <li>
              <span className="icon">alt_route</span>
              <div>
                <strong>تخطيط مسارات فنيي الصيانة: &nbsp;</strong>تحديد مسارات الحركة بين الفروع المتضررة على الخريطة ثلاثية الأبعاد لسرعة الاستجابة للبلاغات الطارئة.
              </div>
            </li>
          </ol>
        </div>
        <button onClick={onClose}>الدخول للنظام والبدء 🚀</button>
      </div>
    </div>
  );
};

export default PopUp;