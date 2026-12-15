import "./index.css";
import Users from "./ClassComponent/Fetching.jsx";
import { Component } from "react";

class App extends Component {
  // State lives in this.state, which must be an object
  // state = {
  //   Student: [
  //     {
  //       name: " Subha",
  //       email: "subha@gmail.com",
  //       address: " Bhubaneswar, Odisha",
  //     },
  //     {
  //       name: " Asha",
  //       email: "asha@gmail.com",
  //       address: " puri, Odisha",
  //     },
  //     {
  //       name: " Deba",
  //       email: "deba@gmail.com",
  //       address: " Pune",
  //     },
  //     {
  //       name: " priyanka",
  //       email: "priyanka@gmail.com",
  //       address: " Kendrapada, Odisha",
  //     },
  //   ],
  // };

  render() {
    return (
      <>
        <Users />

        {/* {this.state.Student.map((stud, ind) => {
          return (
            <StatefulComponent
              name={stud.name}
              email={stud.email}
              address={stud.address}
              key={ind}
            />
          );
        })} */}
      </>
    );
  }
}

export default App;
