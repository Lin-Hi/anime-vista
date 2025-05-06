import DeveloperCard from "./components/DeveloperCard";
import styles from './AboutView.module.css';

export default function AboutView() {
    return (
        <div className={styles.aboutView}>
            <div className={styles.topRow}>
                <div className={styles.title}>About us</div>
                <div className={styles.intro}>
                    AnimeVista is aimed at xxx
                </div>
            </div>
            <div className={styles.developersIntro}>
                <DeveloperCard
                    developerName="Zhenghao Liu"
                    email="zhenghal@kth.se"
                    linkedin="https://www.linkedin.com/in/政昊-刘-678605322"
                    avatar="https://avatars.githubusercontent.com/u/179412553?v=4"
                    biography="Study at KTH Geoinformation and Transport Technology."
                    moreInfo="More info about me."
                />
                <DeveloperCard
                />
                <DeveloperCard
                />
                <DeveloperCard
                />
            </div>

        </div>
    )
}