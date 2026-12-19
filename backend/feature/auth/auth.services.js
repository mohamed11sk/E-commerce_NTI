const AppErorr = require("../../utiles/extracterorr");
const User = require("../user/user.mode");
const { customAlphabet } = require("nanoid");
const bcrypt = require("bcrypt");
const sendMail = require("../../utiles/sendemail");
const crypto = require("crypto");
class auth {
  static async signup(body, file) {
    const { name, email, password } = body;
    const finduser = await User.findOne({ email });
    if (finduser) {
      throw new AppErorr(409, "email aleady exasi");
    }
    const OTP = customAlphabet("123456789", 6)();
    const confimOTP = await bcrypt.hash(
      OTP,
      Number(process.env.sold_hash_passwoed),
    );
    const confimOTPexpired = new Date(Date.now() + 10 * 60 * 1000);
    const user = await User.create({
      name,
      email,
      password,
      confimOTP,
      confimOTPexpired,
    });
    await sendMail(user.email, "Confirm email", user.name, OTP);
    return user;
  }

  static async resentOTP(body) {
    const { email } = body;

    // 1. Check email exists
    const find_email = await User.findOne({ email });

    if (!find_email) {
      throw new AppErorr(404, "Email not found");
    }

    // 2. Check email already confirmed
    if (find_email.isconfirm) {
      throw new AppErorr(400, "Email already confirmed");
    }
    const OTP = customAlphabet("123456789", 6)();
    const newconfimOTP = await bcrypt.hash(
      OTP,
      Number(process.env.sold_hash_passwoed),
    );
    const confimOTPexpired = new Date(Date.now() + 9 * 60 * 1000);

    // 5. Confirm email    find_email.isconfirm = true;

    find_email.confimOTPexpired = confimOTPexpired;
    find_email.confimOTP = newconfimOTP;

    await find_email.save();
    await sendMail(find_email.email, "resent otp email", find_email.name, OTP);

    return ` check your email resend  otp`;
  }

  static async confirmrmail(body) {
    const { email, confimOTP } = body;

    // 1. Check email exists
    const find_email = await User.findOne({ email });

    if (!find_email) {
      throw new AppErorr(404, "Email not found");
    }

    // 2. Check email already confirmed
    if (find_email.isconfirm) {
      throw new AppErorr(400, "Email already confirmed");
    }

    // 3. Check OTP expiration
    if (
      !find_email.confimOTPexpired ||
      find_email.confimOTPexpired.getTime() < Date.now()
    ) {
      throw new AppErorr(400, "OTP expired");
    }

    // 4. Compare OTP
    const isMatch = await bcrypt.compare(
      String(confimOTP),
      find_email.confimOTP,
    );

    if (!isMatch) {
      throw new AppErorr(400, "Invalid OTP");
    }

    // 5. Confirm email
    find_email.isconfirm = true;
    find_email.confimOTPexpired = undefined;
    find_email.confimOTP = undefined;

    await find_email.save();

    return `sucess confirm`;
  }

  static async login(body) {
    const { email, password } = body;

    const find_email = await User.findOne({ email }).select("+password");

    if (!find_email) {
      throw new AppErorr(404, "Email not found");
    }
    if (!find_email.isconfirm) {
      throw new AppErorr(400, "Email not confirmed");
    }
    if (!(await find_email.comparehpassword(password))) {
      throw new AppErorr(400, "Invalid credentials");
    }
    const token = await find_email.generateToken();
    return token;
  }
  static async getme(req) {
    const user = await User.findById(req);
    return user;
  }

  static async forgetpassword(body) {
    const { email } = body;

    const user = await User.findOne({ email });

    if (!user) {
      throw new AppErorr(404, "User not found");
    }

    const token = crypto.randomBytes(32).toString("hex");
    const resetToken = crypto.createHash("sha256").update(token).digest("hex");
    const resetTokenexpired = Date.now() + 10 * 60 * 1000;
    const frontendUrl = process.env.FRONTEND_URL;
    if (!frontendUrl) {
      throw new AppErorr(500, "FRONTEND_URL is not configured");
    }
    const url = new URL(`/auth/resetpassword/${token}`, frontendUrl).toString();

    user.resetToken = resetToken;
    user.resetTokenexpired = resetTokenexpired;
    await user.save();
    await sendMail(user.email, "reset password", user.name, url);
    return `check your email send link reserpassword`;
  }

  static async resetpassword({ password, token }) {
    const resetToken = crypto.createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({ resetToken });
    const expiresAt = user?.resetTokenexpired;

    if (!user || expiresAt.getTime() < Date.now()) {
      throw new AppErorr(400, "Invalid or expired token");
    }
    user.versionKey += 1;

    user.password = password;
    await user.save();

    return user;
  }
}

module.exports = auth;
