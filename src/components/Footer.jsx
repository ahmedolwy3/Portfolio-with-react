import React from 'react';
import { Container } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-4">
      <Container>
        <div className="social-icons mb-3">
          {/* Using Bootstrap Icons classes */}
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-white mx-2 fs-4">
            <i className="bi bi-facebook"></i>
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-white mx-2 fs-4">
            <i className="bi bi-twitter"></i>
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-white mx-2 fs-4">
            <i className="bi bi-linkedin"></i>
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-white mx-2 fs-4">
            <i className="bi bi-github"></i>
          </a>
        </div>
        <p className="mb-0">&copy; {new Date().getFullYear()} Ahmed Olwy. All Rights Reserved.</p>
      </Container>
    </footer>
  );
}

export default Footer;