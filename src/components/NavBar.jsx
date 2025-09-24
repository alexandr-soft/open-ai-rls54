import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link, useLocation } from "react-router-dom";

function NavBar() {
  const location = useLocation();

  return (
    <Navbar
      collapseOnSelect
      expand="lg"
      className="modern-navbar"
      style={{
        background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%)',
        boxShadow: 'var(--shadow-md)',
        borderBottom: '1px solid var(--gray-200)'
      }}
    >
      <Container>
        <Navbar.Brand>
          <Link
            to="/"
            className="text-decoration-none text-white d-flex align-items-center"
            style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <span style={{ marginRight: '0.5rem' }}>🤖</span>
            AI Studio
          </Link>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          style={{ border: 'none', color: 'white' }}
        />

        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
            <NavDropdown
              title={
                <span style={{
                  color: 'white',
                  fontWeight: '500',
                  fontSize: '1rem'
                }}>
                  🛠️ AI Tools
                </span>
              }
              id="collasible-nav-dropdown"
              className="modern-dropdown"
            >
              <NavDropdown.Item>
                <Link to="/" className="text-decoration-none d-flex align-items-center">
                  <span style={{ marginRight: '0.5rem' }}>🎨</span>
                  Image Generator
                </Link>
              </NavDropdown.Item>
              <NavDropdown.Item>
                <Link to="/jsbot" className="text-decoration-none d-flex align-items-center">
                  <span style={{ marginRight: '0.5rem' }}>⚡</span>
                  JavaScript Bot
                </Link>
              </NavDropdown.Item>
              <NavDropdown.Item>
                <Link to="/sql" className="text-decoration-none d-flex align-items-center">
                  <span style={{ marginRight: '0.5rem' }}>🗄️</span>
                  SQL Translator
                </Link>
              </NavDropdown.Item>
              <NavDropdown.Item>
                <Link to="/complexity" className="text-decoration-none d-flex align-items-center">
                  <span style={{ marginRight: '0.5rem' }}>📊</span>
                  Measure Complexity
                </Link>
              </NavDropdown.Item>
              <NavDropdown.Item>
                <Link to="/aichat" className="text-decoration-none d-flex align-items-center">
                  <span style={{ marginRight: '0.5rem' }}>🎓</span>
                  AI Tutor
                </Link>
              </NavDropdown.Item>
              <NavDropdown.Item>
                <Link to="/bugfixer" className="text-decoration-none d-flex align-items-center">
                  <span style={{ marginRight: '0.5rem' }}>🐛</span>
                  Bug Fixer
                </Link>
              </NavDropdown.Item>
              <NavDropdown.Item>
                <Link to="/ques" className="text-decoration-none d-flex align-items-center">
                  <span style={{ marginRight: '0.5rem' }}>❓</span>
                  Q&A Assistant
                </Link>
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item>
                <Link to="/ask" className="text-decoration-none d-flex align-items-center">
                  <span style={{ marginRight: '0.5rem' }}>💬</span>
                  Ask Anything
                </Link>
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
