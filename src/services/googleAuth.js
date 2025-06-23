class GoogleAuthService {
  constructor() {
    this.isInitialized = false;
    this.googleUser = null;
    this.onSignInCallback = null;
  }

  // Initialize Google Sign-In
  async initialize(clientId) {
    if (this.isInitialized) return;

    return new Promise((resolve, reject) => {
      // Load Google Identity Services script
      if (!window.google) {
        const script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;
        script.onload = () => this.setupGoogleSignIn(clientId, resolve, reject);
        script.onerror = () => reject(new Error('Failed to load Google Identity Services'));
        document.head.appendChild(script);
      } else {
        this.setupGoogleSignIn(clientId, resolve, reject);
      }
    });
  }

  setupGoogleSignIn(clientId, resolve, reject) {
    try {
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: this.handleCredentialResponse.bind(this),
        auto_select: false,
        cancel_on_tap_outside: true,
      });

      this.isInitialized = true;
      resolve();
    } catch (error) {
      reject(error);
    }
  }

  // Handle the credential response from Google
  handleCredentialResponse(response) {
    try {
      // Decode the JWT token
      const payload = this.decodeJwtResponse(response.credential);
      
      this.googleUser = {
        id: payload.sub,
        email: payload.email,
        name: payload.name,
        picture: payload.picture,
        given_name: payload.given_name,
        family_name: payload.family_name,
        access_token: response.credential
      };

      // Call the callback if provided
      if (this.onSignInCallback) {
        this.onSignInCallback(this.googleUser);
      }

      console.log('Google Sign-In successful:', this.googleUser);
    } catch (error) {
      console.error('Error handling Google credential response:', error);
    }
  }

  // Decode JWT token
  decodeJwtResponse(token) {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  }

  // Render Google Sign-In button
  renderButton(elementId, options = {}) {
    if (!this.isInitialized) {
      console.error('Google Sign-In not initialized');
      this.showFallbackButton(elementId);
      return;
    }

    try {
      window.google.accounts.id.renderButton(
        document.getElementById(elementId),
        {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: 'signin_with',
          shape: 'rectangular',
          logo_alignment: 'left',
          width: '100%',
          ...options
        }
      );
    } catch (error) {
      console.error('Error rendering Google Sign-In button:', error);
      this.showFallbackButton(elementId);
    }
  }

  // Show fallback button when Google Identity Services fails
  showFallbackButton(elementId) {
    const container = document.getElementById(elementId);
    if (container) {
      const fallbackBtn = container.querySelector('.fallback-google-btn');
      if (fallbackBtn) {
        fallbackBtn.style.display = 'flex';
      }
    }
  }

  // Sign out
  signOut() {
    if (window.google && window.google.accounts) {
      window.google.accounts.id.disableAutoSelect();
      this.googleUser = null;
      console.log('Google Sign-Out successful');
    }
  }

  // Get current user
  getCurrentUser() {
    return this.googleUser;
  }

  // Set sign-in callback
  setSignInCallback(callback) {
    this.onSignInCallback = callback;
  }

  // Check if user is signed in
  isSignedIn() {
    return !!this.googleUser;
  }
}

// Create and export a singleton instance
const googleAuthService = new GoogleAuthService();
export default googleAuthService; 