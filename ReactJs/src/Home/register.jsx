import React, { useContext } from 'react';
import { Form, Button, Row, Col, Alert } from 'react-bootstrap';

function Register() {
  const { registerInfo, updateRegisterInfo, registerUser, registerError, isRegisterLoading
   } = useContext();

  return (
    <Form onSubmit={registerUser}>
      <Row style={{ height: "169vh", justifyContent: "center", paddingTop: "10%" }}>
        <Col xs={12}>
          <h2>Register</h2>
          <Form.Control type="text" placeholder="Nom" onChange={e => updateRegisterInfo({ ...registerInfo, name: e.target.value })} />
          <Form.Control type="email" placeholder="Email" onChange={e => updateRegisterInfo({ ...registerInfo, email: e.target.value })} />
          <Form.Control type="password" placeholder="Password" onChange={e => updateRegisterInfo({ ...registerInfo, password: e.target.value })} />
          <Button variant="primary" type="submit" disabled={isRegisterLoading}>
            {isRegisterLoading ? "Creating your account" : "Register"}
          </Button>
          {registerError?.error && (
            <Alert variant="danger">
              <p>{registerError?.message}</p>
            </Alert>
          )}
        </Col>
      </Row>
    </Form>
  );
}

export default Register;
