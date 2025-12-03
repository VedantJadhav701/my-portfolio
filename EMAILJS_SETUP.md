# EmailJS Setup Guide

Your portfolio now has an integrated contact form that sends emails directly to you! Follow these steps to configure it:

## Setup Steps:

### 1. Create a FREE EmailJS Account
- Go to [https://www.emailjs.com/](https://www.emailjs.com/)
- Click "Sign Up" and create a free account
- The free plan includes 200 emails/month (perfect for a portfolio!)

### 2. Add an Email Service
- After logging in, go to **"Email Services"** in the sidebar
- Click **"Add New Service"**
- Choose your email provider (Gmail recommended)
- Click **"Connect Account"** and authorize EmailJS to send emails
- **Copy your Service ID** (looks like `service_xxxxxxx`)

### 3. Create an Email Template
- Go to **"Email Templates"** in the sidebar
- Click **"Create New Template"**
- Set the template name: **"Portfolio Contact Form"**
- **IMPORTANT:** Make sure your form fields match these variable names:
  - `{{name}}` - for the name field
  - `{{email}}` - for the email field
  - `{{message}}` - for the message field

**Subject:**
```
New Contact from {{name}} - Portfolio
```

**Content (HTML):**
Paste this exact HTML code into the template content:

```html
<div style="font-family: system-ui, sans-serif, Arial; font-size: 12px">
  <div>A message by {{name}} has been received. Kindly respond at your earliest convenience.</div>
  <div style="margin-top: 20px; padding: 15px 0; border-width: 1px 0; border-style: dashed; border-color: lightgrey;">
    <table role="presentation">
      <tr>
        <td style="vertical-align: top">
          <div style="padding: 6px 10px; margin: 0 10px; background-color: aliceblue; border-radius: 5px; font-size: 26px;" role="img">
            👤
          </div>
        </td>
        <td style="vertical-align: top">
          <div style="color: #2c3e50; font-size: 16px">
            <strong>{{name}}</strong>
          </div>
          <div style="color: #7f8c8d; font-size: 13px">Email: {{email}}</div>
          <p style="font-size: 16px; margin-top: 10px;">{{message}}</p>
        </td>
      </tr>
    </table>
  </div>
  <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #ecf0f1; color: #95a5a6; font-size: 11px;">
    <p>This message was sent from your portfolio contact form.</p>
  </div>
</div>
```

- **Copy your Template ID** (looks like `template_xxxxxxx`)
- Click **"Save"**

### 4. Get Your Public Key
- Go to **"Account"** → **"General"** tab
- Find your **Public Key** (looks like a long string)
- **Copy this key**

### 5. Update Your App.jsx
Open `src/App.jsx` and find this section (around line 251):

```javascript
// EmailJS configuration
const serviceID = 'service_YOUR_SERVICE_ID';      // Replace with your Service ID
const templateID = 'template_YOUR_TEMPLATE_ID';    // Replace with your Template ID
const userID = 'YOUR_PUBLIC_KEY';                  // Replace with your Public Key
```

Replace:
- `'service_YOUR_SERVICE_ID'` with your actual Service ID
- `'template_YOUR_TEMPLATE_ID'` with your actual Template ID
- `'YOUR_PUBLIC_KEY'` with your actual Public Key

### 6. Test It!
- Run your portfolio: `npm run dev`
- Fill out the contact form
- Submit it
- Check your email inbox!

## Example Configuration:
```javascript
const serviceID = 'service_abc123xyz';
const templateID = 'template_def456uvw';
const userID = 'ghi789rst';
```

## 📋 Quick Checklist:
- [ ] Created EmailJS account
- [ ] Added email service (Gmail/Outlook/etc)
- [ ] Created email template with the HTML code above
- [ ] Copied Service ID
- [ ] Copied Template ID
- [ ] Copied Public Key
- [ ] Updated all three IDs in `src/App.jsx` (line ~251)
- [ ] Tested the contact form

## 🎯 Form Field Mapping:
Your contact form automatically sends these fields to EmailJS:
- **name** → `{{name}}` in template
- **email** → `{{email}}` in template
- **message** → `{{message}}` in template

Make sure your EmailJS template uses these exact variable names!

## Features You Now Have:
✅ Direct email delivery to your inbox
✅ No backend server needed
✅ Form validation
✅ Loading states while sending
✅ Success/error messages
✅ 200 free emails per month

## Troubleshooting:
- **Not receiving emails?** Check your spam folder
- **"Unauthorized" error?** Double-check your Service ID, Template ID, and Public Key
- **Still not working?** Make sure your email service is connected properly in EmailJS dashboard

---

Your portfolio is now fully functional with a working contact form! 🎉
