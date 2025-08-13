const { onCall } = require("firebase-functions/v2/https");
const functions = require("firebase-functions/v2");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");

if (!admin.apps.length) admin.initializeApp();
const db = admin.firestore();

exports.sendCampaignEmails = onCall(
  {
    timeoutSeconds: 540,
    secrets: ["SES_SMTP_USER2", "SES_SMTP_PASS2"],
    region: "us-central1",
  },
  async (req) => {
    const { organizationId, campaignId } = req.data;

    if (!organizationId || !campaignId) {
      throw new functions.https.HttpsError("invalid-argument", "organizationId ve campaignId gereklidir.");
    }

    const smtpUser = process.env.SES_SMTP_USER2;
    const smtpPass = process.env.SES_SMTP_PASS2;

    const transporter = nodemailer.createTransport({
      host: "email-smtp.us-east-1.amazonaws.com",
      port: 465,
      secure: true,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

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
      throw new functions.https.HttpsError("not-found", "Kampanya bulunamadı.");
    }

    const campaign = campaignSnap.data();
    const subject = campaign.subject || campaign.name || "Yeni Etkinlik";
    const html = campaign.finalHtml;

    let sent = 0;

    for (const guestDoc of guestSnap.docs) {
      const guest = guestDoc.data();
      if (!guest.email) continue;

      try {
        await transporter.sendMail({
          from: '"biletinvite" <noreply@biletinvite.com>',
          to: guest.email,
          subject,
          html,
        });

        sent++;
        if (sent % 5 === 0) {
          await campaignRef.update({ deliveredCount: sent });
        }

        await new Promise((res) => setTimeout(res, 200));
      } catch (err) {
        console.error(`❌ ${guest.email} gönderilemedi:`, err.message);
      }
    }

    await campaignRef.update({
      deliveredCount: sent,
      status: "completed",
    });

    return { success: true, delivered: sent };
  }
);
