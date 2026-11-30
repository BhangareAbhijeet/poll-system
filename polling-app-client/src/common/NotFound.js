import React, { Component } from 'react';
import './NotFound.css';
import { Link } from 'react-router-dom';
import Button from './ui/Button';

class NotFound extends Component {
    render() {
        return (
            <div className="page-not-found">
                <h1 className="title">
                    404
                </h1>
                <div className="desc">
                    The Page you're looking for was not found.
                </div>
                <Button as={Link} to="/" className="go-back-btn" variant="primary" size="large">Go Back</Button>
            </div>
        );
    }
}

export default NotFound;