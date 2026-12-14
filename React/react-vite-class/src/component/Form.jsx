import { useState } from "react";


function Forms() {
  const [formData, setFormData] = useState({
    name: " ",
    email: " ",
  });

  const handelChange = (e) => {
    let fieldName = e.target.name;
    let newValue = e.target.value;

    setFormData((currentData) => {
      return {
        ...currentData,
        [fieldName]: newValue,
      };
    });
  };

  const handelSubmit = (event) => {
    event.preventDefault();
    console.log(formData.name);
    console.log(formData.email);
  };

  return (
    <>
      <form onSubmit={handelSubmit}>
        <label htmlFor="name">Name</label> <br />
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handelChange}
        />
        <br />
        <label htmlFor="email">Email</label><br/>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handelChange}
        /><br/><br/>
        <button type="submit">Submit</button><br/>
      </form>
      <h3>my name is : {formData.name}</h3>
      <h3>my email is : {formData.email}</h3>
    </>
  );
}

// - e.preventDefault()
// - onChange()
// - onSubmit()
export default Forms;
