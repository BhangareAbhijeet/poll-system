import React, { Component } from 'react';
import './ServerError.css';
import { Link } from 'react-router-dom';
import Button from './ui/Button';

class ServerError extends Component {
    render() {
        return (
            <div className="server-error-page">
                <h1 className="server-error-title">
                    500
                </h1>
                <div className="server-error-desc">
                    Oops! Something went wrong at our Server. Why don't you go back?
                </div>
                <Button as={Link} to="/" className="server-error-go-back-btn" variant="primary" size="large">Go Back</Button>
            </div>
        );
    }
}

export default ServerError;