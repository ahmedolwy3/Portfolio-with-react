import React from 'react';
import { Container, ProgressBar, Row, Col } from 'react-bootstrap';

const skillsData = [
  { name: 'HTML', value: 95 },
  { name: 'CSS', value: 85 },
  { name: 'JavaScript', value: 75 },
  // Add more skills here
];

function Skills() {
  return (
    <Container className="my-5">
      <h2 className="text-center">Skills</h2>
      <Row className="my-4">
        {skillsData.map((skill, index) => (
          <Col key={index} xs={12} className="mb-3">
            <div className="d-flex justify-content-between">
              <span>{skill.name}</span>
              <span>{skill.value}%</span>
            </div>
            <ProgressBar now={skill.value} variant="info" />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Skills;