import React, { useEffect, useState } from "react";
import CurrentTimelineView from "../views/Current/CurrentTimelineView.jsx";
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { fetchAnimeTimeLine } from "../models/current/timelineSlice.js";

export default function CurrentPresenter() {
    const [animeListByDate, setAnimeListByDate] = useState([]);
    const [timePointPositions, setTimePointPositions] = useState([]);
    const navigate = useNavigate(); //TODO add feature that click card to navigate to details page when details page is ready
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
        <CurrentTimelineView
            animeListByDate={animeListByDate}
            timePointPositions={timePointPositions}
            onRefsReady={handleRefsReady}
        />
    );
}
