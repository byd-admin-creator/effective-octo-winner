import styles from './LandingScreen.module.css';

interface LandingScreenProps {
    onStart: () => void;
}

export default function LandingScreen({ onStart }: LandingScreenProps) {
    return (
        <div className={styles.container}>
            <h1 className={styles.greeting}>Hi, Tovia.</h1>
            <p className={styles.subtext}>I made this for you.</p>
            <button className={styles.button} onClick={onStart}>
                Continue
            </button>
        </div>
    );
}
