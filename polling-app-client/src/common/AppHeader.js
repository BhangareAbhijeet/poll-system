import React, { Component } from 'react';
import { Link, withRouter } from 'react-router-dom';
import Icon from './ui/Icon';

class AppHeader extends Component {
    constructor(props) {
        super(props);
        this.state = { isProfileMenuOpen: false };
        this.handleMenuClick = this.handleMenuClick.bind(this);
    }

    handleMenuClick(key) {
        this.setState({ isProfileMenuOpen: false });
        if (key === 'logout') {
            this.props.onLogout();
        }
    }

    render() {
        const { currentUser, location } = this.props;
        const linkClass = path => `inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
            location.pathname === path
                ? 'bg-brand-50 text-brand-700'
                : 'text-slate-600 hover:bg-slate-50 hover:text-brand-700'
        }`;

        return (
            <header className="app-header fixed inset-x-0 top-0 z-40 h-[76px] border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur">
                <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4">
                    <Link to="/" className="brand-link inline-flex items-center gap-3 text-ink no-underline">
                        <span className="brand-mark inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-xl text-white shadow-md">
                            <Icon type="pie-chart" />
                        </span>
                        <span className="brand-copy flex flex-col leading-tight">
                            <span className="brand-name text-base font-extrabold tracking-tight sm:text-lg">OpinionHub</span>
                            <span className="brand-tagline mt-0.5 text-[9px] font-bold uppercase tracking-widest text-slate-400">A little more perspective</span>
                        </span>
                    </Link>

                    <nav className="flex items-center gap-1 sm:gap-2" aria-label="Main navigation">
                        {currentUser ? (
                            <React.Fragment>
                                <Link to="/" className={linkClass('/')} aria-label="Home">
                                    <Icon type="home" className="text-lg" />
                                    <span className="hidden sm:inline">Home</span>
                                </Link>
                                <Link to="/poll/new" className={linkClass('/poll/new')}>
                                    <Icon type="plus" className="text-lg" />
                                    <span className="hidden sm:inline">Create poll</span>
                                </Link>
                                <div className="relative">
                                    <button
                                        type="button"
                                        className={linkClass('/profile')}
                                        aria-expanded={this.state.isProfileMenuOpen}
                                        aria-haspopup="menu"
                                        onClick={() => this.setState(state => ({
                                            isProfileMenuOpen: !state.isProfileMenuOpen
                                        }))}
                                    >
                                        <Icon type="user" className="text-lg" />
                                        <span className="hidden max-w-28 truncate sm:inline">{currentUser.name}</span>
                                        <Icon type="down" className="text-xs" />
                                    </button>
                                    {this.state.isProfileMenuOpen ? (
                                        <div className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-card" role="menu">
                                            <div className="px-3 py-2">
                                                <div className="truncate text-sm font-semibold text-ink">{currentUser.name}</div>
                                                <div className="truncate text-xs text-slate-500">@{currentUser.username}</div>
                                            </div>
                                            <Link
                                                to={`/users/${currentUser.username}`}
                                                className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-brand-700"
                                                role="menuitem"
                                                onClick={() => this.handleMenuClick('profile')}
                                            >
                                                Profile
                                            </Link>
                                            <button
                                                type="button"
                                                className="block w-full rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50 hover:text-brand-700"
                                                role="menuitem"
                                                onClick={() => this.handleMenuClick('logout')}
                                            >
                                                Log out
                                            </button>
                                        </div>
                                    ) : null}
                                </div>
                            </React.Fragment>
                        ) : (
                            <React.Fragment>
                                <Link to="/login" className={linkClass('/login')}>Log in</Link>
                                <Link
                                    to="/signup"
                                    className="inline-flex min-h-10 items-center rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
                                >
                                    Join free
                                </Link>
                            </React.Fragment>
                        )}
                    </nav>
                </div>
            </header>
        );
    }
}

export default withRouter(AppHeader);
