import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';

function Bio() {
  return (
    <Container className="my-5" id="about">
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <Card className="p-4 shadow-sm">
            <h2 className="text-center mb-4">About Me</h2>
            <p className="text-center">
             As a dedicated Software Engineer with a passion for web development,
              I am proficient in building modern, responsive, and user-friendly applications.
              I have a solid understanding of the MERN stack (MongoDB, Express, React, Node.js) and a keen eye for creating clean, efficient, and maintainable code. 
             I am always eager to learn new technologies and solve complex challenges to deliver high-quality digital experiences.
            </p>
            <div className="text-center mt-3">
              {/* Ensure your CV file is in the 'public' folder */}
              <Button href="/your-cv-file.pdf" download="Ahmed_Olwy_CV.pdf" variant="primary">
                Download CV
              </Button>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Bio;