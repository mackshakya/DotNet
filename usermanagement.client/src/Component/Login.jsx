import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../Context/UserContext'; // adjust path as needed
const Login = () => {
    const [email, setEmail] = useState('');
    const [PasswordHash, setPassword] = useState('');
    const { setUser } = useUser();
    const navigate = useNavigate();
    const url1 = 'https://localhost:7282/api/User/login';
    const handleLogin = async (e) => {
        e.preventDefault();
       // console.log('Email:', email);
        // console.log('Password:', password);
        try {
            const response = await fetch(url1,{
                method: 'post',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, PasswordHash })
            });
            //console.log(response)
            if (response.ok) {
                const result = await response.json();
                if (!response.ok) {
                    throw new Error(result.message || 'Failed to Login user');
                }
                localStorage.setItem('user', JSON.stringify(result.user));
                localStorage.setItem('token', result.token); // store JWT token too
                setUser(result.user); // update context
                navigate('/home');
            } else {
                alert(result.message || "Login failed");
            }
            return { message: "User Login successfully", user: user };
        } catch (err) {
            return { error: err.message };
        }
        // You can add your API call or auth logic here
    };

    return (
        <div style={styles.container}>
            <div style={styles.box}>
                <h2 style={styles.title}>Login</h2>
                <form onSubmit={handleLogin} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label htmlFor="email" style={styles.label}>Email</label>
                        <input
                            type="email"
                            id="email"
                            style={styles.input}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>
                    <div style={styles.inputGroup}>
                        <label htmlFor="password" style={styles.label}>Password</label>
                        <input
                            type="password"
                            id="password"
                            style={styles.input}
                            value={PasswordHash}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>
                    <button type="submit" style={styles.button}>Login</button>
                </form>
                <p style={styles.footerText}>
                    Don't have an account? <a href="#" style={styles.link}>Sign up</a>
                </p>
            </div>
        </div>
    );
};

// Inline CSS styles
const styles = {
    container: {
        height: '100vh',
        background: 'linear-gradient(to right, #4facfe, #00f2fe)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    box: {
        background: '#fff',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
        width: '100%',
        maxWidth: '400px',
    },
    title: {
        textAlign: 'center',
        marginBottom: '30px',
        color: '#333',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
    },
    inputGroup: {
        marginBottom: '20px',
    },
    label: {
        marginBottom: '8px',
        color: '#555',
        display: 'block',
    },
    input: {
        padding: '10px 15px',
        fontSize: '16px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        width: '100%',
    },
    button: {
        padding: '12px',
        background: '#4facfe',
        color: '#fff',
        fontSize: '16px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'background 0.3s ease',
    },
    footerText: {
        textAlign: 'center',
        marginTop: '20px',
        color: '#555',
        fontSize: '14px',
    },
    link: {
        color: '#4facfe',
        textDecoration: 'none',
    },
};

export default Login;
