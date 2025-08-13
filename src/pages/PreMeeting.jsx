import FloatingNavbar from '../components/Landing/FloatingNavbar';
import PreMeeting from '../components/PreMeetingForm/PreMeetingForm'
import Footer from '../components/Landing/Footer';

const PreMeetingForm = () => {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <FloatingNavbar />
      <PreMeeting />
      <Footer />
    </div>
  );
};

export default PreMeetingForm;
