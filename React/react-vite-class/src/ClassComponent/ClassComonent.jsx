import { Component } from "react";

class Wellcome extends Component {
  render() {
    return (
      <>
        <h3>hello {this.props.message}, class-component</h3>
      </>
    );
  }
}

export default Wellcome;
