import { useActionState } from "react"
import { useLocation } from 'react-router-dom';
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
const EditUser = () => {  
    //const { state } = useLocation();
    const { id } = useParams();
    const [userData, setUserData] = useState(null);
    const [error, setError] = useState(null);
    const url = 'https://dummyjson.com/users/';
    const url1 = 'https://localhost:7282/api/User/';
    const token = localStorage.getItem('token');
    //const user = state?.user;
    useEffect(() => {
        if (userData) return; // skip if state already has user data
        const fetchUser = async () => {
            try {
                const res = await fetch(`${url1}${id}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                }
                });
                const data = await res.json();
                if (!res.ok) {
                    //console.log(res);
                    throw new Error(data.message || `HTTP error! status: ${res.status}`);
                }
                
                setUserData(data);
            } catch(err) {
                if (err) {
                    //console.error('Error fetching users:', err);
                    setError(err.message);
                }
            } 
        };
        fetchUser();
    }, [id]);
    const handleSubmit = async (previousData, formData) => {
        let fullName = formData.get('fullName');
        let fName = formData.get('fname');
        let mName = formData.get('mName');
        let lName = formData.get('lName');
        let email = formData.get('email');
        let age = formData.get('age');
        //console.log(fName, mName,lName,email);
        await new Promise(res => setTimeout(res, 5000))
        //if (fullName  && email) {
        //    return { message: "User updated", fullName, fName, mName, lName, email, age }

        //} else {
        //    return { error: "All fields are required", fullName, fName, mName, lName, email, age }
        //}
        if (!fullName || !email) {
            return { error: "Full Name and Email are required.", fullName, fName, mName, lName, email, age };
        }

        try {
            const response = await fetch(`${url1}${id}`, {
                method: "POST", // or "PUT" depending on your controller
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    userId: parseInt(id),
                    fullName,
                    fName,
                    mName,
                    lName,
                    email,
                    age
                })
            });
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || 'Failed to update user');
            }

            setUserData({
                ...userData,
                fullName,
                fName,
                mName,
                lName,
                email,
                age
            });

            return { message: "User updated successfully" };
        } catch (err) {
            return { error: err.message };
        }
    }
    const [data, action, pending] = useActionState(handleSubmit, undefined);
   
    if (error) {
        return (
            <div className="text-center mt-5">
                <h1 className="text-danger">Error Loading User</h1>
                <p>{error}</p>
            </div>
        );
    }
    if (!userData) {
        return <p className="text-center mt-5">Loading...</p>;
    }
    return (
        <>
            <div className="jistify-content-center">
                <h1>Edit User</h1>
                {
                    data?.message && <h1 style={{color:"green"} }>{data?.message }</h1>
                }
                {
                    data?.error && <h1 style={{ color: "red" }}>{data?.error}</h1>
                }
                <form action={action} >
                    <label htmlFor="fName">User Name</label>
                    <input type="text" defaultValue={userData.fullName} className="form-control" name="fullName" placeholder="Enter First Name" />
                    <br /> 
                    <label htmlFor="fName">First Name</label>
                    <input type="text" defaultValue={userData.fName} className="form-control" name="fname" placeholder="Enter First Name" />
                    <br />                    
                    <label >Middle Name</label>
                    <input type="text" defaultValue={userData.mName} className="form-control" name="mName" placeholder="Enter Middle Name" />
                    <br />                   
                    <label >Last Name</label>
                    <input type="text" defaultValue={userData.lName} className="form-control" name="lName" placeholder="Enter Last Name" />
                    <br />                    
                    <label >email</label>
                    <input type="email" defaultValue={userData.email} className="form-control" name="email" placeholder="Enter Email" />
                    <br />  
                    <label >Aget</label>
                    <input type="number" defaultValue={userData.age} className="form-control" name="age" placeholder="Enter Email" />
                    <br /> 
                    <button disabled={pending}>{pending ? 'Submiting....' : 'Submit'}</button>
                </form>
            </div>
            
        </>
    )

}
export default EditUser