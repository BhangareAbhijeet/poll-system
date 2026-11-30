import React from 'react';
import ReactDOM from 'react-dom';
import TestUtils from 'react-dom/test-utils';
import { MemoryRouter } from 'react-router-dom';
import Signup from './Signup';

it('shows signup validation feedback and keeps submission disabled for invalid input', () => {
    const container = document.createElement('div');
    ReactDOM.render(
        <MemoryRouter>
            <Signup />
        </MemoryRouter>,
        container
    );

    try {
        const submitButton = container.querySelector('button[type="submit"]');
        const nameInput = container.querySelector('input[name="name"]');

        expect(submitButton.disabled).toBe(true);
        nameInput.value = 'A';
        TestUtils.Simulate.change(nameInput);

        expect(nameInput.getAttribute('aria-invalid')).toBe('true');
        expect(container.textContent).toContain('Name is too short');
        expect(submitButton.disabled).toBe(true);
    } finally {
        ReactDOM.unmountComponentAtNode(container);
    }
});
