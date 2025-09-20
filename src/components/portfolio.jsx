import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

// Dummy data for projects. In a real app, this might come from a JSON file or API.
const projects = [
  {
    title: "Management Stock system",
    description: "Managing inventory and stock levels efficiently.",
    image: "/public/Crud.png",
    link: "https://github.com/ahmedolwy3/CRUD"
  },
  {
    title: "Scrolling Website",
    description: "A 2d Animation scrolling website.",
    image: "/public/Scrolling Website.png",
    link: "https://github.com/ahmedolwy3/scrolling-Website"
  },
  {
    title: "E-commerce Platform",
    description: "Buy Products online with ease.",
    image: "/public/Thumbnail of E commerce.png",
    link: "https://github.com/ahmedolwy3/e-commerce"
  },
  {
    title: "bootstrab responsive website",
    description: "A responsive website for all screens.",
    image: "/public/bootstrab.png",
    link: "https://github.com/ahmedolwy3/bootstab-project"
  }
];

function Portfolio() {
  return (
    <Container className="my-5" id="portfolio">
      <h2 className="text-center mb-4">Portfolio</h2>
      <Row xs={1} md={2} lg={3} className="g-4">
        {projects.map((project, index) => (
          <Col key={index}>
            <Card className="h-100 shadow-sm">
              <Card.Img variant="top" src={project.image} alt={project.title} />
              <Card.Body>
                <Card.Title>{project.title}</Card.Title>
                <Card.Text>{project.description}</Card.Text>
                <Card.Link href={project.link}>View Project</Card.Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Portfolio;