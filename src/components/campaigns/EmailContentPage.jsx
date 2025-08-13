import PageHeader from "../components/ui/PageHeader";
import Button from "../components/ui/Button";
import EmailEditor from "../components/editor/EmailEditor";
import { useState } from "react";

const EmailContentPage = () => {
  const [emailHtml, setEmailHtml] = useState("");

  const handleSave = () => {
    console.log("Hazır HTML:", emailHtml);
    // Firestore’a veya kampanyaya bağlayarak kaydedilebilir
  };

  return (
    <div className="p-6">
      <PageHeader title="E-posta İçeriği Oluştur" />
      <EmailEditor onChangeHtml={setEmailHtml} />

      <div className="flex justify-end mt-8">
        <Button variant="primary" onClick={handleSave}>
          Kampanyayı Tamamla
        </Button>
      </div>
    </div>
  );
};

export default EmailContentPage;
