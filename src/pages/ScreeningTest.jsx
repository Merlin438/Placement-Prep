import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { screeningQuestions, analyzePerformance } from '../lib/mockData';

const ScreeningTest = ({ onComplete }) => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [results, setResults] = useState(null);

    const handleOptionSelect = (optionIndex) => {
        setAnswers({ ...answers, [currentQuestion]: optionIndex });
    };

    const handleNext = () => {
        if (currentQuestion < screeningQuestions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            submitTest();
        }
    };

    const submitTest = () => {
        const resultAnalysis = analyzePerformance(answers);
        setResults(resultAnalysis);
        setSubmitted(true);

        // Simulate processing time
        setTimeout(() => {
            onComplete(resultAnalysis);
        }, 2500);
    };

    if (submitted) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4 animate-fade-in">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-success/20 text-success rounded-full flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                >
                    <CheckCircle size={48} />
                </motion.div>
                <h2 className="text-3xl font-bold text-white">Test Completed!</h2>
                <p className="text-gray-400 text-lg">Analyzing your performance across modules...</p>

                <div className="flex gap-4 mt-6">
                    {Object.entries(results?.scores || {}).map(([cat, score]) => (
                        <div key={cat} className="flex flex-col items-center p-3 bg-white/5 rounded-lg border border-white/5">
                            <span className="text-xs text-gray-500 uppercase">{cat}</span>
                            <span className="text-xl font-bold text-primary">{score}</span>
                        </div>
                    ))}
                </div>

                <p className="text-primary animate-pulse mt-8">Generating personalized roadmap...</p>
            </div>
        );
    }

    const question = screeningQuestions[currentQuestion];

    return (
        <div className="max-w-2xl mx-auto space-y-8 py-10">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Screening Test</h1>
                <p className="text-gray-400">Assessment {currentQuestion + 1} of {screeningQuestions.length}</p>
                <div className="w-full bg-white/10 h-1 mt-4 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-primary shadow-[0_0_10px_rgba(139,92,246,0.5)]"
                        initial={{ width: `${((currentQuestion) / screeningQuestions.length) * 100}%` }}
                        animate={{ width: `${((currentQuestion + 1) / screeningQuestions.length) * 100}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
            </div>

            <div className="glass-card p-8 rounded-2xl relative">
                <div className="mb-6">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">{question.category}</span>
                    <h3 className="text-xl font-medium text-white">{question.question}</h3>
                </div>

                <div className="space-y-3">
                    {question.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleOptionSelect(index)}
                            className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between group ${answers[currentQuestion] === index
                                    ? "border-primary bg-primary/10 text-white shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                                    : "border-white/10 hover:bg-white/5 text-gray-300 hover:border-white/20"
                                }`}
                        >
                            <span className="flex items-center gap-3">
                                <span className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs ${answers[currentQuestion] === index ? "border-primary text-primary" : "border-gray-600 text-gray-600"
                                    }`}>
                                    {String.fromCharCode(65 + index)}
                                </span>
                                {option}
                            </span>
                        </button>
                    ))}
                </div>

                <div className="mt-8 flex justify-end">
                    <button
                        onClick={handleNext}
                        disabled={answers[currentQuestion] === undefined}
                        className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]"
                    >
                        {currentQuestion === screeningQuestions.length - 1 ? "Submit Test" : "Next Question"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ScreeningTest;
