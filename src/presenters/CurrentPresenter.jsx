import React, { useEffect, useState } from "react";
import CurrentView from "../views/Current/CurrentView.jsx";
import { useSelector, useDispatch } from 'react-redux';
import { fetchAnimeTimeLine, setTimelinePage } from "../models/current/timelineSlice.js";
import { fetchAnimeList, setListPage } from "../models/current/listSlice.js";
import LoadingIndicator from "../components/LoadingIndicator.jsx";

export default function CurrentPresenter() {
    const [animeListByDate, setAnimeListByDate] = useState([]);
    const [timePointPositions, setTimePointPositions] = useState([]);
    const [viewOption, setViewOption] = useState('List');
    const dispatch = useDispatch();

    const {
        groupedAnime,
        status: timelineStatus,
        currentPage: timelineCurrentPage,
        totalPages: timelineTotalPages
    } = useSelector((state) => state.timeline);
    const {
        status: listStatus,
        currentPage: listCurrentPage,
        totalPages: listTotalPages
    } = useSelector((state) => state.list);

    const currentPage = viewOption === 'Timeline' ? timelineCurrentPage : listCurrentPage;
    const totalPages = viewOption === 'Timeline' ? timelineTotalPages : listTotalPages;
    const setCurrentPage = viewOption === 'Timeline' ? setTimelinePage : setListPage;
    const fetchAnime = viewOption === 'Timeline' ? fetchAnimeTimeLine : fetchAnimeList;
    const currentViewStatus = viewOption === 'Timeline' ? timelineStatus : listStatus;

    useEffect(() => {
        if (currentViewStatus === 'idle') {
            dispatch(fetchAnime());
        }
    }, [currentViewStatus, dispatch, fetchAnime]);

    useEffect(() => {
        const animePerPage = 10;
        const start = (currentPage - 1) * animePerPage;
        setAnimeListByDate(groupedAnime.slice(start, start + animePerPage));
    }, [groupedAnime, currentPage]);

    function handleRefsReady(heights) {
        setTimePointPositions(heights);
    }

    function onPageChange(newPage) {
        dispatch(setCurrentPage(newPage));
    }
    if (currentViewStatus === 'loading') {
        return (
            <div className="loading-indicator">
                <LoadingIndicator />
            </div>
        );
    }
    if (currentViewStatus === 'failed') {
        return (
            <div className="error-message">
                <p>Failed to load data. Please try again later.</p>
            </div>
        );
    }
    return (
        <CurrentView
            animeListByDate={animeListByDate}
            timePointPositions={timePointPositions}
            onRefsReady={handleRefsReady}
            currentPage={currentPage}
            totalPages={totalPages}
            status={currentViewStatus}
            onPageChange={onPageChange}
            viewOption={viewOption}
            setViewOption={setViewOption}
        />)
}
