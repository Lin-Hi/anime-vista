import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Alert,
  styled
} from '@mui/material';
import { doc, updateDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../../firebase/config';
import Snackbar from '@mui/material/Snackbar';


// 自定义样式组件
const StyledDialog = styled(Dialog)({
  '& .MuiDialog-paper': {
    borderRadius: '20px',
    padding: '16px',
  }
});

const StyledTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    '&.Mui-focused fieldset': {
      borderColor: '#65558F',
    },
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: '#65558F',
  }
});

const StyledButton = styled(Button)({
  textTransform: 'none',
  borderRadius: '12px',
  padding: '8px 24px',
  '&.MuiButton-contained': {
    backgroundColor: '#65558F',
    '&:hover': {
      backgroundColor: '#534979',
    },
  }
});

const EditProfileDialog = ({ open, onClose, currentUser, onProfileUpdate }) => {
  const [username, setUsername] = useState(currentUser?.name || '');
  const [introduction, setIntroduction] = useState(currentUser?.introduction || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      setUsername(currentUser?.name || '');
      setIntroduction(currentUser?.introduction || '');
      setError('');
    }
  }, [open, currentUser]);

  const handleSubmit = async () => {
    if (!username.trim()) {
      setError('Username cannot be empty');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Update user profile in Firebase
      const userRef = doc(db, 'users', currentUser.userId);
      await updateDoc(userRef, {
        username: username.trim(),
        introduction: introduction.trim()
      });

      // Update local state
      onProfileUpdate({
        ...currentUser,
        name: username.trim(),
        introduction: introduction.trim()
      });

      onClose();
    } catch (error) {
      console.error('Error updating profile:', error);
      setError('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <StyledDialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      PaperProps={{
        sx: {
          bgcolor: 'background.paper',
          boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.15)',
        }
      }}
    >
      <DialogTitle sx={{ 
        fontSize: '24px', 
        fontWeight: 500,
        color: '#333',
        pb: 1
      }}>
        Edit Profile
      </DialogTitle>
      <DialogContent>
        {error && (
          <Alert 
            severity="error" 
            sx={{ 
              mb: 2,
              borderRadius: '8px'
            }}
          >
            {error}
          </Alert>
        )}
        <StyledTextField
          autoFocus
          margin="dense"
          label="Username"
          type="text"
          fullWidth
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={loading}
          sx={{ mb: 2 }}
        />
        <StyledTextField
          margin="dense"
          label="Introduction"
          multiline
          rows={4}
          fullWidth
          value={introduction}
          onChange={(e) => setIntroduction(e.target.value)}
          disabled={loading}
          placeholder="Tell us about yourself!"
        />
      </DialogContent>
      <DialogActions sx={{ padding: '16px 24px' }}>
        <StyledButton 
          onClick={onClose} 
          disabled={loading}
          sx={{ 
            color: '#65558F',
            '&:hover': {
              backgroundColor: 'rgba(101, 85, 143, 0.04)'
            }
          }}
        >
          Cancel
        </StyledButton>
        <StyledButton 
          onClick={handleSubmit} 
          disabled={loading} 
          variant="contained"
        >
          {loading ? 'Saving...' : 'Save'}
        </StyledButton>
      </DialogActions>
    </StyledDialog>
  );
};

export default EditProfileDialog; 