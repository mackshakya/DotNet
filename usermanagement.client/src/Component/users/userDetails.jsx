import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Card from 'react-bootstrap/Card';
import Spinner from 'react-bootstrap/Spinner';
import Alert from 'react-bootstrap/Alert';
import { Button } from 'bootstrap';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
const UserDetails = () => {
    const { id } = useParams(); // get user ID from route
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const url = 'https://dummyjson.com/users/';
    const url1 = 'https://localhost:7282/api/User/';
    const token = localStorage.getItem('token');
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await fetch(`${url1}${id}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                }
                });
                if (!res.ok) throw new Error(`Error ${res.status}`);
                const data = await res.json();
                setUser(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [id]);

    if (loading) return <Spinner animation="border" />;
    if (error) return <Alert variant="danger">Error: {error}</Alert>;
   
    return (

        <Card style={{ width: '22rem', marginTop: '20px' }}>
            <Card.Img variant="top" src={user.image ??'https://dummyimage.com/600x400/000/fff'} />
            <Card.Body>
                <Card.Title>{user.fullName}</Card.Title>
                <Card.Text>
                    <strong>Username:</strong> {user.fullName}<br />
                    <strong>First Name:</strong> {user.fName}<br />
                    <strong>Middle Name:</strong> {user.mName}<br />
                    <strong>Last Name:</strong> {user.lName}<br />
                    <strong>Email:</strong> {user.email}<br />                    
                    <strong>Age:</strong> {user.age}<br />                     
                </Card.Text>
                {/*<button*/}
                {/*    className="btn btn-primary"*/}
                {/*    onClick={() => navigate(`/user-edit/${ user.id}`, { state: { user } })}*/}
                {/*>*/}
                {/*    Edit User*/}
                {/*</button>*/}

                <button
                    className="btn btn-primary"
                    onClick={() => navigate(`/user-edit/${id}`)}
                >
                    Edit User
                </button>
            </Card.Body>
        </Card>
    );
};

export default UserDetails;
