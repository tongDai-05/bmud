const speakeasy = require("speakeasy");
const QRCode = require("qrcode");
const db = require("../config/db");

exports.setup2FA = async (req, res) => {
  try {

    const userId = req.user.id;

    // Tạo secret
    const secret = speakeasy.generateSecret({
      name: `SecureBank`
    });

    // Lưu secret vào database
    await db.query(
      "UPDATE users SET twofa_secret=? WHERE id=?",
      [secret.base32, userId]
    );

    // Tạo QR code
    const qrCode = await QRCode.toDataURL(
      secret.otpauth_url
    );

    res.send(
    <html>
    <body>
    <h2>Scan QR with Google Authenticator</h2>
    <img src="${qrCode}" />
    </body>
    </html>
    );

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Server error"
    });

  }
};