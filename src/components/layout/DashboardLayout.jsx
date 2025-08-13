// DashboardLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar/Sidebar';
import HeaderBarDashboard from './HeaderBarDashboard/HeaderBarDashboard';
import BreadcrumbNavigation from './HeaderBarDashboard/BreadCrumbNavigation';

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-[#F3F3E0] font-['Poppins']">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-0 lg:ml-[260px]">
        <HeaderBarDashboard />
        <BreadcrumbNavigation />
        <main className="flex-1 p-5 md:p-8 overflow-y-auto bg-[#F3F3E0]">
          <div className="text-[#133E87]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;