# 🔧 Firebase Authentication Troubleshooting Guide

## Current Issue: "Missing or insufficient permissions"

This error typically occurs due to one of several configuration issues. Let's diagnose step by step:

## 🔍 **Step 1: Check Firebase Console Setup**

### 1.1 **Authentication Providers**
Go to Firebase Console → Authentication → Sign-in method:
- ✅ **Email/Password**: Must be enabled
- ✅ **Google**: Must be enabled with valid OAuth 2.0 client setup
- ✅ **Facebook**: Must be enabled with valid App ID and App Secret

### 1.2 **Authorized Domains**
In Authentication → Settings → Authorized domains:
- ✅ Add `localhost` for development
- ✅ Add your production domain when deploying

### 1.3 **OAuth Redirect URIs**
For Google OAuth:
- ✅ Add `http://localhost:3001` to Google Cloud Console
- ✅ Add `https://smart-trip-fb81b.firebaseapp.com` (your auth domain)

## 🔍 **Step 2: Check Firestore Database Setup**

### 2.1 **Database Creation**
- ✅ Firestore Database must be created in Firebase Console
- ✅ Choose "Start in test mode" initially (can change rules later)

### 2.2 **Security Rules**
Apply these rules in Firestore → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write access to all documents during development
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

**⚠️ Note: These are permissive rules for development. Use proper rules in production.**

## 🔍 **Step 3: Environment Variables Check**

Verify your `.env` file has all required variables:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## 🔍 **Step 4: Test Basic Firebase Connection**

The app now includes a Firebase test component in the top-right corner that will show:
- ✅ Config status
- ✅ Auth status  
- ✅ Firestore status

## 🔍 **Step 5: Common Error Codes & Solutions**

### `auth/configuration-not-found`
- ❌ Firebase project not properly initialized
- ✅ **Solution**: Check `.env` variables and Firebase config

### `auth/unauthorized-domain`
- ❌ Domain not in authorized domains list
- ✅ **Solution**: Add `localhost` to Firebase Console → Authentication → Settings

### `permission-denied` (Firestore)
- ❌ Firestore security rules too restrictive
- ✅ **Solution**: Update rules to allow authentication

### `auth/api-key-not-valid`
- ❌ Invalid or missing API key
- ✅ **Solution**: Copy correct API key from Firebase Console

## 🔍 **Step 6: Browser Console Debugging**

Open browser DevTools and check:

1. **Console Logs**: Look for Firebase error messages
2. **Network Tab**: Check if Firebase requests are failing
3. **Application Tab**: Check localStorage for Firebase tokens

## 🔍 **Step 7: Quick Fix Checklist**

### Firebase Console:
- [ ] Project exists and is active
- [ ] Authentication → Email/Password enabled
- [ ] Authentication → Google enabled (if using)
- [ ] Firestore Database created
- [ ] Firestore rules allow access
- [ ] Authorized domains include localhost

### Code:
- [ ] `.env` file has all Firebase config variables
- [ ] Firebase config imports environment variables correctly
- [ ] AuthService class exported correctly
- [ ] AuthProvider wraps the entire app

### Browser:
- [ ] Clear browser cache and localStorage
- [ ] Try incognito/private mode
- [ ] Check console for error messages

## 🚀 **Test Commands**

```bash
# Restart development server
npm run dev

# Clear node modules and reinstall
npm install

# Check environment variables
echo $VITE_FIREBASE_API_KEY
```

## 📞 **Still Having Issues?**

1. **Check Firebase Status**: https://status.firebase.google.com/
2. **Verify Project Billing**: Some features require Firebase Blaze plan
3. **Check Browser Support**: Ensure modern browser with JavaScript enabled
4. **Network Issues**: Try different network or disable VPN

## 🔧 **Emergency Reset**

If nothing works, try this complete reset:

1. **Create new Firebase project**
2. **Copy new config to `.env`**
3. **Enable Authentication and Firestore**
4. **Set permissive Firestore rules**
5. **Clear browser data and restart dev server**

---

**Current Status**: Check the Firebase Test component (top-right corner) for real-time status of your Firebase connection.