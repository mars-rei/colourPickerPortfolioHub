// edited from https://casesandberg.github.io/react-color/#usage-include

import React from 'react';
import { SketchPicker } from 'react-color';

class Component extends React.Component {
  state = {
    color: '#000000'
  };

  handleChange = (color) => {
    this.setState({ color: color.hex });
    
    if (this.props.onColorChange) {
      this.props.onColorChange(color.hex);
    }
  };

  render() {
    return (
      <div>
        <SketchPicker 
          color={this.state.color}
          onChange={this.handleChange}
        />
      </div>
    );
  }
}

export { Component };