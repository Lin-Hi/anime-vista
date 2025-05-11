import SeasonTitle from "./components/SeasonTitle";
import Switcher from "./components/Switcher";
import CurrentTimelineView from "./CurrentTimelineView";
import styles from "./CurrentView.module.css";
import Pagination from "../../components/Pagination";
import CurrentListView from "./CurrentListView";

export default function CurrentView({seasonAnime, animeListByDate, timePointPositions, onRefsReady,
    currentPage, totalPages, status, onPageChange, viewOption, setViewOption}) {


    return (
        <div className={styles["current-view"]}>
            <div className={styles["current-view-topbar"]}>
                <SeasonTitle/>
                <Switcher
                    setViewOption = {setViewOption}
                    viewOption = {viewOption}/>
            </div>
            <div className={styles["current-view-content"]}>
                {viewOption === "Timeline" ? (
                    <CurrentTimelineView
                        animeListByDate={animeListByDate}
                        timePointPositions={timePointPositions}
                        onRefsReady={onRefsReady}
                    />
                ) : (
                    <CurrentListView
                        seasonAnime={seasonAnime}
                    />
                )}
            </div>
            {status === 'succeeded' && (
                <Pagination
                    totalPages = {totalPages}
                    currentPage = {currentPage}
                    onPageChange = {onPageChange} />
            )}
        </div>
    )

}
