import React from 'react';
import { GeneratedName } from '../types';

interface NameListProps {
    names: GeneratedName[];
}

const NameList: React.FC<NameListProps> = ({ names }) => {
    if (names.length === 0) {
        return null;
    }

    return (
        <div className="w-full mt-12">
            <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-gray-200 mb-8">Your Name Suggestions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {names.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl p-6 transform transition-all duration-300 hover:scale-105 hover:border-indigo-500 shadow-sm hover:shadow-lg dark:hover:shadow-2xl dark:hover:shadow-indigo-500/10"
                        style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.05}s forwards`, opacity: 0 }}
                    >
                        <h3 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{item.name}</h3>
                        <p className="mt-2 text-gray-600 dark:text-gray-400 italic">"{item.tagline}"</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NameList;