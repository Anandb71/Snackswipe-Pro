import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Flame, Leaf, DollarSign, Sparkles } from 'lucide-react';
import { useTasteProfile } from '../store/useTasteProfile';

const questions = [
    {
        id: 'welcome',
        type: 'intro',
        title: "Let's Discover Your Perfect Dish",
        subtitle: "Answer a few quick questions to personalize your food discovery experience.",
        icon: Sparkles,
    },
    {
        id: 'spice',
        type: 'slider',
        title: "How much heat can you handle?",
        subtitle: "From mild and mellow to volcanic intensity.",
        icon: Flame,
        iconColor: '#f97316',
        key: 'spiceTolerance',
        labels: ['Mild', 'Medium', 'Hot', 'Volcanic'],
    },
    {
        id: 'veg',
        type: 'choice',
        title: "What's your diet preference?",
        subtitle: "We'll tailor recommendations to your lifestyle.",
        icon: Leaf,
        iconColor: '#22c55e',
        key: 'vegAffinity',
        options: [
            { label: 'All Food', value: 30, emoji: '🍖' },
            { label: 'Flexitarian', value: 50, emoji: '🥗' },
            { label: 'Vegetarian', value: 80, emoji: '🥬' },
            { label: 'Vegan', value: 100, emoji: '🌱' },
        ],
    },
    {
        id: 'budget',
        type: 'choice',
        title: "What's your typical food budget?",
        subtitle: "Find dishes that fit your wallet.",
        icon: DollarSign,
        iconColor: '#f59e0b',
        key: 'budgetTier',
        options: [
            { label: 'Budget Friendly', value: 1, emoji: '💵' },
            { label: 'Moderate', value: 2, emoji: '💰' },
            { label: 'Premium', value: 3, emoji: '💎' },
        ],
    },
];

function IntroStep({ question, onNext }) {
    const Icon = question.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4"
        >
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="w-24 h-24 rounded-full glass border border-white/10 flex items-center justify-center mb-8"
                style={{ boxShadow: '0 0 40px rgba(139, 92, 246, 0.3)' }}
            >
                <Icon className="w-12 h-12 text-violet-400" />
            </motion.div>

            <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4"
            >
                {question.title}
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-lg text-white/60 max-w-md mb-12"
            >
                {question.subtitle}
            </motion.p>

            <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="px-8 py-4 rounded-full btn-glow text-white font-semibold text-lg flex items-center gap-2 interactive"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
            >
                Get Started
                <ChevronRight className="w-5 h-5" />
            </motion.button>
        </motion.div>
    );
}

function SliderStep({ question, value, onChange, onNext }) {
    const Icon = question.icon;

    return (
        <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4"
        >
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring' }}
                className="w-20 h-20 rounded-full glass border border-white/10 flex items-center justify-center mb-8"
                style={{
                    boxShadow: `0 0 40px ${question.iconColor}40`,
                    borderColor: `${question.iconColor}30`,
                }}
            >
                <Icon className="w-10 h-10" style={{ color: question.iconColor }} />
            </motion.div>

            <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                {question.title}
            </h1>

            <p className="text-white/60 max-w-md mb-12">
                {question.subtitle}
            </p>

            {/* Slider */}
            <div className="w-full max-w-md mb-8">
                <div className="relative">
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={value}
                        onChange={(e) => onChange(parseInt(e.target.value))}
                        className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer"
                        style={{
                            background: `linear-gradient(to right, ${question.iconColor} 0%, ${question.iconColor} ${value}%, rgba(255,255,255,0.1) ${value}%, rgba(255,255,255,0.1) 100%)`,
                        }}
                    />
                    <div
                        className="absolute top-4 h-6 w-6 rounded-full border-2"
                        style={{
                            left: `calc(${value}% - 12px)`,
                            backgroundColor: question.iconColor,
                            borderColor: '#fff',
                            boxShadow: `0 0 20px ${question.iconColor}`,
                        }}
                    />
                </div>

                <div className="flex justify-between mt-4">
                    {question.labels.map((label, i) => (
                        <span
                            key={i}
                            className="text-sm text-white/50"
                            style={{
                                color: value >= (i * 33) ? question.iconColor : 'rgba(255,255,255,0.5)'
                            }}
                        >
                            {label}
                        </span>
                    ))}
                </div>
            </div>

            <div className="text-5xl font-bold mb-8" style={{ color: question.iconColor }}>
                {value}%
            </div>

            <motion.button
                className="px-8 py-4 rounded-full btn-glow text-white font-semibold text-lg flex items-center gap-2 interactive"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
            >
                Continue
                <ChevronRight className="w-5 h-5" />
            </motion.button>
        </motion.div>
    );
}

function ChoiceStep({ question, value, onChange, onNext, isLast }) {
    const Icon = question.icon;

    return (
        <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4"
        >
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring' }}
                className="w-20 h-20 rounded-full glass border border-white/10 flex items-center justify-center mb-8"
                style={{
                    boxShadow: `0 0 40px ${question.iconColor}40`,
                    borderColor: `${question.iconColor}30`,
                }}
            >
                <Icon className="w-10 h-10" style={{ color: question.iconColor }} />
            </motion.div>

            <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                {question.title}
            </h1>

            <p className="text-white/60 max-w-md mb-12">
                {question.subtitle}
            </p>

            {/* Options */}
            <div className="grid grid-cols-2 gap-4 max-w-md w-full mb-8">
                {question.options.map((option) => (
                    <motion.button
                        key={option.value}
                        className={`p-6 rounded-2xl glass border transition-all interactive ${value === option.value
                                ? 'border-violet-500/50 bg-violet-500/10'
                                : 'border-white/10 hover:border-white/20'
                            }`}
                        style={{
                            boxShadow: value === option.value ? `0 0 30px ${question.iconColor}30` : 'none',
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onChange(option.value)}
                    >
                        <div className="text-4xl mb-2">{option.emoji}</div>
                        <div className="text-white font-medium">{option.label}</div>
                    </motion.button>
                ))}
            </div>

            <motion.button
                className="px-8 py-4 rounded-full btn-glow text-white font-semibold text-lg flex items-center gap-2 interactive"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
                animate={{
                    boxShadow: isLast
                        ? ['0 0 20px rgba(139,92,246,0.5)', '0 0 40px rgba(139,92,246,0.8)', '0 0 20px rgba(139,92,246,0.5)']
                        : '0 0 20px rgba(139,92,246,0.5)',
                }}
                transition={{ duration: 1.5, repeat: isLast ? Infinity : 0 }}
            >
                {isLast ? "Start Swiping" : "Continue"}
                <ChevronRight className="w-5 h-5" />
            </motion.button>
        </motion.div>
    );
}

export default function Onboarding() {
    const navigate = useNavigate();
    const { setInitialPreferences } = useTasteProfile();

    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState({
        spiceTolerance: 50,
        vegAffinity: 30,
        budgetTier: 2,
    });

    const currentQuestion = questions[step];

    const handleNext = () => {
        if (step < questions.length - 1) {
            setStep(prev => prev + 1);
        } else {
            setInitialPreferences(answers);
            navigate('/discover');
        }
    };

    const handleChange = (key, value) => {
        setAnswers(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="min-h-screen flex flex-col">
            {/* Progress Bar */}
            <div className="fixed top-0 left-0 right-0 z-50">
                <div className="h-1 bg-white/10">
                    <motion.div
                        className="h-full bg-gradient-to-r from-violet-500 to-pink-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
                        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                    />
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 flex items-center justify-center">
                <AnimatePresence mode="wait">
                    {currentQuestion.type === 'intro' && (
                        <IntroStep
                            key={currentQuestion.id}
                            question={currentQuestion}
                            onNext={handleNext}
                        />
                    )}

                    {currentQuestion.type === 'slider' && (
                        <SliderStep
                            key={currentQuestion.id}
                            question={currentQuestion}
                            value={answers[currentQuestion.key]}
                            onChange={(v) => handleChange(currentQuestion.key, v)}
                            onNext={handleNext}
                        />
                    )}

                    {currentQuestion.type === 'choice' && (
                        <ChoiceStep
                            key={currentQuestion.id}
                            question={currentQuestion}
                            value={answers[currentQuestion.key]}
                            onChange={(v) => handleChange(currentQuestion.key, v)}
                            onNext={handleNext}
                            isLast={step === questions.length - 1}
                        />
                    )}
                </AnimatePresence>
            </div>

            {/* Step Indicators */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
                {questions.map((_, i) => (
                    <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full"
                        animate={{
                            backgroundColor: i <= step ? '#8b5cf6' : 'rgba(255,255,255,0.2)',
                            scale: i === step ? 1.5 : 1,
                        }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    />
                ))}
            </div>
        </div>
    );
}
