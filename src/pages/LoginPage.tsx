import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Alert,
  Box,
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
  background: #b5b5b5;
`;

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [openSnackbar, setOpenSnackbar] = useState(false);

  const validateForm = () => {
    let valid = true;

    setEmailError('');
    setPasswordError('');

    if (!email) {
      setEmailError('Email is required');
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Enter a valid email address');
      valid = false;
    }

    if (!password) {
      setPasswordError('Password is required');
      valid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      valid = false;
    }

    return valid;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const response = await API.post('/auth/login', {
        email,
        password,
      });

      const token = response.data.access_token;

      localStorage.setItem('token', token);

      setOpenSnackbar(true);

      setTimeout(() => {
        navigate('/dashboard');
      }, 800);
    } catch (error: any) {
      console.error(error);

      setEmailError('Invalid email or password');
      setPasswordError('Invalid email or password');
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
            Login
          </Typography>

          <form onSubmit={handleLogin}>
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

              <TextField
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={!!passwordError}
                helperText={passwordError}
                fullWidth
              />

              <Button type="submit" variant="contained" fullWidth>
                Sign In
              </Button>

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Button
                  type="button"
                  variant="text"
                  onClick={() => navigate('/register')}
                  sx={{
                    textTransform: 'none',
                    fontSize: '12px',
                  }}
                >
                  Create Account
                </Button>

                <Button
                  type="button"
                  variant="text"
                  onClick={() => navigate('/reset-password')}
                  sx={{
                    textTransform: 'none',
                    fontSize: '12px',
                  }}
                >
                  Forgot Password
                </Button>
              </Box>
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
          Login successful
        </Alert>
      </Snackbar>
    </CenterWrapper>
  );
}