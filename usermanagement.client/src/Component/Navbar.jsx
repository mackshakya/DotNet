import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useUser } from '../Context/UserContext'; // adjust path as needed

function NavBar() {
    const { user } = useUser(); // get user from context

    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand href="/home">User Management</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="/home">User List</Nav.Link>
                    </Nav>
                    <Nav className="me-auto">
                        <Nav.Link href="/material">Material</Nav.Link>
                    </Nav>
                    <Nav className="me-auto">
                        <Nav.Link href="/movies">Movies</Nav.Link>
                    </Nav>
                    <Nav className="ms-auto">
                        {user && (
                            <Navbar.Text className="me-3">
                                Signed in as: <strong>{user.fullName}</strong>
                            </Navbar.Text>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavBar;
