import React, {useEffect, useState} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import ActivityCard from './components/ActivityCard';
import styles from './MeActivityView.module.css';
import {getCurrentUser} from '../../firebase/auth';
import {collection, query, where, doc, getDoc, onSnapshot} from 'firebase/firestore';
import {db} from '../../firebase/config';
import Pagination from '../../components/Pagination';
import {setActivitiesPage, setActivitiesTotalPages} from '../../models/me/meSlice';
import LoadingIndicator from "../../components/LoadingIndicator.jsx";

const MeActivityView = () => {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const dispatch = useDispatch();
    const {currentPage, totalPages, itemsPerPage} = useSelector((state) => state.me.activities);
    const currentUser = getCurrentUser();

    useEffect(() => {
        const fetchUserData = async (userId) => {
            const userRef = doc(db, 'users', userId);
            const userSnap = await getDoc(userRef);
            if (userSnap.exists()) {
                return userSnap.data();
            }
            return null;
        };

        const setupActivitiesListener = async () => {
            if (!currentUser) {
                setLoading(false);
                return;
            }

            try {
                const userInfo = await fetchUserData(currentUser.userId);
                const commentsRef = collection(db, 'comments');
                const q = query(commentsRef, where('userId', '==', currentUser.userId));
                let loadingSnapshot = false;

                const unsubscribe = onSnapshot(q, async (querySnapshot) => {
                    if (loadingSnapshot) return;
                    loadingSnapshot = true;

                    try {

                        if (querySnapshot.empty) {
                            setActivities([]);
                            setLoading(false);
                            return;
                        }

                        const commentDocs = querySnapshot.docs;
                        const commentDataList = commentDocs.map(doc => ({
                            id: doc.id,
                            ...doc.data()
                        }));

                        // 提取所有 animeId
                        const animeIds = Array.from(new Set(commentDataList.map(c => c.animeId)));

                        // 批量获取番剧信息
                        const query = `
                            query ($ids: [Int]) {
                              Page(perPage: 50) {
                                media(id_in: $ids, type: ANIME) {
                                  id
                                  title { romaji }
                                  coverImage { large }
                                  averageScore
                                }
                              }
                            }
                          `;

                        const response = await fetch('https://graphql.anilist.co', {
                            method: 'POST',
                            headers: {'Content-Type': 'application/json'},
                            body: JSON.stringify({query, variables: {ids: animeIds}})
                        });

                        const result = await response.json();
                        const mediaMap = {};
                        for (const media of result.data.Page.media) {
                            mediaMap[media.id] = media;
                        }

                        // 组装 ActivityCard 数据
                        let activityList = commentDataList.map(comment => {
                            const anime = mediaMap[comment.animeId];
                            if (!anime) return null;

                            return {
                                id: comment.id,
                                userAvatar: userInfo?.avatar || currentUser.avatar,
                                username: userInfo?.username || 'Anonymous',
                                date: comment.timestamp.toDate().toLocaleDateString('en-US', {
                                    year: 'numeric', month: '2-digit', day: '2-digit'
                                }).replace(/\//g, '.'),
                                timestamp: comment.timestamp.toDate(),
                                commentText: comment.text,
                                animeImage: anime.coverImage.large,
                                animeTitle: anime.title.romaji,
                                animeScore: (anime.averageScore / 10).toFixed(1),
                                likeCount: String(comment.likedUsers?.length || 0),
                                animeId: anime.id,
                                hasLiked: comment.likedUsers?.includes(currentUser.userId) || false
                            };
                        }).filter(Boolean);

                        // 排序并分页
                        activityList.sort((a, b) => b.timestamp - a.timestamp);
                        const totalItems = activityList.length;
                        const calculatedTotalPages = Math.ceil(totalItems / itemsPerPage);
                        dispatch(setActivitiesTotalPages(calculatedTotalPages));

                        const startIndex = (currentPage - 1) * itemsPerPage;
                        const endIndex = startIndex + itemsPerPage;
                        setActivities(activityList.slice(startIndex, endIndex));
                        setLoading(false);

                    } finally {
                        loadingSnapshot = false;
                    }
                });

                return () => unsubscribe();
            } catch (error) {
                console.error('Error fetching activities:', error);
                setLoading(false);
            }
        };

        setupActivitiesListener();
    }, [currentPage, itemsPerPage, dispatch]);

    const handlePageChange = (newPage) => {
        dispatch(setActivitiesPage(newPage));
    };

    // if (!currentUser) {
    //     return <div className={styles.loading}>Please login to view your activities</div>;
    // }

    if (loading) {
        return <div className={styles.errorMessage}><LoadingIndicator/></div>;
    }

    if (!loading && activities.length === 0) {
        return <div className={styles.errorMessage}><LoadingIndicator isLoading={false} hasError={true}
                                                                      text={'No activities yet'}/></div>;
    }

    return (
        <div className={styles.activityContainer}>
            {activities.map(activity => (
                <ActivityCard
                    key={activity.id}
                    userAvatar={activity.userAvatar}
                    username={activity.username}
                    date={activity.date}
                    commentText={activity.commentText}
                    animeImage={activity.animeImage}
                    animeTitle={activity.animeTitle}
                    animeScore={activity.animeScore}
                    likeCount={activity.likeCount}
                    animeId={activity.animeId}
                    id={activity.id}
                    hasLiked={activity.hasLiked}
                />
            ))}
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
            />
        </div>
    );
};

export default MeActivityView;
