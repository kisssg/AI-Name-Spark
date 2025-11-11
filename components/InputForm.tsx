import React from 'react';

interface InputFormProps {
    description: string;
    setDescription: (value: string) => void;
    onSubmit: () => void;
    isLoading: boolean;
}

const BoltIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
    </svg>
);


const InputForm: React.FC<InputFormProps> = ({ description, setDescription, onSubmit, isLoading }) => {
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!isLoading) {
            onSubmit();
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
            <div className="relative">
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g., A subscription box for eco-friendly dog toys"
                    className="w-full h-32 p-4 pr-12 text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-800/50 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none placeholder:text-gray-500"
                    disabled={isLoading}
                />
            </div>
            <button
                type="submit"
                disabled={isLoading || !description.trim()}
                className="mt-4 w-full flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100"
            >
                {isLoading ? (
                    'Generating...'
                ) : (
                    <>
                        <BoltIcon className="h-6 w-6 mr-2" />
                        Generate Names
                    </>
                )}
            </button>
        </form>
    );
};

export default InputForm;