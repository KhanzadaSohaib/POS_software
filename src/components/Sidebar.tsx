import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Typography,
  Toolbar,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  PointOfSale as POSIcon,
  Inventory as InventoryIcon,
  Assessment as ReportsIcon,
  People as CustomersIcon,
  Settings as SettingsIcon,
  Store as StoreIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';

interface SidebarProps {
  open: boolean;
  toggleDrawer: () => void;
}

const drawerWidth = 260;

const Sidebar: React.FC<SidebarProps> = ({ open, toggleDrawer }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAppSelector((state) => state.auth);

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Point of Sale', icon: <POSIcon />, path: '/pos' },
    { text: 'Inventory', icon: <InventoryIcon />, path: '/inventory' },
    { text: 'Reports', icon: <ReportsIcon />, path: '/reports' },
    { text: 'Customers', icon: <CustomersIcon />, path: '/customers' },
    { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
  ];

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={open}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          backgroundColor: '#ffffff',
          borderRight: '1px solid #e0e0e0',
          top: 64,
          height: 'calc(100% - 64px)',
        },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: 'auto', mt: 2 }}>
        {/* Store Info */}
        <Box sx={{ px: 3, py: 2, mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <StoreIcon sx={{ color: '#1976d2' }} />
            <Typography variant="subtitle1" fontWeight="bold">
              ProPOS
            </Typography>
          </Box>
          <Typography variant="caption" color="textSecondary">
            Book Store & Dressing Shop
          </Typography>
        </Box>
        
        <Divider />
        
        <List sx={{ mt: 1 }}>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                selected={location.pathname === item.path}
                onClick={() => {
                  navigate(item.path);
                }}
                sx={{
                  mx: 1,
                  borderRadius: 2,
                  '&.Mui-selected': {
                    backgroundColor: '#e3f2fd',
                    '&:hover': {
                      backgroundColor: '#bbdef5',
                    },
                    '& .MuiListItemIcon-root': {
                      color: '#1976d2',
                    },
                    '& .MuiListItemText-primary': {
                      color: '#1976d2',
                      fontWeight: 600,
                    },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: '#757575' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        
        <Divider sx={{ my: 2 }} />
        
        {/* User Info */}
        <Box sx={{ px: 3, py: 1 }}>
          <Typography variant="caption" color="textSecondary">
            Logged in as:
          </Typography>
          <Typography variant="body2" fontWeight="500">
            {user?.username || 'Admin'}
          </Typography>
          <Typography variant="caption" color="textSecondary" textTransform="capitalize">
            {user?.role || 'Administrator'}
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
};

export default Sidebar;