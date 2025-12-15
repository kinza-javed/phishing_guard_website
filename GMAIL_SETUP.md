# Quick Gmail OTP Setup Guide

## Current Status
✅ OTP system is working in **DEV MODE**
- When you click "Send OTP", it will show the code in:
  1. Server console (terminal)
  2. Alert popup (for easy testing)

## To Enable Real Email Sending

### Option 1: Use Gmail (Recommended - 5 minutes)

1. **Open Gmail Settings**
   - Go to: https://myaccount.google.com/security
   - Sign in with your Gmail account

2. **Enable 2-Step Verification**
   - Scroll to "2-Step Verification"
   - Click "Get Started" and follow instructions
   - Complete the setup

3. **Generate App Password**
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" from dropdown
   - Select "Windows Computer" (or your device)
   - Click "Generate"
   - **COPY THE 16-CHARACTER PASSWORD** (looks like: "abcd efgh ijkl mnop")

4. **Update Configuration**
   - Open: `c:\link-inspector\server\.env`
   - Replace these lines:
   ```env
   EMAIL_USER=phishingguard2025@gmail.com
   EMAIL_PASS=your-gmail-app-password-here
   ```
   
   With your credentials:
   ```env
   EMAIL_USER=your-actual-email@gmail.com
   EMAIL_PASS=abcd efgh ijkl mnop
   ```
   
   ⚠️ **IMPORTANT**: Use the 16-char App Password, NOT your regular Gmail password!

5. **Restart Server**
   - Server will auto-restart when you save `.env`
   - Or manually restart the server terminal

6. **Test It**
   - Go to login page → "Forgot Password"
   - Enter any email address
   - Check that email's inbox for OTP

---

## Alternative: Keep Dev Mode

If you don't want to configure email:
- **Dev Mode is already active!**
- When you send OTP:
  1. Look at the server terminal (black window)
  2. You'll see: `🔐 OTP Generated for user@example.com: 123456`
  3. Use that code to verify

This is perfect for testing without email setup!

---

## Troubleshooting

### "Authentication failed" error
- Make sure you're using App Password (16 chars), not regular password
- Double-check you enabled 2-Step Verification first

### "Less secure app" error
- Google removed this option - you MUST use App Passwords now
- Follow the App Password setup steps above

### Still not working?
- Check server terminal for exact error message
- Make sure there are no extra spaces in EMAIL_USER or EMAIL_PASS
- Verify the email format is correct (must include @gmail.com)

---

## What's Fixed

1. ✅ **OTP System Working** - Generates codes and shows in console
2. ✅ **Delete Bug Fixed** - Only deletes the clicked card, not all
3. ✅ **Clear All History** - Red button to delete entire history
4. ✅ **Email vs URL Cards** - Shows different cards for email scans
5. ✅ **Better Error Messages** - Shows if email is not configured

Enjoy your fully working Phishing Guard! 🛡️
