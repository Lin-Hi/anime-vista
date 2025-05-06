import styles from '../AboutView.module.css';
export default function DeveloperCard({ developerName, email, linkedin, avatar, biography, moreInfo }) {
    return(
        <div className={styles.card}>

            <div className={styles.topbar}>
                <img src={avatar} alt={developerName} className={styles.avatar}/>
                <div className={styles.basicInfo}>
                    <div className={styles.developerName}>{developerName}</div>
                    <div className={styles.email}>{email}</div>
                    <a href={linkedin} target="_blank" rel="noopener noreferrer" className={styles.link}>
                        My Linkedin
                    </a>
                </div>
            </div>

            <div className={styles.content}>
                <div className={styles.biography}>{biography}</div>
                <div className={styles.moreInfo}>{moreInfo}</div>
            </div>
            
        </div>
    )
}