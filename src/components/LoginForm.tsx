import React, { useState } from 'react';
import './LoginForm.css';

/**
 * LoginForm Component
 *
 * A React functional component that renders a login form with validation.
 * Features controlled inputs, client-side validation, and error display.
 *
 * @returns {JSX.Element} The login form JSX element
 */
const LoginForm: React.FC = () => {
    // State for form inputs
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    // State for validation errors
    const [errors, setErrors] = useState<{ username?: string; password?: string }>({});

    /**
     * Validates the form inputs and updates the errors state.
     *
     * @returns {boolean} True if validation passes, false otherwise
     */
    const validate = () => {
        const newErrors: { username?: string; password?: string } = {};

        // Username validation: required and not empty
        if (!username.trim()) {
            newErrors.username = 'Username is required';
        }

        // Password validation: required and minimum length
        if (!password.trim()) {
            newErrors.password = 'Password is required';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    /**
     * Handles form submission.
     * Prevents default form behavior and validates before processing.
     *
     * @param {React.FormEvent} e - The form submit event
     */
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            // TODO: Implement actual login logic (API call, authentication, etc.)
            console.log('Login successful');
        }
    };

    return (
        <div className="login-form">
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                {/* Username input group */}
                <div className="form-group">
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    {errors.username && <span className="error">{errors.username}</span>}
                </div>

                {/* Password input group */}
                <div className="form-group">
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    {errors.password && <span className="error">{errors.password}</span>}
                </div>

                {/* Submit button */}
                <button type="submit">Login</button>
            </form>
        </div>
    );
};

export default LoginForm;