import React from 'react';

interface ErrorMessageProps {
    message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
    if (!message) return null;

    return (
        <div className="w-full max-w-2xl mx-auto p-4 my-4 bg-red-100 dark:bg-red-900/50 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-300 rounded-lg" role="alert">
            <p className="font-bold">An error occurred:</p>
            <p>{message}</p>
        </div>
    );
};

export default ErrorMessage;
