import React, { useState } from 'react';
import styles from './Characters.module.css';
import CharacterCard from './CharacterCard';

const Characters = ({ characters }) => {
    const [showAll, setShowAll] = useState(false);

    const displayedCharacters = showAll ? characters : characters.slice(0, 6);

    function handleShowClickACB() {
        setShowAll(!showAll);
    }

    function characterCB(character, index) {
        return (
            <CharacterCard
                key={index}
                nativeName={character.nativeName}
                fullName={character.fullName}
                image={character.image}
                role={character.role}
                cv={character.cv}
            />
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>Characters</h2>
                <button className={styles.toggle} onClick={handleShowClickACB}>
                    {showAll ? 'show less' : 'show more'}
                </button>
            </div>

            <hr className={styles.divider}/>

            <div className={styles.grid}>
                {displayedCharacters.map(characterCB)}
            </div>
        </div>
    );
};

export default Characters;
