import React, { useState } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  InputAdornment,
  IconButton,
  Alert,
  CircularProgress,
  Divider,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Person as PersonIcon,
  Lock as LockIcon,
  Store as StoreIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../store/hooks';
import { loginSuccess } from '../store/slices/authSlice';
import { toast } from 'react-toastify';

const DEMO_USERS = [
  {
    username: 'admin',
    password: 'admin',
    user: {
      id: '1',
      username: 'admin',
      email: 'admin@propos.pk',
      role: 'admin' as const,
      permissions: ['all'],
      createdAt: new Date().toISOString(),
    },
  },
  {
    username: 'manager1',
    password: 'manager1',
    user: {
      id: '2',
      username: 'manager1',
      email: 'manager@propos.pk',
      role: 'manager' as const,
      permissions: ['sales', 'inventory', 'reports'],
      createdAt: new Date().toISOString(),
    },
  },
  {
    username: 'cashier1',
    password: 'cashier1',
    user: {
      id: '3',
      username: 'cashier1',
      email: 'cashier@propos.pk',
      role: 'cashier' as const,
      permissions: ['sales'],
      createdAt: new Date().toISOString(),
    },
  },
];

const Login: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      const matchedUser = DEMO_USERS.find(
        (user) => user.username === formData.username && user.password === formData.password
      );

      if (matchedUser) {
        dispatch(
          loginSuccess({
            user: matchedUser.user,
            token: 'demo-token-' + matchedUser.user.role,
          })
        );
        toast.success(`Welcome ${matchedUser.user.role}! / خوش آمدید`);
        navigate('/dashboard');
      } else {
        setError('Invalid username or password / غلط صارف نام یا پاس ورڈ');
      }
      setLoading(false);
    }, 800);
  };

  const setDemoCredentials = (username: string, password: string) => {
    setFormData({ username, password });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        p: 2,
      }}
    >
      <Paper
        elevation={24}
        sx={{
          p: { xs: 3, sm: 4 },
          width: '100%',
          maxWidth: 450,
          borderRadius: 4,
        }}
      >
        {/* Logo and Title */}
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <StoreIcon sx={{ fontSize: 60, color: '#1e3c72', mb: 1 }} />
          <Typography variant="h4" component="h1" fontWeight="bold" sx={{ color: '#1e3c72' }}>
            ProPOS
          </Typography>
          <Typography variant="subtitle1" color="textSecondary">
            Book Store & Dressing Shop
          </Typography>
          <Typography variant="caption" color="textSecondary" display="block">
            کتابوں اور کپڑوں کی دکان
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            name="username"
            label="Username / صارف نام"
            value={formData.username}
            onChange={handleChange}
            margin="normal"
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon color="primary" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            name="password"
            label="Password / پاس ورڈ"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={handleChange}
            margin="normal"
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon color="primary" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            disabled={loading}
            sx={{ mt: 3, mb: 2, py: 1.5, borderRadius: 2 }}
          >
            {loading ? <CircularProgress size={24} /> : 'Sign In / داخل ہوں'}
          </Button>
        </form>

        <Divider sx={{ my: 2 }}>
          <Typography variant="caption" color="textSecondary">
            Demo Credentials / ٹیسٹ اکاؤنٹ
          </Typography>
        </Divider>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Paper
            variant="outlined"
            sx={{ p: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', borderRadius: 2 }}
            onClick={() => setDemoCredentials('admin', 'admin')}
          >
            <Box>
              <Typography variant="body2" fontWeight="bold">Admin / منتظم</Typography>
              <Typography variant="caption" color="textSecondary">admin / admin</Typography>
            </Box>
            <Typography variant="caption" color="primary">Full Access</Typography>
          </Paper>

          <Paper
            variant="outlined"
            sx={{ p: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', borderRadius: 2 }}
            onClick={() => setDemoCredentials('manager1', 'manager1')}
          >
            <Box>
              <Typography variant="body2" fontWeight="bold">Manager / مینیجر</Typography>
              <Typography variant="caption" color="textSecondary">manager1 / manager1</Typography>
            </Box>
            <Typography variant="caption" color="primary">Management</Typography>
          </Paper>

          <Paper
            variant="outlined"
            sx={{ p: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', borderRadius: 2 }}
            onClick={() => setDemoCredentials('cashier1', 'cashier1')}
          >
            <Box>
              <Typography variant="body2" fontWeight="bold">Cashier / کیشیئر</Typography>
              <Typography variant="caption" color="textSecondary">cashier1 / cashier1</Typography>
            </Box>
            <Typography variant="caption" color="primary">POS Only</Typography>
          </Paper>
        </Box>

        <Typography variant="caption" color="textSecondary" sx={{ display: 'block', textAlign: 'center', mt: 2 }}>
          All prices in Pakistani Rupees (Rs) | تمام قیمتیں پاکستانی روپے میں
        </Typography>

        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Typography variant="caption" color="textSecondary">
            © 2024 ProPOS | Version 2.0
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default Login;