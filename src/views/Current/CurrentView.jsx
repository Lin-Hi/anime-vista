import SeasonTitle from "./components/SeasonTitle";
import Switcher from "./components/Switcher";
import CurrentTimelineView from "./CurrentTimelineView";
import styles from "./CurrentView.module.css";

export default function CurrentView({animeListByDate, timePointPositions, onRefsReady}) {
    return (
        <div className={styles["current-view"]}>
            <div className={styles["current-view-topbar"]}>
                <SeasonTitle/>
                <Switcher/>
            </div>
            <div className={styles["current-view-content"]}>
                <CurrentTimelineView
                    animeListByDate={animeListByDate}
                    timePointPositions={timePointPositions}
                    onRefsReady={onRefsReady}
                />
            </div>
        </div>
    )
}
