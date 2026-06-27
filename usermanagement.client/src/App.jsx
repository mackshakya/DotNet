import { useEffect, useState } from 'react';
//import './App.css';
import Home from './Component/users/users';
import { Routes, Route, useLocation } from 'react-router-dom';
import UserDetails from './Component/users/userDetails';
import NavBar from './Component/Navbar';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import EditUser from './Component/users/EditUser';
import NotFound from './Component/404';
import AddUser from './Component/users/AddUser';
import Login from './Component/Login';
import MaterialUI from './Component/MaterialUI';
import Movies from './Component/movies/Movies';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
const queryClient = new QueryClient();

function App() {
    const location = useLocation();
    // Check if the current path is login (adjust if your login path is different)
    const hideNavBar = location.pathname === '/';

    return (
        <QueryClientProvider client={queryClient}>
        <Container fluid className="p-3">
            {/* Navbar always visible */}
            {!hideNavBar && (
                <Row>
                    <Col>
                        <NavBar />
                    </Col>
                </Row>
            )}

            {/* Routed content */}
            <Row>
                <Col xs={12}>
                    <Routes>
                        <Route path="/" element={<Login />} />
                        <Route path="/home" element={<Home />} />
                        <Route path="/user-details/:id" element={<UserDetails />} />
                        <Route path="/user-edit/:id?" element={<EditUser />} />
                        <Route path="/user-add" element={<AddUser />} />
                        <Route path="/material" element={<MaterialUI />} />
                        <Route path="/movies" element={<Movies />} />
                        <Route path="/*" element={<NotFound />} />

                    </Routes>
                </Col>
            </Row>
        </Container>
        </QueryClientProvider>
    )
    
}

export default App;