import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Axios from 'axios';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'USER'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            name: formData.name.trim(),
            email: formData.email.trim(),
            passwordHash: formData.password,
            role: formData.role || 'USER',
        };

        try {
            await Axios.post('http://localhost:8080/api/v1/auth/register', payload);
            navigate('/login');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <h1>Register page</h1>
            <form onSubmit={handleSubmit} className="form">
                <div className="form-field">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        className="form-control"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-field">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        className="form-control"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-field">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        className="form-control"
                        value={formData.password}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Register;
