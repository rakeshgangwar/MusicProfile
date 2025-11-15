import React, {Component} from  'react';
import fire from '../javascript/firebase';
import TrackList from './TrackList';
import LogoutButton from './LogoutButton';

/**
 * Homepage Component
 *
 * Main dashboard displayed after successful user authentication.
 * Listens to Firebase for real-time track updates and displays the user's music profile.
 *
 * @class Homepage
 * @extends {Component}
 */
class Homepage extends Component {

  /**
   * Creates an instance of Homepage component
   *
   * @param {Object} props - Component props
   * @param {string} props.user - The authenticated user's unique ID from Firebase
   * @param {Object} context - Component context
   */
  constructor (props, context) {
    super(props, context);

    // Initialize component state
    this.state = {
      currentTrack: null,  // The most recently added track
      trackList: []        // Array of all tracks for this user
    };

    // Bind event handler to component instance
    this.handleData = this.handleData.bind(this);
  }

  /**
   * Lifecycle method called after component mounts
   *
   * Sets up a Firebase database listener for the current user's tracks.
   * The listener fires whenever a new track is added to the user's collection,
   * triggering real-time updates to the UI.
   */
  componentDidMount() {
    let self = this;
    let userId = this.props.user;

    // Get reference to user's track collection in Firebase
    let songList = fire.database().ref(userId);

    // Listen for new tracks being added
    // Note: 'child_added' fires once for each existing child and again when a new child is added
    songList.on('child_added', function (data) {
      // Convert Firebase data snapshot to JSON string and handle it
      self.handleData(JSON.stringify(data.val()));
    });
  }

  /**
   * Handles incoming track data from Firebase
   *
   * Adds new track data to the component state, updating both the current track
   * and the complete track list. This triggers a re-render of the TrackList component.
   *
   * @param {string} data - JSON string containing track information
   */
  handleData(data) {
    // Get current track list from state
    let list = this.state.trackList;

    // Add new track to the list
    list.push(data);

    // Log for debugging
    console.log("Homepage - ",data);

    // Update state with new track and updated list
    this.setState({
      currentTrack: data,
      trackList: list
    })
  }

  /**
   * Renders the homepage UI
   *
   * @returns {JSX.Element} Homepage containing track list and logout button
   */
  render() {
    return (
      <div>
        <h1>Rakesh Gangwar</h1>
        <TrackList songList={this.state.trackList}/>
        <LogoutButton/>
      </div>
    )
  }
}

export default Homepage;
