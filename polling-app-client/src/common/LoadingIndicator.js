import React from 'react';

export default function LoadingIndicator(props) {
    return (
        <div className="flex justify-center py-8" role="status" aria-label="Loading">
            <span className="h-8 w-8 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />
        </div>
    );
}