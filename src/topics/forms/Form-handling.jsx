import React, { useState } from "react";
import { Button, Card, Form } from "react-bootstrap";
import toast from "react-hot-toast";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

function FormHandling() {
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [users, setUsers] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  function changeHandler(e) {
    const name = e.target.name;
    const value = e.target.value;
    setUser({ ...user, [name]: value });
  }

  function submitHandler(e) {
    e.preventDefault();
    console.log(user);
    if (user.firstName && user.lastName && user.email && user.password) {
      setUsers([...users, user]);
      console.log(users);
      setUser({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
      });
      toast.success("User registered successfully");
    } else {
      alert("Please fill all the fields");
    }
  }
  return (
    <div>
      <Form
        onSubmit={submitHandler}
        className="w-1/3 mx-auto border border-gray-500 p-4 rounded mt-4 shadow-2xl"
      >
        <h2>User Registeration</h2>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Label>First name</Form.Label>
          <Form.Control
            type="text"
            placeholder="John"
            value={user.firstName}
            onChange={changeHandler}
            name="firstName"
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
          <Form.Label>Last name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Doe"
            value={user.lastName}
            onChange={changeHandler}
            name="lastName"
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="john@gmail.com"
            value={user.email}
            onChange={changeHandler}
            name="email"
          />
        </Form.Group>
        <Form.Group
          className="mb-3 relative"
          controlId="exampleForm.ControlInput4"
        >
          <Form.Label>Password</Form.Label>
          <Form.Control
            type={showPassword ? "text" : "password"}
            placeholder="*******"
            value={user.password}
            onChange={changeHandler}
            name="password"
          />
          <div onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? (
              <FaRegEye className="absolute top-10 right-2" />
            ) : (
              <FaRegEyeSlash className="absolute top-10 right-2" />
            )}
          </div>
        </Form.Group>
        <Button type="submit" variant="success" className="w-full mt-4">
          Submit
        </Button>
      </Form>
      <div className="cards flex container gap-2 mt-4 flex-wrap justify-start">
        {users.map((mereUser) => {
          return (
            <Card style={{ width: "16rem" }}>
              <Card.Img variant="top" src="holder.js/100px180" />
              <Card.Body>
                <Card.Title>{mereUser.firstName}</Card.Title>
                <Card.Text>{mereUser.lastName}</Card.Text>
                <Card.Text>{mereUser.email}</Card.Text>
                <Button variant="primary">{mereUser.password}</Button>
              </Card.Body>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default FormHandling;
