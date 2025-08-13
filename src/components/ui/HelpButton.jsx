// components/ui/HelpButton.jsx
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuestionCircle } from '@fortawesome/free-solid-svg-icons';

const HelpButton = ({ label = "Yardım", onClick }) => {
  return (
    <button
      onClick={onClick}
      className="flex items-center text-gray-400 hover:text-white transition-colors duration-300 text-sm"
    >
      <FontAwesomeIcon icon={faQuestionCircle} className="mr-1.5" />
      <span className="hidden md:inline">{label}</span>
    </button>
  );
};

export default HelpButton;
