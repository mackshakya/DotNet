import React from 'react';
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';

const NotFound = () => {
    return (
        <Container className="text-center d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
            <img
                src="https://cdn-icons-png.flaticon.com/512/2748/2748558.png"
                alt="404 Not Found"
                style={{ maxWidth: '300px', marginBottom: '30px' }}
            />
            <h1 className="display-4 text-danger">404 - Page Not Found</h1>
            <p className="lead">Sorry, the page you’re looking for doesn’t exist.</p>
            <Link to="/">
                <Button variant="primary">Go Home</Button>
            </Link>
        </Container>
    );
};

export default NotFound;
