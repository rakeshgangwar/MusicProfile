# MusicProfile

A real-time music tracking web application built with React and Firebase. This application allows users to authenticate and track their music listening history with real-time synchronization.

## Overview

MusicProfile (formerly SoundProfile) is a single-page application that provides user authentication and music track management. It leverages Firebase for authentication and real-time database functionality, allowing users to maintain a personalized music profile that updates in real-time.

## Key Features

- **User Authentication**: Secure email/password authentication via Firebase
- **Real-time Sync**: Music track data synchronized in real-time across sessions
- **Material Design UI**: Clean, modern interface using Material-UI components
- **Responsive Design**: Works across different device sizes
- **Session Management**: Persistent login sessions with automatic state management

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 8.x or higher
- **npm**: Version 5.x or higher (comes with Node.js)
- **Firebase Account**: Required for authentication and database services
- **Modern Web Browser**: Chrome, Firefox, Safari, or Edge

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd MusicProfile
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase** (See [Configuration](#configuration) section below)

4. **Start the development server**
   ```bash
   npm start
   ```

   The application will open automatically at `http://localhost:3000`

## Configuration

### Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Email/Password authentication in Firebase Authentication settings
3. Create a Realtime Database
4. Copy your Firebase configuration
5. Update the configuration in `src/javascript/firebase.js`:

```javascript
var config = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID"
};
```

**⚠️ Security Note**: For production deployments, move Firebase configuration to environment variables. Never commit API keys to version control.

## Usage

### Running the Application

**Development Mode**
```bash
npm start
```
Runs the app in development mode with hot reloading at `http://localhost:3000`

**Production Build**
```bash
npm run build
```
Creates an optimized production build in the `build/` directory

**Testing**
```bash
npm test
```
Launches the test runner in interactive watch mode

### Application Flow

1. **Login**: Users are presented with a login page on first visit
2. **Authentication**: Enter email and password to authenticate via Firebase
3. **Homepage**: After successful login, users see their personalized homepage
4. **Track List**: Music tracks are displayed in real-time as they're added to the database
5. **Logout**: Users can sign out using the logout button

### Code Examples

**Adding a New Track to Firebase** (from external source)
```javascript
import fire from './javascript/firebase';

// Add a track to user's profile
const userId = fire.auth().currentUser.uid;
fire.database().ref(userId).push({
  title: "Song Title",
  artist: "Artist Name",
  timestamp: Date.now()
});
```

**Listening to Track Updates**
```javascript
// Already implemented in Homepage component
fire.database().ref(userId).on('child_added', (data) => {
  console.log('New track added:', data.val());
});
```

## Project Structure

```
MusicProfile/
├── public/                  # Static files
│   ├── favicon.ico         # Application icon
│   ├── index.html          # HTML template
│   └── manifest.json       # PWA manifest
├── src/                    # Source files
│   ├── components/         # React components
│   │   ├── Homepage.js     # Main homepage after login
│   │   ├── Loginpage.js    # Authentication page
│   │   ├── LogoutButton.js # Logout functionality
│   │   └── TrackList.js    # Music track display
│   ├── javascript/         # JavaScript utilities
│   │   └── firebase.js     # Firebase configuration
│   ├── App.js             # Main application component
│   ├── App.css            # Application styles
│   ├── index.js           # Application entry point
│   └── index.css          # Global styles
├── package.json           # Project dependencies
└── .gitignore            # Git ignore rules
```

## Technology Stack

### Core Dependencies
- **React** (15.6.1) - UI library
- **React Router** (4.1.2) - Client-side routing
- **Firebase** (4.2.0) - Authentication and real-time database
- **Material-UI** (1.0.0-beta.4) - UI component library
- **Fixed Data Table** (0.6.4) - Data table component

### Development Tools
- **react-scripts** (1.0.11) - Build tooling and configuration

## Database Structure

The Firebase Realtime Database is structured as follows:

```
{
  "[userId]": {
    "[trackId]": {
      // Track data (format depends on implementation)
    }
  }
}
```

Each user's tracks are stored under their unique user ID, with individual track entries as children.

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Create production build
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (⚠️ irreversible)

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Coding Standards
- Follow existing code style and conventions
- Add comments for complex logic
- Write meaningful commit messages
- Test your changes before submitting

## Known Issues & Technical Debt

### Critical Security Issues
- Firebase API keys are exposed in client-side code - should use environment variables
- No Firebase security rules documentation

### Outdated Dependencies
- React 15.6.1 (current stable: 18.x)
- Firebase 4.2.0 (current stable: 10.x)
- Material-UI beta version (current stable: 5.x)

### Missing Features
- PropTypes validation
- Error handling UI
- Loading states
- Track data parsing in TrackList component
- Unit tests coverage

## Troubleshooting

### Common Issues

**Issue**: Application won't start
- **Solution**: Ensure Node.js and npm are installed correctly
- **Solution**: Delete `node_modules` and run `npm install` again

**Issue**: Firebase authentication fails
- **Solution**: Verify Firebase configuration is correct
- **Solution**: Ensure Email/Password authentication is enabled in Firebase Console

**Issue**: Tracks not appearing
- **Solution**: Check Firebase Database rules allow read/write access
- **Solution**: Verify user is authenticated
- **Solution**: Check browser console for errors

## License

This project is private and not currently licensed for public use.

## Support

For issues, questions, or contributions, please open an issue on the repository.

## Roadmap

Potential future enhancements:
- Upgrade to latest React and Firebase versions
- Implement environment variable configuration
- Add track search and filtering
- Implement proper track data structure and display
- Add user profile management
- Implement social features (sharing, following)
- Add music streaming integration (Spotify, Apple Music)
- Mobile application version

---

**Note**: This application was created as a music tracking profile system and requires active Firebase configuration to function properly.
