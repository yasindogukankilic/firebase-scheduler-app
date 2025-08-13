import React, { useEffect, useState } from 'react';
import { X, Calendar, Plus } from 'lucide-react';
import { db } from '../../firebase';
import {
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  getDoc,
  updateDoc,
  setDoc
} from 'firebase/firestore';
import { useOrganization } from '../../contexts/OrganizationContext';
import { createEventOnGoogleCalendar } from '../../utils/googleCalendarUtils';

export default function AppointmentModal({ isOpen, onClose }) {
  const { userData, organizationId } = useOrganization();

  // Form states
  const [selectedService, setSelectedService] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [showNewCustomer, setShowNewCustomer] = useState(false);
  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '', email: '' });
  const [startDateTime, setStartDateTime] = useState('');
  const [endDateTime, setEndDateTime] = useState('');
  const [notes, setNotes] = useState('');

  // Data states
  const [services, setServices] = useState([]);
  const [branches, setBranches] = useState([]);
  const [customers, setCustomers] = useState([]);

  // UI states
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [minutesSinceLastAppointment, setMinutesSinceLastAppointment] = useState(0);

  // Load initial data
  useEffect(() => {
    if (!organizationId || !isOpen) return;

    const loadData = async () => {
      setLoading(true);
      try {
        // Load services
        const orgRef = doc(db, 'organizations', organizationId);
        const orgSnap = await getDoc(orgRef);
        if (orgSnap.exists()) {
          const orgData = orgSnap.data();
          setServices((orgData.services || []).filter(s => s.isActive));
        }

        // Load branches
        const branchesSnap = await getDocs(collection(db, `organizations/${organizationId}/branches`));
        const branchesData = branchesSnap.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setBranches(branchesData);

        // Load customers
        const customersSnap = await getDocs(collection(db, `organizations/${organizationId}/customers`));
        const customersData = customersSnap.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setCustomers(customersData);

        // Set default start time (next hour)
        const now = new Date();
        const nextHour = new Date(now.getTime() + 60 * 60 * 1000);
        nextHour.setMinutes(0, 0, 0);
        const endTime = new Date(nextHour.getTime() + 60 * 60 * 1000);
        
        setStartDateTime(formatDateTimeLocal(nextHour));
        setEndDateTime(formatDateTimeLocal(endTime));

      } catch (error) {
        console.error('❌ Data loading error:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [organizationId, isOpen]);

  // Helper function to format datetime-local input
  const formatDateTimeLocal = (date) => {
    const offset = date.getTimezoneOffset() * 60000;
    const localDate = new Date(date.getTime() - offset);
    return localDate.toISOString().slice(0, 16);
  };

  // Update end time when start time changes
  const handleStartTimeChange = (newStartTime) => {
    setStartDateTime(newStartTime);
    if (newStartTime) {
      const start = new Date(newStartTime);
      const end = new Date(start.getTime() + 60 * 60 * 1000); // 1 hour later
      setEndDateTime(formatDateTimeLocal(end));
    }
  };

  // Create appointment
  const handleCreateAppointment = async () => {
    // Validation
    if (!selectedService) {
      alert('Lütfen bir hizmet seçin');
      return;
    }
    if (!selectedBranch) {
      alert('Lütfen bir şube seçin');
      return;
    }
    if (!startDateTime || !endDateTime) {
      alert('Lütfen tarih ve saat bilgilerini girin');
      return;
    }
    if (!selectedCustomerId && !showNewCustomer) {
      alert('Lütfen bir müşteri seçin veya yeni müşteri oluşturun');
      return;
    }
    if (showNewCustomer && (!newCustomer.name.trim() || !newCustomer.phone.trim())) {
      alert('Yeni müşteri için ad ve telefon gerekli');
      return;
    }

    const accessToken = userData?.accessToken;
    if (!accessToken) {
      alert('Google Calendar erişimi gerekli. Lütfen giriş yapın.');
      return;
    }

    setSaving(true);

    try {
      // Create customer if needed
      let customerId = selectedCustomerId;
      let customerData = {};
      
      if (showNewCustomer) {
        const customerRef = await addDoc(
          collection(db, `organizations/${organizationId}/customers`), 
          {
            ...newCustomer,
            createdAt: new Date().toISOString(),
            organizationId,
            totalAppointments: 0,
            lastAppointmentDate: null
          }
        );
        customerId = customerRef.id;
        customerData = { ...newCustomer, id: customerId };
      } else {
        customerData = customers.find(c => c.id === customerId);
      }

      // Get service and branch data
      const serviceData = services.find(s => s.id === selectedService);
      const branchData = branches.find(b => b.id === selectedBranch);

      // Prepare dates
      const startDate = new Date(startDateTime);
      const endDate = new Date(endDateTime);

      // Validate dates
      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        throw new Error('Geçersiz tarih formatı');
      }
      if (endDate <= startDate) {
        throw new Error('Bitiş zamanı başlangıç zamanından sonra olmalı');
      }

      console.log('📅 Creating appointment:', {
        service: serviceData?.name,
        branch: branchData?.name,
        customer: customerData?.name,
        start: startDate.toISOString(),
        end: endDate.toISOString()
      });

      // Create Google Calendar event
      const googleEvent = await createEventOnGoogleCalendar({
        title: serviceData?.name || 'Randevu',
        description: notes || `${serviceData?.name} randevusu`,
        location: branchData?.name || '',
        start: startDate,
        end: endDate,
        attendeeEmail: customerData?.email || '',
        serviceColor: serviceData?.color || '#4A9782',
        accessToken,
        calendarName: 'Randevu Takvimi'
      });

      // Create appointment document
      const appointmentData = {
        serviceId: selectedService,
        serviceName: serviceData?.name || '',
        serviceColor: serviceData?.color || '#4A9782',
        branchId: selectedBranch,
        branchName: branchData?.name || '',
        customerId,
        customerName: customerData?.name || '',
        customerPhone: customerData?.phone || '',
        customerEmail: customerData?.email || '',
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        notes,
        status: 'not_started', // Changed from 'scheduled' to 'not_started'
        googleEventId: googleEvent.eventId,
        googleEventLink: googleEvent.htmlLink,
        createdAt: new Date().toISOString(),
        createdBy: userData?.uid,
        organizationId
      };

      // Save appointment to Firestore
      const appointmentRef = await addDoc(
        collection(db, `organizations/${organizationId}/appointments`), 
        appointmentData
      );

      // Update customer with appointment reference in customers table
      const customerRef = doc(db, `organizations/${organizationId}/customers`, customerId);
      
      // Get current customer data to update appointment history
      const currentCustomerSnap = await getDoc(customerRef);
      const currentCustomerData = currentCustomerSnap.exists() ? currentCustomerSnap.data() : {};
      
      const updatedCustomerData = {
        ...currentCustomerData,
        name: customerData.name,
        phone: customerData.phone,
        email: customerData.email || '',
        organizationId,
        totalAppointments: (currentCustomerData.totalAppointments || 0) + 1,
        lastAppointmentDate: startDate.toISOString(),
        lastAppointmentId: appointmentRef.id,
        lastServiceName: serviceData?.name || '',
        lastBranchName: branchData?.name || '',
        updatedAt: new Date().toISOString(),
        // Keep creation date if exists, otherwise set it
        createdAt: currentCustomerData.createdAt || new Date().toISOString()
      };

      // Add appointment to customer's appointment history
      if (!currentCustomerData.appointmentHistory) {
        updatedCustomerData.appointmentHistory = [];
      } else {
        updatedCustomerData.appointmentHistory = [...(currentCustomerData.appointmentHistory || [])];
      }

      updatedCustomerData.appointmentHistory.push({
        appointmentId: appointmentRef.id,
        serviceName: serviceData?.name || '',
        branchName: branchData?.name || '',
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        status: 'not_started',
        createdAt: new Date().toISOString()
      });

      // Update customer document
      await setDoc(customerRef, updatedCustomerData, { merge: true });

      // Calculate minutes until appointment
      const now = new Date();
      const minutesUntilAppointment = Math.max(0, Math.floor((startDate - now) / (1000 * 60)));

      await updateDoc(appointmentRef, {
        minutesSinceLastAppointment: minutesSinceLastAppointment,
        minutesUntilAppointment: minutesUntilAppointment,
        status: 'not_started',

        // Başlangıç sayaçları — ileride checkAppointmentStatuses görevi bu alanları güncelleyecek:
        thanksMail: 0,
        thanksSms: 0,
        hotMail: 0,
        hotSms: 0,
        cancelMail: 0,
        cancelSms: 0,
        notShowedSms: 0,
        notShowedMail: 0,
        icebreakerMail: 0,
        icebreakerSms: 0
      });


      console.log('✅ Appointment and customer data updated successfully');
      alert('✅ Randevu başarıyla oluşturuldu!');
      handleClose();

    } catch (error) {
      console.error('❌ Appointment creation error:', error);
      alert(`❌ Randevu oluşturulurken hata: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  // Reset form and close
  const handleClose = () => {
    setSelectedService('');
    setSelectedBranch('');
    setSelectedCustomerId('');
    setShowNewCustomer(false);
    setNewCustomer({ name: '', phone: '', email: '' });
    setStartDateTime('');
    setEndDateTime('');
    setNotes('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#133E87]/60 backdrop-blur-sm flex justify-center items-center z-[10000] p-4">
      <div className="bg-[#F3F3E0] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl border-2 border-[#608BC1]/30">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-[#608BC1]/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#133E87] rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-[#133E87]">Yeni Randevu Oluştur</h2>
          </div>
          <button
            onClick={handleClose}
            disabled={saving}
            className="text-[#608BC1] hover:text-[#133E87] p-2 rounded-xl hover:bg-[#608BC1]/10 transition-all duration-300 disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-160px)]">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-[#608BC1]">Veriler yükleniyor...</div>
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* Service Selection */}
              <div>
                <label className="block text-sm font-medium text-[#133E87] mb-3">Hizmet *</label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] focus:outline-none focus:border-[#133E87] transition-all duration-300"
                  disabled={saving}
                >
                  <option value="">Hizmet seçin</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name} {service.price ? `- ₺${service.price}` : ''}
                      {service.duration ? ` (${service.duration} dk)` : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Branch Selection */}
              <div>
                <label className="block text-sm font-medium text-[#133E87] mb-3">Şube *</label>
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] focus:outline-none focus:border-[#133E87] transition-all duration-300"
                  disabled={saving}
                >
                  <option value="">Şube seçin</option>
                  {branches.map((branch) => (
                    <option key={branch.id} value={branch.id}>
                      {branch.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#133E87] mb-3">Başlangıç *</label>
                  <input
                    type="datetime-local"
                    value={startDateTime}
                    onChange={(e) => handleStartTimeChange(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] focus:outline-none focus:border-[#133E87] transition-all duration-300"
                    disabled={saving}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#133E87] mb-3">Bitiş *</label>
                  <input
                    type="datetime-local"
                    value={endDateTime}
                    onChange={(e) => setEndDateTime(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] focus:outline-none focus:border-[#133E87] transition-all duration-300"
                    disabled={saving}
                  />
                </div>
              </div>

              {/* Customer Selection */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium text-[#133E87]">Müşteri *</label>
                  <button
                    type="button"
                    onClick={() => setShowNewCustomer(!showNewCustomer)}
                    className="text-[#608BC1] hover:text-[#133E87] text-sm flex items-center gap-1 px-3 py-1 rounded-lg hover:bg-[#608BC1]/10 transition-all duration-300"
                    disabled={saving}
                  >
                    <Plus className="w-4 h-4" />
                    {showNewCustomer ? 'Mevcut Müşteri' : 'Yeni Müşteri'}
                  </button>
                </div>

                {!showNewCustomer ? (
                  <select
                    value={selectedCustomerId}
                    onChange={(e) => setSelectedCustomerId(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] focus:outline-none focus:border-[#133E87] transition-all duration-300"
                    disabled={saving}
                  >
                    <option value="">Müşteri seçin</option>
                    {customers.map((customer) => (
                      <option key={customer.id} value={customer.id}>
                        {customer.name} {customer.phone ? `- ${customer.phone}` : ''}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="space-y-4 p-4 bg-[#608BC1]/5 rounded-xl border-2 border-[#608BC1]/20">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Ad Soyad *"
                        value={newCustomer.name}
                        onChange={(e) => setNewCustomer(prev => ({ ...prev, name: e.target.value }))}
                        className="px-4 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] focus:outline-none focus:border-[#133E87] transition-all duration-300"
                        disabled={saving}
                      />
                      <input
                        type="tel"
                        placeholder="Telefon *"
                        value={newCustomer.phone}
                        onChange={(e) => setNewCustomer(prev => ({ ...prev, phone: e.target.value }))}
                        className="px-4 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] focus:outline-none focus:border-[#133E87] transition-all duration-300"
                        disabled={saving}
                      />
                    </div>
                    <input
                      type="email"
                      placeholder="Email (Opsiyonel)"
                      value={newCustomer.email}
                      onChange={(e) => setNewCustomer(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] focus:outline-none focus:border-[#133E87] transition-all duration-300"
                      disabled={saving}
                    />
                  </div>
                )}
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-[#133E87] mb-3">Randevu Notu</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Randevu ile ilgili notlar..."
                  className="w-full px-4 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] placeholder-[#608BC1]/60 focus:outline-none focus:border-[#133E87] transition-all duration-300 resize-none"
                  disabled={saving}
                />
              </div>

            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-[#608BC1]/20">
          <button
            onClick={handleClose}
            disabled={saving}
            className="flex-1 px-6 py-3 bg-transparent border-2 border-[#608BC1]/30 text-[#608BC1] rounded-xl hover:border-[#608BC1] hover:bg-[#608BC1]/5 transition-all duration-300 disabled:opacity-50"
          >
            İptal
          </button>
          <button
            onClick={handleCreateAppointment}
            disabled={saving || loading}
            className="flex-1 px-6 py-3 bg-[#133E87] text-white rounded-xl hover:bg-[#608BC1] transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Oluşturuluyor...' : 'Randevu Oluştur'}
          </button>
        </div>
      </div>
    </div>
  );
}