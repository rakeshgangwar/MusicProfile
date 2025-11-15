import React, { Component } from 'react';
import './App.css';
import Loginpage from './components/Loginpage';
import Homepage from './components/Homepage';
import fire from './javascript/firebase';

/**
 * App Component
 *
 * Root component of the MusicProfile application. Manages authentication state
 * and conditionally renders either the login page or homepage based on user's
 * authentication status.
 *
 * @class App
 * @extends {Component}
 */
class App extends Component {

  /**
   * Creates an instance of App component
   *
   * @param {Object} props - Component props
   * @param {Object} context - Component context
   */
  constructor(props, context) {
    super(props, context);

    // Initialize component state
    this.state = {
      loggedIn: false,  // Tracks whether user is authenticated
      userId: ""        // Stores the authenticated user's unique ID
    }
  }

  /**
   * Lifecycle method called after component mounts
   *
   * Sets up Firebase authentication state listener that monitors user login/logout events.
   * When authentication state changes, updates component state accordingly and triggers re-render.
   */
  componentDidMount() {
    // Register Firebase auth state observer
    fire.auth().onAuthStateChanged((user) => {
      if(user) {
        // User is signed in - update state with user info
        this.setState({
          loggedIn: true,
          userId: user.uid
        });
        console.log("User is signed in - ",user.email);
      }
      else {
        // User is signed out - reset state
        this.setState({
          loggedIn: false,
          userId: ""
        });
      }
    })
  }

  /**
   * Renders the appropriate view based on authentication state
   *
   * @returns {JSX.Element} Either Homepage (if logged in) or Loginpage (if not logged in)
   */
  render() {
    // Conditional rendering: show Homepage for authenticated users, Loginpage otherwise
    return this.state.loggedIn ? (
        <div className="App">
          <Homepage user={this.state.userId}/>
        </div>
      ) : (
      <div className="App">
        <Loginpage/>
      </div>
    )
  }
}

export default App;
