# Email OTP Setup Guide

## Overview
The Phishing Guard application now supports:
1. **Real OTP Email Sending** - Sends 6-digit verification codes via email for password reset
2. **Email Security Scanning** - Complete email validation and security analysis using multiple free APIs

---

## 🔐 OTP Email Configuration

### Step 1: Gmail Setup (Recommended)

To send OTP emails, you need to configure a Gmail account:

#### Option A: Using Gmail (Free)

1. **Enable 2-Factor Authentication**
   - Go to [Google Account Settings](https://myaccount.google.com/security)
   - Enable 2-Step Verification

2. **Generate App Password**
   - Visit [App Passwords](https://myaccount.google.com/apppasswords)
   - Select "Mail" and your device
   - Copy the 16-character app password

3. **Update Environment Variables**
   - Open `server/.env`
   - Replace values:
   ```env
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-16-char-app-password
   ```

#### Option B: Using Other Email Services

The system supports any SMTP service. Update `server/index.js`:

```javascript
const transporter = nodemailer.createTransport({
  host: 'smtp.your-provider.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});
```

**Popular alternatives:**
- **Outlook/Hotmail**: `smtp-mail.outlook.com:587`
- **Yahoo**: `smtp.mail.yahoo.com:465` (secure: true)
- **SendGrid**: Use API key authentication
- **Mailgun**: Use domain and API key

### Step 2: Restart Server

After updating `.env`:
```bash
cd server
npm start
```

### Step 3: Test OTP

1. Click "Forgot Password" on login page
2. Enter your email address
3. Click "Send OTP"
4. Check your email for 6-digit code
5. Enter code and verify

---

## 📧 Email Scanning Features

The application now scans emails using multiple free APIs:

### Integrated APIs

| API | Purpose | Free Tier |
|-----|---------|-----------|
| **HaveIBeenPwned** | Data breach detection | Unlimited |
| **Cloudflare DNS** | MX record verification | Unlimited |
| **AbstractAPI** | Email validation | 100/month |
| **IPQualityScore** | Spam score analysis | 5000/month |
| **Debounce.io** | Disposable email check | API calls |

### Email Scan Cards

When scanning an email, users see:

1. **Safety Status** - Overall security score (0-100)
2. **Email Validation** - Format, SMTP, disposable check
3. **Data Breaches** - HaveIBeenPwned integration
4. **Domain Information** - Age, reputation, registrar
5. **MX Records** - Mail server validation
6. **Spam Analysis** - Spam score and blacklist status

### How to Use

1. Click "Scan Email" toggle on homepage
2. Enter email address (e.g., user@example.com)
3. Click "Scan Now"
4. View detailed security analysis

---

## 🔄 API Key Configuration (Optional)

To enhance API limits, add your own API keys:

### AbstractAPI (Email Validation)

1. Sign up at [AbstractAPI](https://www.abstractapi.com/)
2. Get free API key (100 requests/month)
3. Update `src/services/emailScanner.js`:
```javascript
const response = await fetch(`https://emailvalidation.abstractapi.com/v1/?api_key=YOUR_KEY&email=${email}`);
```

### IPQualityScore (Spam Detection)

1. Sign up at [IPQualityScore](https://www.ipqualityscore.com/)
2. Get free API key (5000 requests/month)
3. Update `src/services/emailScanner.js`:
```javascript
const response = await fetch(`https://ipqualityscore.com/api/json/email/YOUR_KEY/${email}`);
```

### WhoisXML API (Domain Info)

1. Sign up at [WhoisXML](https://www.whoisxmlapi.com/)
2. Get free API key (500 requests/month)
3. Update `src/services/emailScanner.js`:
```javascript
const response = await fetch(`https://www.whoisxmlapi.com/whoisserver/WhoisService?apiKey=YOUR_KEY&domainName=${domain}`);
```

---

## 🧪 Testing

### Test URLs for Scanning
- **Safe**: `https://google.com`
- **Suspicious**: `http://bit.ly/suspicious-link`

### Test Emails for Scanning
- **Safe Gmail**: `yourname@gmail.com`
- **Breached Email**: `test@adobe.com` (known breach)
- **Disposable**: `test@tempmail.com`

---

## 📝 Database Integration

All scans (both URL and email) are saved to MongoDB per user:

```javascript
// Scan history is user-specific
- User A scans email → Saved with User A's email
- User B scans URL → Saved with User B's email
- Each user only sees their own history
- Works across devices (synced via MongoDB)
```

---

## 🚀 Quick Start

1. **Backend Server**
   ```bash
   cd server
   npm install
   npm start
   ```

2. **Frontend Server**
   ```bash
   npm install
   npm run dev
   ```

3. **Access Application**
   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost:5000`

---

## 🔒 Security Notes

1. **Never commit `.env` files** - They contain sensitive credentials
2. **Use App Passwords** - Never use your main email password
3. **API Keys** - Keep them secret, rotate regularly
4. **Rate Limits** - Monitor free tier limits to avoid service disruption
5. **HTTPS** - Use HTTPS in production for secure communication

---

## 📞 Troubleshooting

### OTP Not Received

1. Check spam/junk folder
2. Verify EMAIL_USER and EMAIL_PASS in `.env`
3. Ensure Gmail 2FA is enabled
4. Check server console for errors
5. Try resending OTP (10-minute expiry)

### Email Scan Errors

1. Check internet connection
2. Verify email format is valid
3. Some APIs may be rate-limited (wait and retry)
4. Check browser console for errors

### Server Connection Issues

1. Ensure MongoDB URI is correct
2. Check port 5000 is not in use
3. Verify nodemailer is installed: `npm list nodemailer`
4. Check firewall settings

---

## 🎯 Next Steps

1. **Configure Email Credentials** in `server/.env`
2. **Test OTP Flow** with forgot password
3. **Scan Test Emails** to see all features
4. **Add API Keys** for enhanced limits (optional)
5. **Deploy to Production** with proper HTTPS

Enjoy your fully featured Phishing Guard application! 🛡️
