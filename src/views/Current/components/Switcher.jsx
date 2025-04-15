import { useState } from 'react';
import './Switcher.module.css';

export default function Switcher() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const options = ["Label 1", "Label 2"];

    return (
        <div className="switcher">
            {options.map((option, index) => (
                <button
                    key={index}
                    className={`switcher-option-${selectedIndex === index ? "active" : "inactive"}`}
                    onClick={() => setSelectedIndex(index)}
                >
                    {selectedIndex === index && <span className="text-purple-700">✔</span>}
                    {option}
                </button>
            ))}
        </div>
    );
}