import React, {Component} from  'react';
import Button from 'material-ui/Button';
import fire from '../javascript/firebase';

/**
 * LogoutButton Component
 *
 * Provides a button for users to sign out of the application.
 * Handles the Firebase authentication sign-out process and automatically
 * redirects to the login page via App component's auth state listener.
 *
 * @class LogoutButton
 * @extends {Component}
 */
class LogoutButton extends Component {
  /**
   * Creates an instance of LogoutButton component
   *
   * @param {Object} props - Component props
   */
  constructor(props){
    super(props);

    // Bind event handler to component instance
    this.handleLogout = this.handleLogout.bind(this);
  }

  /**
   * Handles user logout
   *
   * Signs the user out using Firebase authentication.
   * On successful sign out, the App component's auth state listener
   * automatically detects the change and redirects to the login page.
   *
   * Errors are logged to console but not displayed to user (enhancement needed).
   */
  handleLogout(){
    // Sign out the current user from Firebase
    fire.auth().signOut().then(function () {
      // Log successful logout
      console.log("User signed out!")
    }).catch(function (error) {
      // Log any errors that occur during sign out
      // TODO: Display error message to user instead of just logging
      console.log(error);
    })
  }

  /**
   * Renders the logout button
   *
   * @returns {JSX.Element} Material-UI button for signing out
   */
  render() {
    return (
      <Button raised color="primary" onClick={this.handleLogout}>Sign Out</Button>
    )
  }
}

export default LogoutButton;