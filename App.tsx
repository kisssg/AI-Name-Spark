import React, { useState, useCallback, useEffect } from 'react';
import { GeneratedName } from './types';
import { generateBusinessNames } from './services/geminiService';
import Header from './components/Header';
import InputForm from './components/InputForm';
import NameList from './components/NameList';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import ThemeToggle from './components/ThemeToggle';

const App: React.FC = () => {
    const [theme, setTheme] = useState<'dark' | 'light'>('dark');
    const [description, setDescription] = useState<string>('');
    const [generatedNames, setGeneratedNames] = useState<GeneratedName[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'));
    };

    const handleGenerateNames = useCallback(async () => {
        if (!description.trim()) return;

        setIsLoading(true);
        setError(null);
        setGeneratedNames([]);

        try {
            const names = await generateBusinessNames(description);
            setGeneratedNames(names);
        } catch (err: any) {
            setError(err.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [description]);

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-white font-sans transition-colors duration-300">
            <div className="relative container mx-auto px-4 py-8 md:py-16">
                 {/* Background Glow */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-10 dark:opacity-20 animate-pulse"></div>
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-10 dark:opacity-20 animate-pulse animation-delay-4000"></div>
                
                <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

                <main className="relative z-10 flex flex-col items-center space-y-10">
                    <Header />
                    <InputForm
                        description={description}
                        setDescription={setDescription}
                        onSubmit={handleGenerateNames}
                        isLoading={isLoading}
                    />
                    
                    {isLoading && <Loader />}
                    
                    <ErrorMessage message={error || ''} />

                    <NameList names={generatedNames} />
                </main>
            </div>
             <style>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
             `}</style>
        </div>
    );
};

export default App;