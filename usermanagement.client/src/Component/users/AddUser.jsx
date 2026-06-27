import { useActionState, useState } from "react"

const AddUser = () => {
    const [error, setError] = useState(null);
    const [userData, setUserData] = useState(null);
    const url = 'https://dummyjson.com/users/';
    const url1 = 'https://localhost:7282/api/User/register';
    const handleSubmit = async (previousData, formData) => {
        const fullName = formData.get('fullName');
        const fName = formData.get('fName');
        const lName = formData.get('lName');
        const mName = formData.get('mName');
        const email = formData.get('email');
        const age = formData.get('age');
        const password = formData.get('password');
        const token = localStorage.getItem('token');
        if (!fullName || !email || !password || isNaN(age) || age < 18 || age > 100) {
            setUserData({
                fullName,
                fName,
                mName,
                lName,
                email,
                age,
                password
            });
            return { error: "Full Name, Email, Password, and valid Age (18–100) are required." };
        }
        try {
            const response = await fetch(`${url1}`, {
                method: "POST", // or "PUT" depending on your controller
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${token}`
                },

                body: JSON.stringify({                    
                    fullName,
                    fName,
                    mName,
                    lName,
                    email,
                    age,
                    passwordHash: password,
                })
            });
            const result = await response.json();
            if (!response.ok) {
                console.error("Error Response:", result);
                throw new Error(result.message || 'Failed to Add user');
            }

            setUserData({
                ...userData,
                fullName,
                fName,
                mName,
                lName,
                email,
                age,
                password,
            });

            return { message: "User Added successfully" };
        } catch (err) {
            console.error("Catch Error:", err);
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
    return (
        <>
            
            <div className="jistify-content-center">
                <h1>Add User</h1>
                {
                    data?.message && <h1 style={{ color: "green" }}>{data?.message}</h1>
                }
                {
                    data?.error && <h1 style={{ color: "red" }}>{data?.error}</h1>
                }
                <form action={action} >
                    <label htmlFor="fName">User Name</label>
                    <input type="text" defaultValue={userData?.fullName} className="form-control" name="fullName" placeholder="Enter First Name" />
                    <br />
                    <label htmlFor="fName">First Name</label>
                    <input type="text" defaultValue={userData?.fName} className="form-control" name="fName" placeholder="Enter First Name" />
                    <br />
                    <label >Middle Name</label>
                    <input type="text" defaultValue={userData?.mName} className="form-control" name="mName" placeholder="Enter Middle Name" />
                    <br />
                    <label >Last Name</label>
                    <input type="text" defaultValue={userData?.lName} className="form-control" name="lName" placeholder="Enter Last Name" />
                    <br />
                    <label >email</label>
                    <input type="email" defaultValue={userData?.email} className="form-control" name="email" placeholder="Enter Email" />
                    <br />
                    <label >Age</label>
                    <input type="number" defaultValue={userData?.age} className="form-control" min="18" max="100" name="age" placeholder="Enter Email" />
                    <br />
                    <label >Password</label>
                    <input type="password"  className="form-control" name="password" placeholder="Enter Email" />
                    <br />
                    <button disabled={pending}>{pending ? 'Submiting....' : 'Submit'}</button>
                </form>
            </div>
        </>
    )
}

export default AddUser