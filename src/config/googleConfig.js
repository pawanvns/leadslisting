// Google OAuth Configuration
// IMPORTANT: You need to set up your own Google OAuth credentials
// Follow the instructions below to get your Client ID

export const GOOGLE_CONFIG = {
  // Replace this with your actual Google Client ID from Google Cloud Console
  CLIENT_ID: '497787448558-q2i2p8vqf63pmegovmoglntcp573grni.apps.googleusercontent.com',
  
  // Production Client ID (if different)
  PRODUCTION_CLIENT_ID: '497787448558-q2i2p8vqf63pmegovmoglntcp573grni.apps.googleusercontent.com',
  
  // Scopes for Google Sign-In
  SCOPES: [
    'openid',
    'profile',
    'email'
  ],
  
  // Redirect URI (optional, for server-side auth)
  REDIRECT_URI: window.location.origin + '/auth/google/callback'
};

// Helper function to get the appropriate client ID based on environment
export const getGoogleClientId = () => {
  if (process.env.NODE_ENV === 'production') {
    return GOOGLE_CONFIG.PRODUCTION_CLIENT_ID || GOOGLE_CONFIG.CLIENT_ID;
  }
  return GOOGLE_CONFIG.CLIENT_ID;
};

/*
=== GOOGLE OAUTH SETUP INSTRUCTIONS ===

To fix the "Authorization Error" and "no registered origin" error, follow these steps:

1. Go to Google Cloud Console: https://console.cloud.google.com/
2. Create a new project or select an existing one
3. Enable the Google Identity Services API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Identity Services API"
   - Click on it and press "Enable"

4. Create OAuth 2.0 credentials:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth 2.0 Client IDs"
   - Choose "Web application" as the application type

5. Configure the OAuth consent screen:
   - Go to "APIs & Services" > "OAuth consent screen"
   - Choose "External" user type
   - Fill in the required information (App name, User support email, Developer contact)
   - Add scopes: openid, profile, email
   - Add test users if needed

6. Set up authorized origins:
   - In your OAuth 2.0 Client ID settings, add these to "Authorized JavaScript origins":
     * http://localhost:3000 (for development)
     * http://localhost:3001 (if you're using a different port)
     * https://yourdomain.com (for production - replace with your actual domain)

7. Copy your Client ID:
   - After creating the OAuth 2.0 Client ID, copy the Client ID
   - Replace 'YOUR_GOOGLE_CLIENT_ID_HERE' in this file with your actual Client ID

8. Test the setup:
   - Restart your development server
   - Try logging in with Google again

Note: If you're still getting errors, make sure:
- The domain you're accessing the app from is exactly listed in the authorized origins
- You're using the correct Client ID
- The Google Identity Services API is enabled
- Your OAuth consent screen is properly configured
*/

//production: https://www.business-directory.in
// Instructions for setting up Google OAuth:
/*
1. Go to Google Cloud Console (https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API and Google Identity Services API
4. Go to "Credentials" section
5. Create a new "OAuth 2.0 Client ID"
6. Set the application type to "Web application"
7. Add your domain to authorized origins:
   - For development: http://localhost:3000
   - For production: https://blist.aihelth.com/
8. Copy the Client ID and replace 'YOUR_GOOGLE_CLIENT_ID_HERE' above
*/ 