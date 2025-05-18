import React, { useState } from 'react';
import styles from './MeView.module.css';
import MeFavouriteView from './MeFavoritesView';
import MeActivityView from './MeActivityView';
import EditProfileDialog from './components/EditProfileDialog';
import defaultAvatar from '../../assets/default-avatar.png'
import background from '../../assets/background.png';
import {hashUidToNumber} from "../../firebase/db.js";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import EditIcon from '@mui/icons-material/Edit';

const MeView = ({ userInfo, favorites = [], activeTab = 'favorites', onTabChange }) => {
  const [currentTab, setCurrentTab] = useState(activeTab);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [currentUserInfo, setCurrentUserInfo] = useState(userInfo);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleTabChange = (tab) => {
    setCurrentTab(tab);
    if (onTabChange) onTabChange(tab);
  };

  const handleEditClick = () => {
    setIsEditDialogOpen(true);
  };

  const handleEditClose = () => {
    setIsEditDialogOpen(false);
  };

  const handleProfileUpdate = (updatedUser) => {
    setCurrentUserInfo(updatedUser);
    setShowSuccess(true);
  };

  return (
    <div className={styles.mainContainer}>
      
      {/* 背景图片 */}
      <img 
        className={styles.backgroundImage}
        src={background}
        alt="background"
      />

      {/* 编辑按钮 */}
      <div className={styles.editButtonContainer} onClick={handleEditClick}>
        <div className={styles.editIconContainer}>
          <EditIcon  fontSize="small"/>
        </div>
        <div style={{ width: 36, textAlign: 'center' }}>
          <span className={styles.editText}>Edit</span>
        </div>
      </div>

      {/* 用户信息展示 */}
      <div className={styles.userProfileSection}>
        <img
          className={styles.userAvatar}
          src={currentUserInfo.avatar? currentUserInfo.avatar : defaultAvatar}
          alt="user profile"
        />
        <div className={styles.userInfoText}>
          <span className={styles.userGreeting}>
            Hi, {currentUserInfo.name}  (oﾟ▽ﾟ)o <br />
          </span>
          <span className={styles.userDetails}>
            ID: {hashUidToNumber(currentUserInfo.userId)} <br /><br />
            {currentUserInfo.introduction || "Introduce about yourself!"}
          </span>
        </div>
      </div>

      {/* 标签切换 */}
      <div className={styles.tabNavigation}>
        <div className={styles.tabList}>
          <button 
            className={`${styles.tabItem} ${currentTab === 'favorites' ? styles.activeTab : styles.inactiveTab}`}
            onClick={() => handleTabChange('favorites')}
          >
            Favorites
          </button>

          <button 
            className={`${styles.tabItem} ${currentTab === 'activities' ? styles.activeTab : styles.inactiveTab}`}
            onClick={() => handleTabChange('activities')}
          >
            Activities
          </button>
        </div>
        <div className={styles.dividerLine} />
      </div>

        {currentTab === 'favorites'
          ? <MeFavouriteView favorites={favorites} />
          : <MeActivityView userInfo={currentUserInfo} />
        }

      <EditProfileDialog
        open={isEditDialogOpen}
        onClose={handleEditClose}
        currentUser={currentUserInfo}
        onProfileUpdate={handleProfileUpdate}
      />
        <Snackbar
            open={showSuccess}
            autoHideDuration={3000}
            onClose={() => setShowSuccess(false)}
            anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
            <Alert
                severity="success"
                sx={{ width: '100%' }}
            >
                Profile updated successfully!
            </Alert>
        </Snackbar>
    </div>
  );
};

export default MeView;
