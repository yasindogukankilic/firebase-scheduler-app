// ProfileDropdown.jsx
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faUserCircle, faCreditCard, faCog } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';

const ProfileDropdown = ({ open, setOpen, closeOther }) => {
  const navigate = useNavigate();

  const toggle = () => {
    setOpen(!open);
    if (!open) closeOther();
  };

  const handleNavigation = (path) => {
    navigate(path);
    setOpen(false);
  };

  const menuItems = [
    { icon: faUserCircle, label: 'Profil', path: '/organization/organization-profile' },
    { icon: faCreditCard, label: 'Abonelik', path: '/organization/subscription' },
    { icon: faCog, label: 'Ayarlar', path: '/organization/settings' },
  ];

  return (
    <div className="relative">
      <div className="flex items-center cursor-pointer group" onClick={toggle}>
        <div className="w-10 h-10 bg-[#133E87] border-2 border-[#608BC1] rounded-xl flex items-center justify-center mr-3 text-white text-sm font-bold transition-all duration-300 ease-out group-hover:scale-110 group-hover:shadow-lg">
          AS
        </div>
        <div className="font-medium text-[#133E87] group-hover:text-[#608BC1] transition-colors duration-300 hidden md:block">
          Acme Organizasyon
        </div>
      </div>

      {open && (
        <div className="absolute top-12 right-0 w-[250px] bg-[#F3F3E0] border border-[#608BC1] rounded-xl shadow-2xl z-[1000] overflow-hidden">
          <div className="p-4 border-b border-[#608BC1]/30">
            <div className="font-semibold text-[#133E87] mb-0.5">Acme Organizasyon</div>
            <div className="text-sm text-[#608BC1]">admin@acmeorg.com</div>
          </div>
          <div className="py-2.5">
            {menuItems.map(({ icon, label, path }) => (
              <button
                key={label}
                onClick={() => handleNavigation(path)}
                className="w-full text-left py-2.5 px-4 text-[#133E87] text-sm cursor-pointer flex items-center hover:bg-[#133E87]/10 hover:text-[#608BC1] transition-all duration-300 ease-out"
              >
                <FontAwesomeIcon icon={icon} className="mr-2.5 w-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;