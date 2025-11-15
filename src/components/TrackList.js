import React, {Component} from 'react';

/**
 * TrackList Component
 *
 * Displays a list of music tracks for the current user.
 * Currently renders raw JSON strings, but should be enhanced to parse
 * and display track information in a structured format.
 *
 * @class TrackList
 * @extends {Component}
 */
class TrackList extends Component {

  /**
   * Renders the track list
   *
   * Currently displays raw JSON strings from the songList prop.
   *
   * TODO: Parse the JSON strings and display track information in a formatted way
   * (e.g., track title, artist, album, duration, etc.)
   * TODO: Add styling and layout for better visual presentation
   * TODO: Consider using Material-UI List or Table components
   *
   * @returns {JSX.Element} Container div with track list items
   */
  render() {
    // Get song list from props (array of JSON strings)
    let songList = this.props.songList;

    return (
      <div>
        {/* Render each track - currently just displays raw JSON strings */}
        {songList}
      </div>
    )

  }
}

export default TrackList;