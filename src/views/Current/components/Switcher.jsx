import { useState } from 'react';
import styles from './Switcher.module.css';

export default function Switcher() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const options = ["List", "Timeline"];

    return (
        <div className={styles["switcher"]}>
            {options.map((option, index) => (
                <button
                    key={index}
                    className={styles[`switcher-option-${selectedIndex === index ? "active" : "inactive"}`]}
                    onClick={() => setSelectedIndex(index)}
                >
                <span className={styles["switcher-icon"]}>
                    <span
                        style={{ visibility: selectedIndex === index ? 'visible' : 'hidden' }}
                        dangerouslySetInnerHTML={{ __html: '&#10004;' }}
                    />
                </span>
                    {option}
                </button>
            ))}
        </div>
    );
}