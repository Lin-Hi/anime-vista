import styles from './Switcher.module.css';

export default function Switcher({ viewOption, setViewOption }) {
    const options = ["List", "Timeline"];

    return (
        <div className={styles["switcher"]}>
            {options.map((option, index) => {
                const isActive = viewOption === option;
                return (
                    <button
                        key={index}
                        className={styles[`switcher-option-${isActive ? "active" : "inactive"}`]}
                        onClick={() => {
                            setViewOption(option);
                            console.log(`Switched to ${option} view`);
                        }}
                    >
                        <span className={styles["switcher-icon"]}>
                            <span
                                style={{ visibility: isActive ? 'visible' : 'hidden' }}
                                dangerouslySetInnerHTML={{ __html: '&#10004;' }}
                            />
                        </span>
                        {option}
                    </button>
                );
            })}
        </div>
    );
}
