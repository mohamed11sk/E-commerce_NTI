const templet = (name, code, subject) => {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${subject}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f3f5f9;font-family:Arial,Helvetica,sans-serif;color:#172033;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f3f5f9;padding:32px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#ffffff;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:32px 36px 12px;text-align:center;">
                <div style="display:inline-block;padding:8px 14px;border-radius:999px;background-color:#eef2ff;color:#4338ca;font-size:12px;font-weight:bold;letter-spacing:1px;">
                  ACCOUNT SECURITY
                </div>
                <h1 style="margin:22px 0 12px;font-size:25px;line-height:1.3;color:#172033;">${subject}</h1>
                <p style="margin:0;color:#586174;font-size:15px;line-height:1.7;">Hello ${name}, use this code to continue:</p>
              </td>
            </tr>
            <tr>
              <td align="center" style="padding:20px 36px 24px;">
                <div style="display:inline-block;min-width:190px;padding:18px 24px;border:1px solid #e3e7ef;border-radius:12px;background-color:#f8f9fc;color:#172033;font-size:32px;font-weight:bold;letter-spacing:8px;text-align:center;">
                  ${code}
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:0 36px 32px;text-align:center;">
                <p style="margin:0;color:#586174;font-size:14px;line-height:1.7;">For your security, do not share this code with anyone. If you did not request it, you can ignore this email.</p>
                <div style="height:1px;margin:26px 0;background-color:#e9ecf2;"></div>
                <p style="margin:0;color:#8991a1;font-size:12px;line-height:1.6;">This is an automated message. Please do not reply to this email.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};

module.exports = templet;
