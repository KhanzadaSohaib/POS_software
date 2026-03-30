import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Divider,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Avatar,
  Alert,
} from '@mui/material';
import {
  Save as SaveIcon,
  Security as SecurityIcon,
  Notifications as NotificationsIcon,
  Print as PrintIcon,
  Language as LanguageIcon,
  Payment as PaymentIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Store as StoreIcon,
  Receipt as ReceiptIcon,
  CurrencyRupee as RupeeIcon,
} from '@mui/icons-material';
import { toast } from 'react-toastify';

interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'manager' | 'cashier';
}

interface TaxRate {
  id: string;
  name: string;
  rate: number;
  isDefault: boolean;
}

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [openUserDialog, setOpenUserDialog] = useState(false);
  const [openTaxDialog, setOpenTaxDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editingTax, setEditingTax] = useState<TaxRate | null>(null);

  const [users, setUsers] = useState<User[]>([
    { id: '1', username: 'admin', email: 'admin@propos.pk', role: 'admin' },
    { id: '2', username: 'manager1', email: 'manager@propos.pk', role: 'manager' },
    { id: '3', username: 'cashier1', email: 'cashier@propos.pk', role: 'cashier' },
  ]);

  const [taxRates, setTaxRates] = useState<TaxRate[]>([
    { id: '1', name: 'Standard GST', rate: 10, isDefault: true },
    { id: '2', name: 'Reduced GST', rate: 5, isDefault: false },
    { id: '3', name: 'Zero Rated', rate: 0, isDefault: false },
  ]);

  const [settings, setSettings] = useState({
    storeName: 'ProPOS Pakistan',
    storeEmail: 'store@propos.pk',
    storePhone: '+92 300 1234567',
    storeAddress: '123 Main Boulevard, Gulberg, Lahore, Pakistan',
    currency: 'PKR',
    currencySymbol: 'Rs',
    timezone: 'Asia/Karachi',
    receiptHeader: 'شکریہ! Thank you for shopping!',
    receiptFooter: 'دوبارہ تشریف لائیں | Please come again',
    lowStockThreshold: 10,
    enableDiscounts: true,
    enableLoyalty: true,
    enableBarcodeScanner: true,
    autoPrintReceipt: true,
    sendEmailReceipt: true,
    language: 'urdu_english',
    taxRate: 10,
  });

  const handleSaveSettings = () => {
    toast.success('Settings saved successfully / ترتیبات محفوظ کر لی گئیں');
  };

  const handleAddUser = () => {
    setEditingUser(null);
    setOpenUserDialog(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setOpenUserDialog(true);
  };

  const handleDeleteUser = (id: string) => {
    if (window.confirm('Are you sure you want to delete this user? / کیا آپ اس صارف کو حذف کرنا چاہتے ہیں؟')) {
      setUsers(users.filter(u => u.id !== id));
      toast.success('User deleted successfully / صارف حذف کر دیا گیا');
    }
  };

  const handleSaveUser = (event: React.FormEvent) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    
    const newUser: User = {
      id: editingUser?.id || Date.now().toString(),
      username: formData.get('username') as string,
      email: formData.get('email') as string,
      role: formData.get('role') as any,
    };

    if (editingUser) {
      setUsers(users.map(u => u.id === editingUser.id ? newUser : u));
      toast.success('User updated successfully / صارف اپڈیٹ کر دیا گیا');
    } else {
      setUsers([...users, newUser]);
      toast.success('User added successfully / صارف شامل کر دیا گیا');
    }

    setOpenUserDialog(false);
  };

  const handleAddTax = () => {
    setEditingTax(null);
    setOpenTaxDialog(true);
  };

  const handleEditTax = (tax: TaxRate) => {
    setEditingTax(tax);
    setOpenTaxDialog(true);
  };

  const handleDeleteTax = (id: string) => {
    if (window.confirm('Are you sure you want to delete this tax rate? / کیا آپ ٹیکس ریٹ حذف کرنا چاہتے ہیں؟')) {
      setTaxRates(taxRates.filter(t => t.id !== id));
      toast.success('Tax rate deleted / ٹیکس ریٹ حذف کر دیا گیا');
    }
  };

  const handleSaveTax = (event: React.FormEvent) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    
    const newTax: TaxRate = {
      id: editingTax?.id || Date.now().toString(),
      name: formData.get('name') as string,
      rate: parseFloat(formData.get('rate') as string),
      isDefault: formData.get('isDefault') === 'on',
    };

    if (editingTax) {
      setTaxRates(taxRates.map(t => t.id === editingTax.id ? newTax : t));
      toast.success('Tax rate updated / ٹیکس ریٹ اپڈیٹ کر دیا گیا');
    } else {
      setTaxRates([...taxRates, newTax]);
      toast.success('Tax rate added / ٹیکس ریٹ شامل کر دیا گیا');
    }

    setOpenTaxDialog(false);
  };

  const tabs = [
    { id: 'general', label: 'General / عمومی', icon: <LanguageIcon /> },
    { id: 'users', label: 'Users / صارفین', icon: <SecurityIcon /> },
    { id: 'tax', label: 'Tax & Currency / ٹیکس اور کرنسی', icon: <PaymentIcon /> },
    { id: 'receipt', label: 'Receipt / رسید', icon: <PrintIcon /> },
    { id: 'notifications', label: 'Notifications / اطلاعات', icon: <NotificationsIcon /> },
  ];

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Settings / ترتیبات
      </Typography>

      <Grid container spacing={3}>
        {/* Sidebar */}
        <Grid size={{ xs: 12, md: 3 }}>
          <Paper sx={{ borderRadius: 3 }}>
            <List>
              {tabs.map((tab) => (
                <ListItem key={tab.id} disablePadding>
                  <ListItemButton
                    selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    sx={{ borderRadius: 2, mx: 1, my: 0.5 }}
                  >
                    <ListItemIcon sx={{ minWidth: 40, color: activeTab === tab.id ? 'primary.main' : 'inherit' }}>
                      {tab.icon}
                    </ListItemIcon>
                    <ListItemText primary={tab.label} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Content */}
        <Grid size={{ xs: 12, md: 9 }}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            {/* General Settings */}
            {activeTab === 'general' && (
              <Box>
                <Typography variant="h6" gutterBottom>General Settings / عمومی ترتیبات</Typography>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Store Name / دکان کا نام"
                      value={settings.storeName}
                      onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Store Email / دکان ای میل"
                      type="email"
                      value={settings.storeEmail}
                      onChange={(e) => setSettings({ ...settings, storeEmail: e.target.value })}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Store Phone / دکان فون"
                      value={settings.storePhone}
                      onChange={(e) => setSettings({ ...settings, storePhone: e.target.value })}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="Store Address / دکان کا پتہ"
                      multiline
                      rows={2}
                      value={settings.storeAddress}
                      onChange={(e) => setSettings({ ...settings, storeAddress: e.target.value })}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Currency / کرنسی"
                      value={settings.currency}
                      InputProps={{
                        startAdornment: <RupeeIcon sx={{ mr: 1 }} />,
                      }}
                      disabled
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth>
                      <InputLabel>Timezone / ٹائم زون</InputLabel>
                      <Select
                        value={settings.timezone}
                        label="Timezone / ٹائم زون"
                        onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                      >
                        <MenuItem value="Asia/Karachi">Pakistan (Asia/Karachi)</MenuItem>
                        <MenuItem value="Asia/Dubai">UAE (Asia/Dubai)</MenuItem>
                        <MenuItem value="Asia/Riyadh">Saudi Arabia (Asia/Riyadh)</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Low Stock Threshold / کم اسٹاک کی حد"
                      type="number"
                      value={settings.lowStockThreshold}
                      onChange={(e) => setSettings({ ...settings, lowStockThreshold: parseInt(e.target.value) })}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth>
                      <InputLabel>Language / زبان</InputLabel>
                      <Select
                        value={settings.language}
                        label="Language / زبان"
                        onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                      >
                        <MenuItem value="urdu_english">Urdu / English (Bilingual)</MenuItem>
                        <MenuItem value="english">English Only</MenuItem>
                        <MenuItem value="urdu">Urdu Only</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
              </Box>
            )}

            {/* Users Settings */}
            {activeTab === 'users' && (
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6">Users / صارفین</Typography>
                  <Button variant="contained" startIcon={<AddIcon />} onClick={handleAddUser}>
                    Add User / صارف شامل کریں
                  </Button>
                </Box>
                <List>
                  {users.map((user) => (
                    <Card key={user.id} sx={{ mb: 2, borderRadius: 2 }}>
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                            {user.username.charAt(0).toUpperCase()}
                          </Avatar>
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography variant="subtitle1" fontWeight="500">{user.username}</Typography>
                            <Typography variant="body2" color="textSecondary">
                              {user.email} • Role: {user.role === 'admin' ? 'Admin / منتظم' : 
                                user.role === 'manager' ? 'Manager / مینیجر' : 'Cashier / کیشیئر'}
                            </Typography>
                          </Box>
                          <Box>
                            <IconButton onClick={() => handleEditUser(user)}>
                              <EditIcon />
                            </IconButton>
                            <IconButton onClick={() => handleDeleteUser(user.id)} color="error">
                              <DeleteIcon />
                            </IconButton>
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                </List>
              </Box>
            )}

            {/* Tax Settings */}
            {activeTab === 'tax' && (
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6">Tax Rates / ٹیکس ریٹس</Typography>
                  <Button variant="contained" startIcon={<AddIcon />} onClick={handleAddTax}>
                    Add Tax Rate / ٹیکس ریٹ شامل کریں
                  </Button>
                </Box>
                <List>
                  {taxRates.map((tax) => (
                    <Card key={tax.id} sx={{ mb: 2, borderRadius: 2 }}>
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography variant="subtitle1" fontWeight="500">{tax.name}</Typography>
                            <Typography variant="body2" color="textSecondary">
                              Rate: {tax.rate}% {tax.isDefault && '(Default / پہلے سے طے شدہ)'}
                            </Typography>
                          </Box>
                          <Box>
                            <IconButton onClick={() => handleEditTax(tax)}>
                              <EditIcon />
                            </IconButton>
                            <IconButton onClick={() => handleDeleteTax(tax.id)} color="error">
                              <DeleteIcon />
                            </IconButton>
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                </List>
                <Alert severity="info" sx={{ mt: 2 }}>
                  Current GST Rate: 10% as per Pakistani Tax Laws
                </Alert>
              </Box>
            )}

            {/* Receipt Settings */}
            {activeTab === 'receipt' && (
              <Box>
                <Typography variant="h6" gutterBottom>Receipt Settings / رسید کی ترتیبات</Typography>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="Receipt Header / رسید کا ہیڈر"
                      value={settings.receiptHeader}
                      onChange={(e) => setSettings({ ...settings, receiptHeader: e.target.value })}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="Receipt Footer / رسید کا فوٹر"
                      value={settings.receiptFooter}
                      onChange={(e) => setSettings({ ...settings, receiptFooter: e.target.value })}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.autoPrintReceipt}
                          onChange={(e) => setSettings({ ...settings, autoPrintReceipt: e.target.checked })}
                        />
                      }
                      label="Auto-print receipt after sale / فروخت کے بعد خودکار پرنٹ"
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.sendEmailReceipt}
                          onChange={(e) => setSettings({ ...settings, sendEmailReceipt: e.target.checked })}
                        />
                      }
                      label="Send email receipt to customers / گاہکوں کو ای میل رسید بھیجیں"
                    />
                  </Grid>
                </Grid>
              </Box>
            )}

            {/* Notification Settings */}
            {activeTab === 'notifications' && (
              <Box>
                <Typography variant="h6" gutterBottom>Notification Settings / اطلاعات کی ترتیبات</Typography>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12 }}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.enableDiscounts}
                          onChange={(e) => setSettings({ ...settings, enableDiscounts: e.target.checked })}
                        />
                      }
                      label="Enable discount notifications / چھوٹ کی اطلاعات فعال کریں"
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.enableLoyalty}
                          onChange={(e) => setSettings({ ...settings, enableLoyalty: e.target.checked })}
                        />
                      }
                      label="Enable loyalty program notifications / لائلٹی پروگرام کی اطلاعات فعال کریں"
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.enableBarcodeScanner}
                          onChange={(e) => setSettings({ ...settings, enableBarcodeScanner: e.target.checked })}
                        />
                      }
                      label="Enable barcode scanner / بارکوڈ سکینر فعال کریں"
                    />
                  </Grid>
                </Grid>
              </Box>
            )}

            <Divider sx={{ my: 3 }} />
            
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSaveSettings}>
                Save Settings / ترتیبات محفوظ کریں
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Add/Edit User Dialog */}
      <Dialog open={openUserDialog} onClose={() => setOpenUserDialog(false)} maxWidth="sm" fullWidth>
        <form onSubmit={handleSaveUser}>
          <DialogTitle>{editingUser ? 'Edit User / صارف میں ترمیم' : 'Add New User / نیا صارف شامل کریں'}</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={{ xs: 12 }}>
                <TextField fullWidth name="username" label="Username / صارف نام" defaultValue={editingUser?.username || ''} required />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField fullWidth name="email" label="Email / ای میل" type="email" defaultValue={editingUser?.email || ''} required />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FormControl fullWidth>
                  <InputLabel>Role / کردار</InputLabel>
                  <Select name="role" label="Role / کردار" defaultValue={editingUser?.role || 'cashier'}>
                    <MenuItem value="admin">Administrator / منتظم</MenuItem>
                    <MenuItem value="manager">Manager / مینیجر</MenuItem>
                    <MenuItem value="cashier">Cashier / کیشیئر</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              {!editingUser && (
                <Grid size={{ xs: 12 }}>
                  <TextField fullWidth name="password" label="Password / پاس ورڈ" type="password" required />
                </Grid>
              )}
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenUserDialog(false)}>Cancel / منسوخ</Button>
            <Button type="submit" variant="contained">{editingUser ? 'Update / اپڈیٹ' : 'Add / شامل کریں'}</Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Add/Edit Tax Dialog */}
      <Dialog open={openTaxDialog} onClose={() => setOpenTaxDialog(false)} maxWidth="sm" fullWidth>
        <form onSubmit={handleSaveTax}>
          <DialogTitle>{editingTax ? 'Edit Tax Rate / ٹیکس ریٹ میں ترمیم' : 'Add Tax Rate / ٹیکس ریٹ شامل کریں'}</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={{ xs: 12 }}>
                <TextField fullWidth name="name" label="Tax Name / ٹیکس کا نام" defaultValue={editingTax?.name || ''} required />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField fullWidth name="rate" label="Tax Rate (%) / ٹیکس ریٹ (%)" type="number" defaultValue={editingTax?.rate || ''} required />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FormControlLabel control={<Switch name="isDefault" defaultChecked={editingTax?.isDefault || false} />} label="Set as default tax rate / پہلے سے طے شدہ ٹیکس ریٹ مقرر کریں" />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenTaxDialog(false)}>Cancel / منسوخ</Button>
            <Button type="submit" variant="contained">{editingTax ? 'Update / اپڈیٹ' : 'Add / شامل کریں'}</Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Settings;