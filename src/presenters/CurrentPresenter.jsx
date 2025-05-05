import React, { useEffect, useState } from "react";
import CurrentView from "../views/Current/CurrentView.jsx";
import { useSelector, useDispatch } from 'react-redux';
import { fetchAnimeTimeLine } from "../models/current/timelineSlice.js";

export default function CurrentPresenter() {
    const [animeListByDate, setAnimeListByDate] = useState([]);
    const [timePointPositions, setTimePointPositions] = useState([]);
    const dispatch = useDispatch();
    const groupedAnime = useSelector((state) => state.timeline.groupedAnime);
    const status = useSelector((state) => state.timeline.status);

    useEffect(() => {
        if(status === 'idle'){
            dispatch(fetchAnimeTimeLine());
        }
    }, [status, dispatch]);


    useEffect(() => {
        setAnimeListByDate(groupedAnime);
    }, [groupedAnime]);

    function handleRefsReady(heights) {
        setTimePointPositions(heights);
    }

    return (
        <CurrentView
            animeListByDate={animeListByDate}
            timePointPositions={timePointPositions}
            onRefsReady={handleRefsReady}
        />
    );
}
