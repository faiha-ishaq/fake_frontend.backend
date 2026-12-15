import { useState } from 'react';
import Axios from 'axios';
import { Footer, Nav, Header } from './Base.jsx';

const Login = ({ getData }) => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [response, setResponse] = useState('');

    const sendData = () => {
        getData(formData);
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            email: formData.email.trim(),
            passwordHash: formData.password,
        };

        try {
            const result = await Axios.post('http://localhost:8080/api/v1/auth/login', payload);
            setResponse(result.data);
            sendData();
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    return null;
};

export default Login;