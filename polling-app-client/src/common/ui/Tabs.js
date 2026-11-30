import React, { Component } from 'react';

export default class Tabs extends Component {
    constructor(props) {
        super(props);
        this.state = {
            activeKey: props.defaultActiveKey
        };
    }

    render() {
        const { tabs } = this.props;
        const activeTab = tabs.find(tab => tab.key === this.state.activeKey) || tabs[0];
        if (!activeTab) {
            return null;
        }

        return (
            <div className="profile-tabs">
                <div className="flex border-b border-slate-200" role="tablist">
                    {tabs.map(tab => (
                        <button
                            key={tab.key}
                            type="button"
                            role="tab"
                            aria-selected={tab.key === activeTab.key}
                            onClick={() => this.setState({ activeKey: tab.key })}
                            className={`border-b-2 px-4 py-3 text-sm font-semibold transition-colors focus:outline-none ${
                                tab.key === activeTab.key
                                    ? 'border-brand-600 text-brand-700'
                                    : 'border-transparent text-slate-500 hover:text-brand-700'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
                <div role="tabpanel" className="pt-4">
                    {activeTab.content}
                </div>
            </div>
        );
    }
}
