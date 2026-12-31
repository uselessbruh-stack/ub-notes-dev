# UB Notes - Cross-Device Note Taking App

A modern, cross-device note-taking application built with Electron and Firebase, featuring comprehensive notes management, collections organization, and seamless real-time synchronization across all your devices.

![UB Notes preview](./preview.png)

## ✨ Features

### 🔐 Professional Authentication System

- **Email/Password Authentication** - Secure signup and login with validation
- **User Profile Management** - Full name capitalization and user information storage
- **Session Management** - Automatic authentication state handling
- **Password Security** - Toggle visibility and strength validation
- **User Data Protection** - Secure Firestore integration with user collections

### 📝 Advanced Notes Management

- **Rich Note Creation** - Create notes with titles and optional descriptions
- **Flexible Note Types** - Support for title-only notes or detailed descriptions
- **Real-time Updates** - Instant synchronization across devices
- **Note Operations** - Edit, delete, and organize notes efficiently
- **Bulk Operations** - Select multiple notes for batch deletion

### 📁 Collections & Organization

- **Custom Collections** - Create unlimited collections to organize notes
- **Collection Management** - Rename, delete, and reorder collections
- **Intuitive Navigation** - Sidebar with collections overview
- **Smart UI** - Context-aware interface that adapts to collection state
- **Collection Actions** - Advanced menu with rename and delete options

### 🎨 Modern UI/UX Design

- **Beautiful Interface** - Professional gradient design with smooth animations
- **Responsive Layout** - Optimized for different screen sizes
- **Interactive Elements** - Hover effects, transitions, and visual feedback
- **Contextual Modals** - Clean modal dialogs for all operations
- **Masonry Layout** - Pinterest-style note cards with optimal spacing
- **Professional Typography** - Carefully selected fonts and spacing

### 🔄 Cross-Device Synchronization

- **Real-time Firebase Integration** - Instant data sync across devices
- **Cloud Storage** - All notes and collections stored securely in Firestore
- **Offline Resilience** - Graceful handling of connection issues
- **Data Consistency** - Automatic conflict resolution and state management

### 🛡️ Security & Reliability

- **Data Validation** - Client and server-side validation
- **Error Handling** - Comprehensive error messages and recovery
- **Secure Operations** - All database operations use proper authentication
- **Privacy Protection** - User data isolation and secure access patterns

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Firebase account
- Basic understanding of Electron applications

### Installation

1. **Clone or download the project**

   ```bash
   git clone <repository-url>
   cd UBnotes
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project or select an existing one
   - Enable Authentication and Firestore Database
   - Copy your Firebase configuration

4. **Configure Firebase**
   - Open `firebase-config.js`
   - Replace the placeholder values with your actual Firebase configuration:

   ```javascript
   export const firebaseConfig = {
       apiKey: "your-api-key",
       authDomain: "your-project.firebaseapp.com",
       projectId: "your-project-id",
       storageBucket: "your-project.appspot.com",
       messagingSenderId: "your-sender-id",
       appId: "your-app-id"
   };
   ```

5. **Enable Authentication**
   - In Firebase Console, go to Authentication > Sign-in method
   - Enable Email/Password authentication
   - Add authorized domains if needed

6. **Set up Firestore Database**
   - Go to Firestore Database in Firebase Console
   - Click "Create database"
   - Choose "Start in test mode" for development

### Running the Application

```bash
npm start
```

This launches the Electron application with the full notes interface.

## 📁 Project Structure

```text
UBnotes/
├── index.html          # Main application interface with complete UI
├── auth.js             # Firebase authentication & notes management
├── firebase-config.js  # Firebase configuration template
├── index.js            # Electron main process & window management
├── main.js             # Additional functionality (currently empty)
├── package.json        # Project dependencies and scripts
└── README.md           # Project documentation
```

## 🎯 How to Use

### Getting Started

1. **Create Account or Sign In**
   - Launch the application
   - Choose to sign up with email/password or sign in to existing account
   - Complete the authentication process

2. **Create Your First Collection**
   - After signing in, you'll see a welcome screen
   - Click "Create Collection" to organize your notes
   - Give your collection a descriptive name

3. **Add Notes**
   - Select a collection from the left sidebar
   - Click "Add new note" in the bottom toolbar
   - Enter a title and optional description
   - Save to add the note to your collection

### Managing Collections

- **Create**: Click "Add Collection" in the left sidebar
- **Rename**: Click the "⋮" menu next to any collection and select "Rename"
- **Delete**: Use the collection menu to delete (this removes all notes in the collection)
- **Navigate**: Click any collection to view its notes

### Managing Notes

- **Create**: Use the "Add new note" button when viewing a collection
- **View**: Notes display in a masonry layout for optimal viewing
- **Select Multiple**: Click "Select note" to enter selection mode
- **Delete**: Select notes and click "Delete" to remove them
- **Title-Only**: Check "No description" when creating for simple note cards

### Advanced Features

- **Real-time Sync**: All changes sync automatically across devices
- **Responsive Design**: Works on different screen sizes
- **Keyboard Shortcuts**: Use Enter to confirm actions in modals
- **Smart UI**: Interface adapts based on whether you have collections/notes

## ⚡ Firebase Setup Details

### Database Structure

The application uses these Firestore collections:

1. **`ubnotesuser`** - User profile information
   - `userEmail`: User's email address
   - `fullName`: User's display name
   - `personalCollections`: Array of collection IDs
   - `accountCreatedTime`: Account creation timestamp
   - `lastLogin`: Last login timestamp

2. **`ubnotesusercollections`** - Note collections
   - `collectionName`: Name of the collection
   - `owner`: User ID who owns the collection
   - `noteTitles`: Object containing note titles
   - `noteDescription`: Object containing note descriptions
   - `noteCreated`: Object containing creation timestamps
   - `noteUpdated`: Object containing update timestamps

### Authentication Setup

1. **Email/Password Authentication**
   - Enabled by default in Firebase projects
   - Handles user registration and login
   - Automatic profile creation in Firestore

2. **Firestore Security Rules** (for production)

   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /ubnotesuser/{userId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
       match /ubnotesusercollections/{collectionId} {
         allow read, write: if request.auth != null && 
           request.auth.uid == resource.data.owner;
       }
     }
   }
   ```

## 🛠️ Development

### Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Desktop Framework**: Electron
- **Backend/Database**: Firebase (Firestore + Authentication)
- **Styling**: Modern CSS with gradients, flexbox, and grid
- **Real-time Updates**: Firebase SDK with real-time listeners

### Architecture Overview

The application follows a modular architecture:

- **`index.html`**: Complete UI definition with embedded CSS and JavaScript
- **`auth.js`**: Authentication, notes management, and Firebase integration
- **`index.js`**: Electron main process and window configuration
- **`firebase-config.js`**: Firebase project configuration

### Key Features Implementation

- **Responsive Design**: CSS Grid and Flexbox for optimal layouts
- **Real-time Sync**: Firebase real-time listeners for instant updates
- **Modular Modals**: Reusable modal components for all user interactions
- **State Management**: Client-side state management with Firestore sync
- **Error Handling**: Comprehensive error handling with user-friendly messages

### Adding New Features

The codebase is designed for easy extension:

- **New Note Types**: Extend the note creation modal and database schema
- **Additional Collections**: Modify the collections management system
- **UI Enhancements**: Add new CSS classes and JavaScript interactions
- **Database Operations**: Use the existing Firestore patterns for new features

### Development Scripts

- **`npm start`**: Launch the application in development mode
- **`npm run dev`**: Start with developer tools enabled
- **`npm run build`**: Prepare for production (coming soon)

## 🔧 Troubleshooting

### Common Issues

1. **Application won't start**

   - Verify Node.js installation: `node --version`
   - Ensure dependencies are installed: `npm install`
   - Check for syntax errors in JavaScript files

2. **Firebase connection errors**

   - Verify Firebase configuration in `firebase-config.js`
   - Ensure Firestore Database is created and accessible
   - Check Authentication settings in Firebase Console
   - Verify network connectivity

3. **Notes not saving or syncing**

   - Check browser console for Firebase errors
   - Verify Firestore security rules allow read/write access
   - Ensure user is properly authenticated
   - Check Firestore quotas and billing settings

4. **UI display issues**

   - Hard refresh the application (Ctrl+R)
   - Check for CSS conflicts in browser dev tools
   - Verify responsive breakpoints are working
   - Ensure all modals are properly configured

5. **Electron-specific issues**

   - Update Electron to latest version
   - Check renderer process console for errors
   - Verify nodeIntegration settings in `index.js`
   - Test in browser first to isolate Electron issues

### Debug Mode

Enable developer tools by uncommenting this line in `index.js`:

```javascript
win.webContents.openDevTools();
```

### Getting Help

If issues persist:

1. Check browser/Electron console for error messages
2. Verify Firebase project configuration and status
3. Test Firebase operations in browser console
4. Check Firestore rules and permissions
5. Ensure all dependencies are up to date

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to:

- Report bugs and issues
- Suggest new features and improvements
- Submit pull requests with enhancements
- Improve documentation and examples
- Share usage feedback and suggestions

---

**Note**: This is a development version. For production deployment, ensure proper security rules, environment configuration, and performance optimization.
