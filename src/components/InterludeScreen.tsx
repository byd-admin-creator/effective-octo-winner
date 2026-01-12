import { useEffect } from 'react';
import styles from './InterludeScreen.module.css';

interface InterludeScreenProps {
    onComplete: () => void;
}

export default function InterludeScreen({ onComplete }: InterludeScreenProps) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onComplete();
        }, 4000); // 4 seconds total (matches animation)

        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div className={styles.container}>
            <p className={styles.text}>You’re doing great, Tovia.</p>
        </div>
    );
}
