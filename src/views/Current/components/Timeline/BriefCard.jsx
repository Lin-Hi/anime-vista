import styles from "../../CurrentView.module.css";

export default function BriefCard({ image, title, episode, time }){
    return(
        <div className={styles["brief-card"]}>
            <img src={image} alt={title} className="anime-image"/>
            <div className= {styles["anime-info"]}>
                <h3 className= {styles["anime-title"]}>{title}</h3>
                <p className= {styles["anime-episode"]}>{episode} aired at {time}</p>
            </div>
        </div>
    )
}