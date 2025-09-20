import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

function Hero() {
  return (
    <Container fluid className="text-center py-5">
      <Row className="align-items-center">
        <Col md={4}>
          {/* Use your image here */}
          <Image src="/public/Portofolio.jpg" roundedCircle fluid />
        </Col>
        <Col md={6}>
          <h1>Ahmed Olwy</h1>
          <p className="lead">Software Engineer using Mearn</p>
          <a href="#contact" className="btn btn-primary">Contact Me</a>
          {/* Add social media icons here. You'll need to install react-icons */}
        </Col>
      </Row>
    </Container>
  );
}

export default Hero;