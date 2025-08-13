import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Sidebar            from '../../components/layout/Sidebar/Sidebar';
import Dashboard          from '../../components/Dashboard/Dashboard';
import Services           from '../../components/Services/Services'; // 🆕 Hizmetler sayfası
import Workflow           from '../../components/Workflow/Workflow'; // 🆕 İş Akışı sayfası
import Reviews            from '../../components/Reviews/Reviews';
import WebsiteIntegration from '../../components/WebsiteIntegration/WebsiteIntegration';
import Settings           from '../../Settings/Settings';
import CalendarDashboard  from '../../components/Calendar/CalendarDashboard'; // 🆕 Takvim sayfası

const OrganizationDashboard = () => (
  <div className="organizationDashboard-container">
    <Sidebar />
    <div className="organizationDashboard-content">
      <Routes>
        <Route path="/"              element={<Navigate to="dashboard" />} />
        <Route path="dashboard"      element={<Dashboard />} />
        <Route path="services"       element={<Services />} />    {/* 🆕 */}
        <Route path="workflow"       element={<Workflow />} />    {/* 🆕 */}
        <Route path="calendar"       element={<CalendarDashboard />} />   {/* 🆕 */}
        <Route path="inbox"          element={<Inbox />} />
        <Route path="reviews"        element={<Reviews />} />
        <Route path="website-integration" element={<WebsiteIntegration />} />
        <Route path="settings"       element={<Settings />} />
      </Routes>
    </div>
  </div>
);

export default OrganizationDashboard;