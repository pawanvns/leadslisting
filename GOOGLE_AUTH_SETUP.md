# Google Authentication Setup Guide

This guide will help you set up Google Sign-In functionality for your React application.

## Prerequisites

- A Google account
- Access to Google Cloud Console

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click on "Select a project" at the top of the page
3. Click "New Project"
4. Enter a project name (e.g., "My Business Directory")
5. Click "Create"

## Step 2: Enable Required APIs

1. In your new project, go to "APIs & Services" > "Library"
2. Search for and enable these APIs:
   - **Google+ API** (if available)
   - **Google Identity Services API**
   - **Google OAuth2 API**

## Step 3: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth 2.0 Client ID"
3. If prompted, configure the OAuth consent screen:
   - Choose "External" user type
   - Fill in the required information (App name, User support email, Developer contact information)
   - Add scopes: `openid`, `profile`, `email`
   - Add test users if needed
4. Click "Create"

## Step 4: Configure OAuth 2.0 Client ID

1. Application type: **Web application**
2. Name: Give it a descriptive name (e.g., "Business Directory Web Client")
3. Authorized JavaScript origins:
   - For development: `http://localhost:3000`
   - For production: `https://yourdomain.com` (replace with your actual domain)
4. Authorized redirect URIs (optional for client-side auth):
   - For development: `http://localhost:3000/auth/google/callback`
   - For production: `https://yourdomain.com/auth/google/callback`
5. Click "Create"

## Step 5: Get Your Client ID

After creating the OAuth 2.0 Client ID, you'll see a popup with your credentials. Copy the **Client ID** (not the Client Secret).

## Step 6: Configure Your Application

1. Open `src/config/googleConfig.js`
2. Replace `YOUR_GOOGLE_CLIENT_ID_HERE` with your actual Client ID:

```javascript
export const GOOGLE_CONFIG = {
  CLIENT_ID: '497787448558-q2i2p8vqf63pmegovmoglntcp573grni.apps.googleusercontent.com', // Your actual Client ID
  // ... rest of the config
};
```

## Step 7: Test the Implementation

1. Start your development server: `npm start`
2. Navigate to the login page
3. Click the "Sign in with Google" button
4. You should see the Google Sign-In popup
5. After successful authentication, you'll be redirected to the dashboard

## Troubleshooting

### Common Issues:

1. **"Invalid Client ID" error**
   - Make sure you've copied the correct Client ID
   - Verify the Client ID is for a "Web application" type
   - Check that your domain is in the authorized origins

2. **"Redirect URI mismatch" error**
   - Ensure your domain is listed in authorized JavaScript origins
   - For localhost, use `http://localhost:3000` (not `https`)

3. **"Google Sign-In not initialized" error**
   - Check the browser console for script loading errors
   - Verify your internet connection
   - Make sure the Google Identity Services script is loading

4. **Button not rendering**
   - Check that the element with ID `google-signin-button` exists
   - Verify the Google Auth service is properly initialized
   - Check browser console for JavaScript errors

### Development vs Production:

- **Development**: Use `http://localhost:3000` in authorized origins
- **Production**: Use your actual domain (e.g., `https://myapp.com`)
- You can have multiple origins for the same Client ID

## Security Best Practices

1. **Never expose your Client Secret** in client-side code
2. **Use HTTPS in production** - Google requires it for OAuth
3. **Validate tokens on your backend** for sensitive operations
4. **Implement proper session management**
5. **Add CSRF protection** for your authentication endpoints

## Backend Integration (Optional)

For a more secure implementation, you should:

1. Send the Google ID token to your backend
2. Verify the token on your server
3. Create or update user records in your database
4. Issue your own session tokens

Example backend verification (Node.js):
```javascript
const { OAuth2Client } = require('google-auth-library');
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

async function verifyGoogleToken(token) {
  const ticket = await client.verifyIdToken({
    idToken: token,
    audience: process.env.GOOGLE_CLIENT_ID
  });
  return ticket.getPayload();
}
```

## Additional Resources

- [Google Identity Services Documentation](https://developers.google.com/identity/gsi/web)
- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Google Cloud Console](https://console.cloud.google.com/)

## Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify your Google Cloud Console configuration
3. Test with a different browser
4. Check the Google Identity Services documentation 

if (!class_exists('Google_Client')) {
    die('Google_Client class not found. Check autoload path or run composer install.');
} 