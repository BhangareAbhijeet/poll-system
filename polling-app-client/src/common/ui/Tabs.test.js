import React from 'react';
import ReactDOM from 'react-dom';
import TestUtils from 'react-dom/test-utils';
import Tabs from './Tabs';

it('switches the visible profile content when a tab is selected', () => {
    const container = document.createElement('div');
    const tabs = [
        { key: 'polls', label: 'Polls', content: <div>Created polls</div> },
        { key: 'votes', label: 'Votes', content: <div>Voted polls</div> }
    ];

    ReactDOM.render(<Tabs defaultActiveKey="polls" tabs={tabs} />, container);

    try {
        expect(container.querySelector('[role="tabpanel"]').textContent).toBe('Created polls');
        TestUtils.Simulate.click(container.querySelectorAll('[role="tab"]')[1]);
        expect(container.querySelector('[role="tabpanel"]').textContent).toBe('Voted polls');
    } finally {
        ReactDOM.unmountComponentAtNode(container);
    }
});
