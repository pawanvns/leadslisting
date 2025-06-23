# Google OAuth Setup Guide

## Problem
You're getting this error:
```
Access blocked: Authorization Error
pawan.mishra@jaipuria.edu.in
no registered origin
Error 401: invalid_client
```

This happens because your Google OAuth client is not properly configured for your domain.

## Solution

### Step 1: Go to Google Cloud Console
1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Sign in with your Google account
3. Create a new project or select an existing one

### Step 2: Enable Required APIs
1. Go to **"APIs & Services"** > **"Library"**
2. Search for **"Google Identity Services API"**
3. Click on it and press **"Enable"**

### Step 3: Configure OAuth Consent Screen
1. Go to **"APIs & Services"** > **"OAuth consent screen"**
2. Choose **"External"** user type
3. Fill in the required information:
   - **App name**: Your business directory name
   - **User support email**: Your email
   - **Developer contact information**: Your email
4. Click **"Save and Continue"**
5. On the Scopes page, click **"Save and Continue"**
6. On the Test users page, add your email as a test user
7. Click **"Save and Continue"**

### Step 4: Create OAuth 2.0 Credentials
1. Go to **"APIs & Services"** > **"Credentials"**
2. Click **"Create Credentials"** > **"OAuth 2.0 Client IDs"**
3. Choose **"Web application"** as the application type
4. Set the name (e.g., "Business Directory Web Client")

### Step 5: Configure Authorized Origins
In the OAuth 2.0 Client ID settings, add these to **"Authorized JavaScript origins"**:

**For Development:**
- `http://localhost:3000`
- `https://blist.aihelth.com/` (if using different port)

**For Production:**
- `bl` (replace with your actual domain)

### Step 6: Get Your Client ID
1. After creating the OAuth 2.0 Client ID, you'll see a popup with your credentials
2. Copy the **Client ID** (it looks like: `123456789-abcdefghijklmnop.apps.googleusercontent.com`)

### Step 7: Update Your Configuration
1. Open `src/config/googleConfig.js`
2. Replace `'YOUR_GOOGLE_CLIENT_ID_HERE'` with your actual Client ID
3. Save the file

### Step 8: Test the Setup
1. Restart your development server
2. Try logging in with Google again

## Troubleshooting

### Still getting "no registered origin" error?
- Make sure the domain you're accessing the app from is **exactly** listed in the authorized origins
- Check that you're using the correct Client ID
- Ensure the Google Identity Services API is enabled

### Getting "invalid_client" error?
- Verify you copied the Client ID correctly
- Make sure there are no extra spaces or characters
- Check that your OAuth consent screen is properly configured

### Getting "Access blocked" error?
- Add your email as a test user in the OAuth consent screen
- Make sure your app is in "Testing" mode (not "In production")
- Check that all required scopes are added

## Important Notes

1. **Development vs Production**: You may need different Client IDs for development and production environments
2. **Domain Matching**: The domain must match exactly - `http://localhost:3000` is different from `http://localhost:3001`
3. **HTTPS Required**: For production, you must use HTTPS
4. **Test Users**: In testing mode, only authorized test users can sign in

## Quick Check List

- [ ] Google Identity Services API enabled
- [ ] OAuth consent screen configured
- [ ] OAuth 2.0 Client ID created
- [ ] Authorized origins added (localhost:3000, your domain)
- [ ] Client ID copied to config file
- [ ] Test user added (your email)
- [ ] Development server restarted 