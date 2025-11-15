import React, { Component } from 'react';
import Button from 'material-ui/Button';
import Input from 'material-ui/Input';
import fire from '../javascript/firebase';

/**
 * Loginpage Component
 *
 * Provides user authentication interface using Firebase email/password authentication.
 * Displays input fields for username (email) and password, and handles the login process.
 *
 * @class Loginpage
 * @extends {Component}
 */
class Loginpage extends Component {

  /**
   * Creates an instance of Loginpage component
   *
   * @param {Object} props - Component props
   * @param {Object} context - Component context
   */
  constructor(props, context){
    super(props, context);

    // Initialize form state
    this.state = {
      username:"",  // User's email address
      password:""   // User's password
    };

    // Bind event handler to component instance
    this.handleLogin = this.handleLogin.bind(this);
  }

  /**
   * Handles user login attempt
   *
   * Authenticates user using Firebase email/password authentication.
   * On successful authentication, Firebase automatically triggers auth state change
   * in the App component, causing redirect to Homepage.
   *
   * Errors are logged to console but not displayed to user (enhancement needed).
   */
  handleLogin() {
    let username = this.state.username;
    let password = this.state.password;

    // Attempt to sign in with Firebase authentication
    fire.auth().signInWithEmailAndPassword(username, password).catch(function (error) {
      // Log authentication errors
      // TODO: Display error message to user instead of just logging
      console.log(error);
    });
  }

  /**
   * Renders the login form UI
   *
   * @returns {JSX.Element} Login form with email, password inputs and submit button
   */
  render() {
    return(
      <div>
        <h2>Login Page</h2>
        {/* Email input field - inline state update on change */}
        <Input type="text" placeholder="Username" onChange={(event) => this.setState({username: event.target.value})} />
        <br/>
        <br/>
        {/* Password input field - inline state update on change */}
        <Input type="password" placeholder="Password" onChange={(event) => this.setState({password: event.target.value})} />
        <br/>
        <br/>
        {/* Login button triggers authentication */}
        <Button raised color="primary" onClick={this.handleLogin}>Sign In</Button>
      </div>
    )
  }
}

export default Loginpage;
