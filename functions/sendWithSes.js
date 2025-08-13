const { onCall } = require("firebase-functions/v2/https");
const functions = require("firebase-functions/v2");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");

if (!admin.apps.length) {
  admin.initializeApp();
}

const db = admin.firestore();

// ✅ SMTP transporter (Amazon SES)
const transporter = nodemailer.createTransport({
  host: "email-smtp.eu-central-1.amazonaws.com",
  port: 465,
  secure: true,
  auth: {
    user: functions.config().ses.user,
    pass: functions.config().ses.pass,
  },
});

exports.sendCampaignEmails = onCall({ timeoutSeconds: 540 }, async (req) => {
  const { organizationId, campaignId } = req.data;

  if (!organizationId || !campaignId) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "organizationId ve campaignId zorunludur."
    );
  }

  const campaignRef = db
    .collection("organizations")
    .doc(organizationId)
    .collection("mailCampaigns")
    .doc(campaignId);
  const guestsRef = db
    .collection("organizations")
    .doc(organizationId)
    .collection("guests");

  const [campaignSnap, guestSnap] = await Promise.all([
    campaignRef.get(),
    guestsRef.get(),
  ]);

  if (!campaignSnap.exists) {
    throw new functions.https.HttpsError(
      "not-found",
      "Kampanya bulunamadı."
    );
  }

  const campaign = campaignSnap.data();
  const subject = campaign.name || "Etkinlik Daveti";
  const html = campaign.finalHtml;

  let sent = 0;
  const guests = guestSnap.docs.map((doc) => doc.data()).filter((g) => g.email);

  for (const guest of guests) {
    try {
      await transporter.sendMail({
        from: '"biletinvite" <noreply@biletinvite.com>',
        to: guest.email,
        subject,
        html,
      });

      sent++;

      // Her 5 gönderide bir Firestore'a kaydet
      if (sent % 5 === 0) {
        await campaignRef.update({ deliveredCount: sent });
      }

      // Küçük bir bekleme (örneğin 200ms)
      await new Promise((res) => setTimeout(res, 200));
    } catch (err) {
      console.error(`❌ ${guest.email} adresine gönderilemedi:`, err.message);
    }
  }

  // Tüm gönderimler tamamlandığında
  await campaignRef.update({
    deliveredCount: sent,
    status: "completed",
  });

  console.log(`✅ Kampanya tamamlandı: ${sent} mail gönderildi`);
  return { success: true, delivered: sent };
});
