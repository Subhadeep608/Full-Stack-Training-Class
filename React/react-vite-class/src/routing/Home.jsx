import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DynamicRouting, StudentDetails } from "./DynamicRouting";

function Home() {
  return (
    <div>
      <span>Home</span>
      <h1>Best IT Field in BBSR</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Earum, quia
        delectus, aut itaque ullam aspernatur est odit eaque doloribus
        temporibus vitae beatae voluptates nulla a totam modi recusandae
        quisquam dolorem obcaecati saepe sint? Voluptates ex eaque rem earum
        quam accusantium necessitatibus. Facilis ullam voluptates quaerat facere
        veritatis perspiciatis quas.
      </p>
      <button type="button">{"Get started ->"}</button>

      <br />
      <br />
      <br />
      <br />

      <DynamicRouting />

      
    </div>
  );
}

export default Home;
