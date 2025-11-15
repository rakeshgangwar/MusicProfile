/**
 * Firebase Configuration and Initialization
 *
 * This module initializes and exports the Firebase application instance.
 * Firebase provides authentication and real-time database services for the application.
 *
 * WARNING: For production use, move these configuration values to environment variables
 * to prevent exposure of API keys in client-side code.
 *
 * @module firebase
 */

import firebase from 'firebase'

/**
 * Firebase project configuration object
 *
 * Contains all necessary credentials and endpoints for connecting to Firebase services.
 * Each property corresponds to a specific Firebase service or configuration:
 *
 * - apiKey: Web API key for Firebase authentication
 * - authDomain: Domain for Firebase Authentication redirects
 * - databaseURL: URL endpoint for Firebase Realtime Database
 * - projectId: Unique identifier for the Firebase project
 * - storageBucket: Cloud Storage bucket for file uploads
 * - messagingSenderId: Sender ID for Firebase Cloud Messaging
 *
 * @type {Object}
 * @constant
 */
var config = {
  apiKey: "AIzaSyDcyCF75n5xh5l59hh-VP7cbdEGSOrGHa0",
  authDomain: "musictrack-8ff69.firebaseapp.com",
  databaseURL: "https://musictrack-8ff69.firebaseio.com",
  projectId: "musictrack-8ff69",
  storageBucket: "musictrack-8ff69.appspot.com",
  messagingSenderId: "188368040004"
};

/**
 * Initialized Firebase application instance
 *
 * This instance provides access to all Firebase services including:
 * - Authentication: fire.auth()
 * - Realtime Database: fire.database()
 * - Storage: fire.storage()
 *
 * Usage example:
 *   import fire from './javascript/firebase';
 *   fire.auth().signInWithEmailAndPassword(email, password);
 *   fire.database().ref('users').on('value', callback);
 *
 * @type {firebase.app.App}
 * @constant
 */
var fire = firebase.initializeApp(config);

export default fire;