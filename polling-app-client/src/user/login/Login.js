import React, { Component } from 'react';
import { login } from '../../util/APIUtils';
import './Login.css';
import { Link } from 'react-router-dom';
import { ACCESS_TOKEN, APP_NAME } from '../../constants';
import Button from '../../common/ui/Button';
import Icon from '../../common/ui/Icon';
import Input from '../../common/ui/Input';
import { notification } from '../../common/NotificationCenter';

class Login extends Component {
    render() {
        return (
            <div className="login-container">
                <h1 className="page-title">Welcome back</h1>
                <p className="page-description">Log in to share your take and pick up where you left off.</p>
                <div className="login-content">
                    <LoginForm onLogin={this.props.onLogin} />
                </div>
            </div>
        );
    }
}

class LoginForm extends Component {
    constructor(props) {
        super(props);
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    handleSubmit(event) {
        event.preventDefault();
        const fields = event.currentTarget.elements;
        const loginRequest = {
            usernameOrEmail: fields.usernameOrEmail.value,
            password: fields.password.value
        };
        login(loginRequest)
        .then(response => {
            localStorage.setItem(ACCESS_TOKEN, response.accessToken);
            this.props.onLogin();
        }).catch(error => {
            if(error.status === 401) {
                notification.error({
                    message: APP_NAME,
                    description: 'Your Username or Password is incorrect. Please try again!'
                });
            } else {
                notification.error({
                    message: APP_NAME,
                    description: error.message || 'Sorry! Something went wrong. Please try again!'
                });
            }
        });
    }

    render() {
        return (
            <form onSubmit={this.handleSubmit} className="login-form space-y-4">
                <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-slate-600">Username or email</span>
                    <span className="relative block">
                        <Icon type="user" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <Input
                            className="pl-10"
                            name="usernameOrEmail"
                            autoComplete="username"
                            placeholder="Username or email"
                            required
                        />
                    </span>
                </label>
                <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-slate-600">Password</span>
                    <Input
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="Password"
                        required
                    />
                </label>
                <div>
                    <Button type="submit" size="large" className="login-form-button">Log in</Button>
                    <p className="mt-4 text-center text-sm text-slate-500">
                        Or <Link className="font-semibold text-brand-700 hover:text-brand-800" to="/signup">register now!</Link>
                    </p>
                </div>
            </form>
        );
    }
}


export default Login;