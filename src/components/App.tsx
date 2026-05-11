import React from 'react';
import LoginForm from './LoginForm';
import './styles/App.css';

/**
 * App Component
 *
 * The root component of the React application.
 * Serves as the main entry point and renders the LoginForm component.
 *
 * @returns {JSX.Element} The main app JSX element
 */
const App: React.FC = () => {
    return (
        <div>
            {/* Render the login form as the main content */}
            <LoginForm />
        </div>
    );
};

export default App;