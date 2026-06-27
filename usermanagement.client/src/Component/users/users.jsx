import React from 'react';
import Row from 'react-bootstrap/Row';
import Table from 'react-bootstrap/Table';
import useUsers from '../../hooks/useUsers';
import { Link } from 'react-router-dom';
const Home = () => {
    const { users, loader, error } = useUsers();
    if (loader) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
    return (
           
            <Row>
            <h1>Users</h1>
            <div className="row">
                <div className="col-4">

                </div>
                <div className="col-4">

                </div>
            
                <div className="col-4">
                    <Link to={`/user-add`} className="btn btn-primary">
                    Add user
                </Link>
                </div>
           
            </div>
            
                <Table striped hover responsive size="md">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>User Name</th>
                        <th>First Name</th>                       
                        <th>Middle Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th>Action</th>
                    </tr>
                </thead>
                    <tbody>
                    {users.map((user) => (
                        <tr key={user.userId}>
                            <td>{user.userId}</td>
                            <td>{user.fullName}</td>
                            <td>{user.fName}</td>
                            <td>{user.mName}</td>
                            <td>{user.lName}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>
                            
                            <td>
                                <Link to={`/user-details/${user.userId}`} className="btn btn-primary">
                                    View Details
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>                
            </Row>
        
    )
}

export default React.memo(Home)