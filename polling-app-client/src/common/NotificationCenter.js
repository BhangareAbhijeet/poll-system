import React, { Component } from 'react';

let nextNotificationId = 0;
const listeners = [];

export const notification = {
    success: options => publish('success', options),
    info: options => publish('info', options),
    error: options => publish('error', options)
};

function publish(type, options) {
    const item = {
        id: ++nextNotificationId,
        type,
        message: options.message,
        description: options.description,
        duration: options.duration || 3000
    };
    listeners.slice().forEach(listener => listener(item));
}

class NotificationCenter extends Component {
    constructor(props) {
        super(props);
        this.state = { items: [] };
        this.timeouts = {};
        this.handleNotification = this.handleNotification.bind(this);
        this.removeNotification = this.removeNotification.bind(this);
    }

    componentDidMount() {
        listeners.push(this.handleNotification);
    }

    componentWillUnmount() {
        const listenerIndex = listeners.indexOf(this.handleNotification);
        if (listenerIndex !== -1) {
            listeners.splice(listenerIndex, 1);
        }
        Object.keys(this.timeouts).forEach(id => clearTimeout(this.timeouts[id]));
    }

    handleNotification(item) {
        this.setState(state => ({ items: state.items.concat(item) }));
        this.timeouts[item.id] = setTimeout(
            () => this.removeNotification(item.id),
            item.duration
        );
    }

    removeNotification(id) {
        clearTimeout(this.timeouts[id]);
        delete this.timeouts[id];
        this.setState(state => ({ items: state.items.filter(item => item.id !== id) }));
    }

    render() {
        return (
            <div className="fixed right-4 top-20 z-50 flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-3" aria-live="polite">
                {this.state.items.map(item => (
                    <div
                        key={item.id}
                        className={`relative rounded-xl border bg-white p-4 shadow-card ${
                            item.type === 'error' ? 'border-rose-200' : 'border-slate-200'
                        }`}
                        role={item.type === 'error' ? 'alert' : 'status'}
                    >
                        <div className="font-semibold text-ink">{item.message}</div>
                        <p className="mb-0 mt-1 text-sm leading-5 text-slate-600">{item.description}</p>
                        <button
                            type="button"
                            className="absolute right-7 top-6 text-slate-400 hover:text-slate-700"
                            aria-label="Dismiss notification"
                            onClick={() => this.removeNotification(item.id)}
                        >
                            ×
                        </button>
                    </div>
                ))}
            </div>
        );
    }
}

export default NotificationCenter;
