import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import MeView from '../views/Me/MeView';
import {getUserByNumber} from "../firebase/db.js";
import LoadingIndicator from "../components/LoadingIndicator.jsx";

const MePresenter = () => {
  const [activeTab, setActiveTab] = useState('favorites');
  const [userInfo, setUserInfo] = useState(null);

  const params = useParams();
    const userNumber = parseInt(params.userNumber, 10);

  useEffect(() => {
    const fetchUserData = async () => {
      const user = await getUserByNumber(userNumber);
      const userId = user.userId;
      if (!userId) return;

      try {
        const userRef = doc(db, 'users', userId);
        const userSnap = await getDoc(userRef);
        
        if (userSnap.exists()) {
          const userData = userSnap.data();
          setUserInfo({
            userId: userId,
            name: userData.username || 'Guest User',
            avatar: userData.avatar,
            introduction: userData.introduction || ''
          });
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    fetchUserData();
  }, [userNumber]);

  if (!userInfo) {
    return <LoadingIndicator />;
  }

  return (
    <MeView
      activeTab={activeTab}
      onTabChange={setActiveTab}
      userInfo={userInfo}
    />
  );
};

export default MePresenter;
