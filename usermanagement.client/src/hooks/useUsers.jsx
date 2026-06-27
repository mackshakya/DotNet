import { useEffect, useState } from 'react';

const useUsers = () => {
    const [users, setUsers] = useState([]);
    const [loader, setLoader] = useState(true);
    const [error, setError] = useState(null);
    const url = 'https://dummyjson.com/users';
    const url1 = 'https://localhost:7282/api/User';
    const token = localStorage.getItem('token');
    useEffect(() => {        
        getusers();
    }, [])

    const getusers = async () => {
           const controller = new AbortController(); // for cleanup   
        try {
            const response = await fetch(url1, {
                signal: controller.signal,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setUsers(data.users);
        } catch (err) {
            if (err) {
                //console.error('Error fetching users:', err);
                setError(err.message);
            }
        } finally {
            setLoader(false);
        }
        
    }

    return { users, loader, error }
}

export default useUsers