import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Alert,
  Button,
  Card,
  CardContent,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import styled from 'styled-components';
import API from '../services/api';

const CenterWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
  background: #b5b5b5);
`;

export default function ResetPasswordPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);

  // ✅ VALIDATION
  const validateForm = () => {
    setEmailError('');

    if (!email) {
      setEmailError('Email is required');
      return false;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Enter a valid email');
      return false;
    }

    return true;
  };

  // ✅ BACKEND RESET
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await API.post('/users/reset-password', {
        email,
        newPassword: '123456', // ⚠️ demo purpose
      });

      setOpenSnackbar(true);

      setTimeout(() => {
        navigate('/');
      }, 1000);
    } catch (error: any) {
      setEmailError('User not found');
    }
  };

  return (
    <CenterWrapper>
      <Card
        sx={{
          width: '100%',
          maxWidth: 400,
          background: 'rgba(255,255,255,0.95)',
          borderRadius: 2,
        }}
      >
        <CardContent>
          <Typography variant="h5" textAlign="center" mb={3}>
            Reset Password
          </Typography>

          <form onSubmit={handleResetPassword}>
            <Stack spacing={2}>
              <TextField
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={!!emailError}
                helperText={emailError}
                fullWidth
              />

              <Button type="submit" variant="contained" fullWidth>
                Send Password Reset Link
              </Button>

              <Button
                type="button"
                variant="text"
                onClick={() => navigate('/')}
                sx={{ textTransform: 'none' }}
              >
                Back
              </Button>
            </Stack>
          </form>
        </CardContent>
      </Card>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={1500}
        onClose={() => setOpenSnackbar(false)}
      >
        <Alert severity="success" variant="filled">
          Password reset successful
        </Alert>
      </Snackbar>
    </CenterWrapper>
  );
}