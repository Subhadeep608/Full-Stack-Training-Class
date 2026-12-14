import { useState } from "react";

function UserForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.password.trim()
    ) {
      return;
    }

    const newUser = {
      id: Date.now(),
      ...formData,
      submittedAt: new Date().toLocaleString(),
    };

    setUsers([...users, newUser]);

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  //Create the Edit function
  const handelEdit = (user) => {
    setEditId(user.id);

    setFormData({
      name: user.name,
      email: user.email,
      password: user.password,
    });
  };

  //save this edit
  const handelSave = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.password.trim()
    ) {
      return;
    }

    const updateUsers = users.map((user) => {
      if (user.id === editId) {
        return {
          ...user,
          ...formData,
        };
      }

      return user;
    });

    setUsers(updateUsers);

    setEditId(null);

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  //delete user
  const handelDelete = (id) => {
    const updateUsers = users.filter((user) => {
      user.id !== id;
    });
    setUsers(updateUsers);
  };
  return (
    <div className="user-form-main">
      <h2>User Registration Form</h2>

      <form onSubmit={editId !== null ? handelSave : handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
        />

        <button type="submit">
          {editId !== null ? "Save change" : "Submit"}
        </button>
      </form>

      <h2>Submitted Users</h2>

      <div className="user-container">
        {users.map((user) => (
          <div className="user-card" key={user.id}>
            <div style={{display: "flex", gap: "20px"}}>
              <button type="button" onClick={() => handelEdit(user)}>
                Edit
              </button>
              <button onClick={() => handelDelete(user.id)}>Delete</button>
            </div>
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>Password: {user.password}</p>
            <small>{user.submittedAt}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserForm;
