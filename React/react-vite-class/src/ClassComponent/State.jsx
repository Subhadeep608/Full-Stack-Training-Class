import { Component } from "react";

class StatefulComponent extends Component {

  render() {
    return (
      <div>
        <h3>
          Name: {this.props.name} 
        </h3>
        <h3>
          Email: {this.props.email}
        </h3>
        <h3>Address: {this.props.address}</h3>
      </div>
    );
  }
}

export default StatefulComponent;
