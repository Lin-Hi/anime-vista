import React, { useEffect, useState } from "react";
import CurrentTimelineView from "../views/Current/CurrentTimelineView.jsx";
import { getCurrentSeasonAnime, groupAnimeByDate } from "../models/current/timelineSlice.js";

export default function CurrentPresenter() {
    const [animeListByDate, setAnimeListByDate] = useState([]);
    const [timePointPositions, setTimePointPositions] = useState([]);

    useEffect(() => {
        getCurrentSeasonAnime().then((animeList) => {
            const grouped = groupAnimeByDate(animeList);
            setAnimeListByDate(grouped);
        });
    }, []);

    function handleRefsReady(heights) {
        setTimePointPositions(heights);
    }

    return (
        <CurrentTimelineView
            animeListByDate={animeListByDate}
            timePointPositions={timePointPositions}
            onRefsReady={handleRefsReady}
        />
    );
}
