import { useState } from 'react';
import { Question } from '@/data/questions';
import styles from './QuestionScreen.module.css';

interface QuestionScreenProps {
    question: Question;
    onAnswer: (answer: string) => void;
}

export default function QuestionScreen({ question, onAnswer }: QuestionScreenProps) {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);

    const handleSelect = (option: string) => {
        if (selectedOption) return; // Prevent double click
        setSelectedOption(option);

        // Slight delay for visual feedback before proceeding
        setTimeout(() => {
            onAnswer(option);
            setSelectedOption(null); // Reset for next (though component might unmount/remount)
        }, 400);
    };

    return (
        <div className={styles.container} key={question.id}> {/* Key ensures re-animation on question change */}
            <h2 className={styles.question}>{question.text}</h2>
            <div className={styles.optionsGrid}>
                {question.options.map((option, index) => (
                    <button
                        key={index}
                        className={`${styles.optionButton} ${selectedOption === option ? styles.selected : ''}`}
                        onClick={() => handleSelect(option)}
                        disabled={!!selectedOption}
                        style={{ animationDelay: `${index * 0.1}s` }} // Staggered entrance if desired, or just simple
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    );
}
