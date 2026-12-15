import { Component } from "react";

class Users extends Component {
  state = { users: [] };

  //componentDidMount() is a React lifecycle method that runs automatically after a class component has been rendered and inserted into the DOM.
  componentDidMount() {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        return res.json();
      })
      .then((data) => this.setState({ users: data }));
  }

  render() {
    return (
      <ul>
        {this.state.users.map((user, index) => (
          <div key={index}>
            <li>{user.name}</li>
            <li>{user.username}</li>
            <li>{user.email}</li>
            <hr />
          </div>
        ))}
      </ul>
    );
  }
}

export default Users;
