# Development Guide

This guide provides detailed instructions for setting up a development environment, understanding the codebase, and contributing to the MusicProfile project.

## Table of Contents

- [Development Environment Setup](#development-environment-setup)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Configuration](#configuration)
- [Common Development Tasks](#common-development-tasks)
- [Testing](#testing)
- [Debugging](#debugging)
- [Code Style Guidelines](#code-style-guidelines)
- [Troubleshooting](#troubleshooting)
- [Deployment](#deployment)

## Development Environment Setup

### Prerequisites

Ensure you have the following installed:

```bash
# Check Node.js version (required: v8.x or higher)
node --version

# Check npm version (required: v5.x or higher)
npm --version

# Check git version
git --version
```

### Initial Setup

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd MusicProfile
   ```

2. **Install Dependencies**
   ```bash
   # Install all project dependencies
   npm install

   # This will install:
   # - React and React DOM
   # - Firebase SDK
   # - Material-UI components
   # - React Router
   # - Development tools
   ```

3. **Firebase Configuration**

   a. Create a Firebase project:
   - Visit [Firebase Console](https://console.firebase.google.com/)
   - Click "Add Project"
   - Follow the setup wizard

   b. Enable Authentication:
   - Navigate to Authentication > Sign-in method
   - Enable "Email/Password" provider
   - Save changes

   c. Create Realtime Database:
   - Navigate to Realtime Database
   - Click "Create Database"
   - Start in test mode (for development)
   - Note: Update rules for production (see [Security Rules](#security-rules))

   d. Get Configuration:
   - Go to Project Settings > General
   - Scroll to "Your apps" section
   - Click the web icon (</>)
   - Copy the configuration object

4. **Update Firebase Configuration**

   Edit `src/javascript/firebase.js`:
   ```javascript
   import firebase from 'firebase'

   var config = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_PROJECT.firebaseapp.com",
     databaseURL: "https://YOUR_PROJECT.firebaseio.com",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_PROJECT.appspot.com",
     messagingSenderId: "YOUR_SENDER_ID"
   };

   var fire = firebase.initializeApp(config);
   export default fire;
   ```

5. **Start Development Server**
   ```bash
   npm start
   ```

   The application will automatically open at `http://localhost:3000`

### Recommended Development Tools

- **IDE**: Visual Studio Code with extensions:
  - ESLint
  - Prettier
  - ES7+ React/Redux/React-Native snippets
  - Firebase Explorer

- **Browser Extensions**:
  - React Developer Tools
  - Redux DevTools (if you add Redux later)

- **Command Line Tools**:
  - Firebase CLI: `npm install -g firebase-tools`

## Project Structure

```
MusicProfile/
├── public/                     # Static assets
│   ├── favicon.ico            # App icon
│   ├── index.html             # HTML template
│   └── manifest.json          # PWA manifest
│
├── src/                       # Source code
│   ├── components/            # React components
│   │   ├── Homepage.js        # Main user dashboard
│   │   ├── Loginpage.js       # Authentication UI
│   │   ├── LogoutButton.js    # Logout functionality
│   │   └── TrackList.js       # Track display component
│   │
│   ├── javascript/            # Utility modules
│   │   └── firebase.js        # Firebase initialization
│   │
│   ├── App.js                 # Root component
│   ├── App.css                # App-specific styles
│   ├── App.test.js            # App tests
│   ├── index.js               # Application entry point
│   ├── index.css              # Global styles
│   └── registerServiceWorker.js # PWA service worker
│
├── docs/                      # Documentation
│   ├── ARCHITECTURE.md        # Architecture documentation
│   └── DEVELOPMENT.md         # This file
│
├── .gitignore                 # Git ignore rules
├── package.json               # Dependencies and scripts
└── README.md                  # Project overview
```

### Key Files Explained

| File | Purpose |
|------|---------|
| `src/index.js` | Entry point, renders App component |
| `src/App.js` | Root component, manages auth state |
| `src/javascript/firebase.js` | Firebase configuration and initialization |
| `public/index.html` | HTML template for the SPA |
| `package.json` | Project metadata and dependencies |

## Development Workflow

### Starting Development

```bash
# 1. Pull latest changes
git pull origin main

# 2. Install any new dependencies
npm install

# 3. Start development server
npm start
```

### Making Changes

1. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Your Changes**
   - Edit files in `src/`
   - Changes hot-reload automatically
   - Check browser console for errors

3. **Test Your Changes**
   ```bash
   npm test
   ```

4. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "feat: descriptive message about your changes"
   ```

5. **Push and Create PR**
   ```bash
   git push origin feature/your-feature-name
   ```

## Configuration

### Environment Variables

Currently, configuration is hardcoded. **Recommended improvement**:

1. **Create `.env.local` file** (already gitignored):
   ```env
   REACT_APP_FIREBASE_API_KEY=your_api_key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
   REACT_APP_FIREBASE_DATABASE_URL=your_database_url
   REACT_APP_FIREBASE_PROJECT_ID=your_project_id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   ```

2. **Update `firebase.js`**:
   ```javascript
   const config = {
     apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
     authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
     databaseURL: process.env.REACT_APP_FIREBASE_DATABASE_URL,
     projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
     storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
     messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID
   };
   ```

### Security Rules

Update Firebase Realtime Database rules:

```json
{
  "rules": {
    "$userId": {
      ".read": "$userId === auth.uid",
      ".write": "$userId === auth.uid"
    }
  }
}
```

This ensures users can only read/write their own data.

## Common Development Tasks

### Adding a New Component

1. **Create Component File**
   ```bash
   # Create new component in src/components/
   touch src/components/NewComponent.js
   ```

2. **Component Template**
   ```javascript
   import React, { Component } from 'react';

   class NewComponent extends Component {
     constructor(props) {
       super(props);
       this.state = {
         // Initial state
       };
     }

     render() {
       return (
         <div>
           {/* Component JSX */}
         </div>
       );
     }
   }

   export default NewComponent;
   ```

3. **Import and Use**
   ```javascript
   import NewComponent from './components/NewComponent';

   // In render:
   <NewComponent prop1="value" />
   ```

### Working with Firebase

**Reading Data**
```javascript
import fire from '../javascript/firebase';

// Get reference to data
const ref = fire.database().ref('path/to/data');

// Listen for changes
ref.on('value', (snapshot) => {
  const data = snapshot.val();
  console.log(data);
});

// Read once
ref.once('value', (snapshot) => {
  const data = snapshot.val();
});
```

**Writing Data**
```javascript
// Set data (overwrites)
fire.database().ref('path/to/data').set({
  key: 'value'
});

// Push data (generates unique key)
fire.database().ref('path/to/list').push({
  item: 'data'
});

// Update data (merges)
fire.database().ref('path/to/data').update({
  key: 'newValue'
});
```

**Authentication**
```javascript
// Sign in
fire.auth().signInWithEmailAndPassword(email, password)
  .then((userCredential) => {
    console.log('Signed in:', userCredential.user);
  })
  .catch((error) => {
    console.error('Error:', error);
  });

// Sign out
fire.auth().signOut();

// Get current user
const user = fire.auth().currentUser;
```

### Adding Material-UI Components

```javascript
// Import components
import Button from 'material-ui/Button';
import TextField from 'material-ui/TextField';
import Card from 'material-ui/Card';

// Use in render
<Button variant="raised" color="primary" onClick={handleClick}>
  Click Me
</Button>

<TextField
  label="Input Label"
  value={this.state.value}
  onChange={(e) => this.setState({value: e.target.value})}
/>
```

### Styling Components

**Option 1: CSS Files**
```javascript
import './MyComponent.css';

<div className="my-class">Content</div>
```

**Option 2: Inline Styles**
```javascript
const styles = {
  container: {
    padding: '20px',
    backgroundColor: '#f0f0f0'
  }
};

<div style={styles.container}>Content</div>
```

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- App.test.js
```

### Writing Tests

Create test file: `ComponentName.test.js`

```javascript
import React from 'react';
import ReactDOM from 'react-dom';
import ComponentName from './ComponentName';

it('renders without crashing', () => {
  const div = document.createElement('div');
  ReactDOM.render(<ComponentName />, div);
  ReactDOM.unmountComponentAtNode(div);
});

it('handles user input correctly', () => {
  // Test implementation
});
```

### Testing Best Practices

1. Test user interactions, not implementation details
2. Mock Firebase calls to avoid hitting real database
3. Aim for at least 70% code coverage
4. Test error cases and edge conditions

## Debugging

### Browser DevTools

**React DevTools**
- Install React DevTools extension
- Inspect component hierarchy
- View props and state
- Track component updates

**Console Debugging**
```javascript
// Add breakpoint
debugger;

// Log state
console.log('Current state:', this.state);

// Log props
console.log('Props:', this.props);

// Trace component renders
console.log('Component rendered');
```

### Firebase Debugging

**Enable Firebase Debug Mode**
```javascript
// In firebase.js
firebase.database.enableLogging(true);
```

**View Firebase Data**
- Use Firebase Console
- Install Firebase Explorer VS Code extension
- Use Chrome extension: Firebase Studio

### Common Issues

**Issue**: Component not updating
- **Check**: Is setState being called?
- **Check**: Is the data reference correct?
- **Check**: Are you mutating state directly? (Don't!)

**Issue**: Firebase permission denied
- **Check**: Are database rules configured correctly?
- **Check**: Is user authenticated?
- **Check**: Is the path correct?

## Code Style Guidelines

### JavaScript/React Conventions

**Component Structure**
```javascript
// 1. Imports
import React, { Component } from 'react';
import PropTypes from 'prop-types';

// 2. Class definition
class MyComponent extends Component {
  // 3. Constructor
  constructor(props) {
    super(props);
    this.state = {};
  }

  // 4. Lifecycle methods
  componentDidMount() {}

  // 5. Event handlers
  handleClick() {}

  // 6. Render method
  render() {
    return <div></div>;
  }
}

// 7. PropTypes (recommended to add)
MyComponent.propTypes = {
  prop1: PropTypes.string.isRequired
};

// 8. Export
export default MyComponent;
```

### Naming Conventions

- **Components**: PascalCase (e.g., `LoginPage`, `TrackList`)
- **Files**: Match component name (e.g., `LoginPage.js`)
- **Variables**: camelCase (e.g., `userName`, `trackList`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_KEY`)
- **Event Handlers**: handleEventName (e.g., `handleClick`, `handleSubmit`)

### Code Formatting

**Recommended**: Add Prettier configuration

Create `.prettierrc`:
```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2
}
```

## Troubleshooting

### Development Server Issues

**Port 3000 already in use**
```bash
# Kill process on port 3000
# On macOS/Linux:
lsof -ti:3000 | xargs kill -9

# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Module not found errors**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Firebase Issues

**Authentication errors**
- Verify email/password auth is enabled
- Check user exists in Firebase Console
- Verify Firebase config is correct

**Database permission denied**
- Update security rules (see [Security Rules](#security-rules))
- Ensure user is authenticated
- Check database path is correct

### Build Issues

**Build fails**
```bash
# Clear build cache
rm -rf build
npm run build
```

**Memory issues during build**
```bash
# Increase Node memory limit
NODE_OPTIONS=--max_old_space_size=4096 npm run build
```

## Deployment

### Production Build

```bash
# Create optimized production build
npm run build

# Output will be in /build directory
```

### Deploy to Firebase Hosting

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase Hosting**
   ```bash
   firebase init hosting
   # Select your project
   # Set public directory to: build
   # Configure as single-page app: Yes
   # Don't overwrite index.html
   ```

4. **Deploy**
   ```bash
   # Build first
   npm run build

   # Deploy to Firebase
   firebase deploy --only hosting
   ```

### Deploy to Other Platforms

**Netlify**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
npm run build
netlify deploy --prod --dir=build
```

**Vercel**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

## Performance Optimization

### Code Splitting

```javascript
// Use React.lazy for code splitting
const Homepage = React.lazy(() => import('./components/Homepage'));

// Wrap with Suspense
<Suspense fallback={<div>Loading...</div>}>
  <Homepage />
</Suspense>
```

### Bundle Analysis

```bash
# Install analyzer
npm install --save-dev source-map-explorer

# Add script to package.json
"analyze": "source-map-explorer 'build/static/js/*.js'"

# Run analysis
npm run build
npm run analyze
```

## Next Steps for Contributors

1. **Upgrade Dependencies**: Update React, Firebase, and Material-UI to latest versions
2. **Add TypeScript**: Convert to TypeScript for better type safety
3. **Implement Testing**: Add comprehensive test coverage
4. **Add Error Boundaries**: Implement proper error handling
5. **Environment Variables**: Move Firebase config to environment variables
6. **Improve TrackList**: Parse and display track data properly
7. **Add PropTypes**: Validate component props
8. **Implement Loading States**: Add spinners and skeleton screens

## Additional Resources

- [React Documentation](https://reactjs.org/docs/getting-started.html)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Material-UI Documentation](https://material-ui.com/)
- [Create React App Documentation](https://create-react-app.dev/)
- [React Router Documentation](https://reactrouter.com/)

## Getting Help

- Check existing documentation in `/docs`
- Review closed issues and PRs
- Search Stack Overflow
- Ask in project discussions/issues

---

Happy coding! 🚀
