// SidebarNav.jsx
import SidebarNavItem from './SidebarNavItem';
import {
  faCalendarAlt, faCreditCard, faTicketAlt, faFileImport, faLink,
  faCog, faSignOutAlt, faMailBulk, faBriefcase, faSitemap
} from '@fortawesome/free-solid-svg-icons';

const menuItems = [
  { path: "/organization/dashboard", icon: faCalendarAlt, label: "Tüm Etkinlikler" },
  { path: "/organization/services", icon: faBriefcase, label: "Hizmetler" },
  { path: "/organization/workflow", icon: faSitemap, label: "İş Akışı" },
  { path: "/organization/payment-integration", icon: faCreditCard, label: "Ödemeler" },
  { path: "/organization/import", icon: faFileImport, label: "İçe Aktar" },
  { path: "/organization/send-email", icon: faMailBulk, label: "Mail Kampanyaları" },
  { path: "/organization/x", icon: faSignOutAlt, label: "Çıkış Yap" }
];

const SidebarNav = ({ onNavigate }) => {
  return (
    <nav className="flex-1 flex flex-col px-3 overflow-y-auto py-4">
      {menuItems.map((item, index) => (
        <SidebarNavItem 
          key={item.path}
          item={item}
          index={index}
          onClick={onNavigate}
        />
      ))}
    </nav>
  );
};

export default SidebarNav;