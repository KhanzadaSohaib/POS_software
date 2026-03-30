import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  IconButton,
  TextField,
  InputAdornment,
  Chip,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Card,
  CardContent,
  Alert,
  Tooltip,
  Tab,
  Tabs,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Collapse,
  IconButton as MuiIconButton,
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Star as StarIcon,
  TrendingUp as TrendingUpIcon,
  Receipt as ReceiptIcon,
  History as HistoryIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Print as PrintIcon,
  Download as DownloadIcon,
  ShoppingBag as ShoppingBagIcon,
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { customers as sampleCustomers } from '../data/sampleData';
import { Customer, Sale, CartItem } from '../types';

// Sample sales history data
const sampleSalesHistory: Sale[] = [
  {
    id: 's1',
    billNumber: 'INV-20241225-001',
    items: [
      { product: { id: '1', name: 'Clean Code', price: 45.99, category: 'book', barcode: '9780132350884', cost: 25, stock: 10, createdAt: '', updatedAt: '' }, quantity: 1, subtotal: 45.99 },
      { product: { id: '3', name: 'Classic T-Shirt', price: 19.99, category: 'clothing', barcode: 'CLT001', cost: 8, stock: 20, createdAt: '', updatedAt: '' }, quantity: 2, subtotal: 39.98 },
    ],
    subtotal: 85.97,
    discount: 0,
    tax: 8.60,
    total: 94.57,
    paymentMethod: 'card',
    paymentStatus: 'paid',
    customerId: '1',
    customerName: 'John Doe',
    customerPhone: '+1 234-567-8901',
    cashierId: '1',
    cashierName: 'admin',
    createdAt: '2024-12-25T14:30:00Z',
  },
  {
    id: 's2',
    billNumber: 'INV-20241220-002',
    items: [
      { product: { id: '2', name: 'Design Patterns', price: 55.99, category: 'book', barcode: '9780201633610', cost: 30, stock: 5, createdAt: '', updatedAt: '' }, quantity: 1, subtotal: 55.99 },
      { product: { id: '4', name: 'Jeans', price: 49.99, category: 'clothing', barcode: 'CLT002', cost: 20, stock: 15, createdAt: '', updatedAt: '' }, quantity: 1, subtotal: 49.99 },
    ],
    subtotal: 105.98,
    discount: 10,
    tax: 10.60,
    total: 106.58,
    paymentMethod: 'cash',
    paymentStatus: 'paid',
    customerId: '1',
    customerName: 'John Doe',
    customerPhone: '+1 234-567-8901',
    cashierId: '1',
    cashierName: 'admin',
    createdAt: '2024-12-20T10:15:00Z',
  },
  {
    id: 's3',
    billNumber: 'INV-20241215-003',
    items: [
      { product: { id: '1', name: 'Clean Code', price: 45.99, category: 'book', barcode: '9780132350884', cost: 25, stock: 10, createdAt: '', updatedAt: '' }, quantity: 1, subtotal: 45.99 },
    ],
    subtotal: 45.99,
    discount: 5,
    tax: 4.60,
    total: 45.59,
    paymentMethod: 'mobile_payment',
    paymentStatus: 'paid',
    customerId: '1',
    customerName: 'John Doe',
    customerPhone: '+1 234-567-8901',
    cashierId: '2',
    cashierName: 'manager1',
    createdAt: '2024-12-15T16:45:00Z',
  },
  {
    id: 's4',
    billNumber: 'INV-20241210-004',
    items: [
      { product: { id: '3', name: 'Classic T-Shirt', price: 19.99, category: 'clothing', barcode: 'CLT001', cost: 8, stock: 20, createdAt: '', updatedAt: '' }, quantity: 3, subtotal: 59.97 },
    ],
    subtotal: 59.97,
    discount: 0,
    tax: 6.00,
    total: 65.97,
    paymentMethod: 'card',
    paymentStatus: 'paid',
    customerId: '2',
    customerName: 'Jane Smith',
    customerPhone: '+1 234-567-8902',
    cashierId: '1',
    cashierName: 'admin',
    createdAt: '2024-12-10T11:20:00Z',
  },
];

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ pt: 2 }}>{children}</Box>}
    </div>
  );
}

const Customers: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>(sampleCustomers);
  const [salesHistory, setSalesHistory] = useState<Sale[]>(sampleSalesHistory);
  const [openDialog, setOpenDialog] = useState(false);
  const [openHistoryDialog, setOpenHistoryDialog] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [tabValue, setTabValue] = useState(0);
  const [expandedSale, setExpandedSale] = useState<string | null>(null);

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm)
  );

  const totalLoyaltyPoints = customers.reduce((sum, c) => sum + c.loyaltyPoints, 0);
  const totalSpent = customers.reduce((sum, c) => sum + c.totalSpent, 0);
  const averageSpent = customers.length > 0 ? totalSpent / customers.length : 0;

  // Get customer purchase history
  const getCustomerHistory = (customerId: string) => {
    return salesHistory.filter(sale => sale.customerId === customerId);
  };

  // Get customer total spent from history
  const getCustomerTotalSpent = (customerId: string) => {
    const history = getCustomerHistory(customerId);
    return history.reduce((sum, sale) => sum + sale.total, 0);
  };

  // Get customer purchase count
  const getCustomerPurchaseCount = (customerId: string) => {
    return getCustomerHistory(customerId).length;
  };

  const handleViewHistory = (customer: Customer) => {
    setSelectedCustomer(customer);
    setOpenHistoryDialog(true);
  };

  const handleAddCustomer = () => {
    setEditingCustomer(null);
    setOpenDialog(true);
  };

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    setOpenDialog(true);
  };

  const handleDeleteCustomer = (id: string) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      setCustomers(customers.filter(c => c.id !== id));
      toast.success('Customer deleted successfully');
    }
  };

  const handleSaveCustomer = (event: React.FormEvent) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    
    const newCustomer: Customer = {
      id: editingCustomer?.id || Date.now().toString(),
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      loyaltyPoints: parseInt(formData.get('loyaltyPoints') as string) || 0,
      totalSpent: parseFloat(formData.get('totalSpent') as string) || 0,
      lastPurchase: editingCustomer?.lastPurchase || new Date().toISOString().split('T')[0],
      createdAt: editingCustomer?.createdAt || new Date().toISOString().split('T')[0],
    };

    if (editingCustomer) {
      setCustomers(customers.map(c => c.id === editingCustomer.id ? newCustomer : c));
      toast.success('Customer updated successfully');
    } else {
      setCustomers([...customers, newCustomer]);
      toast.success('Customer added successfully');
    }

    setOpenDialog(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handlePrintReceipt = (sale: Sale) => {
    // Generate and print receipt
    const receiptWindow = window.open('', '_blank');
    if (receiptWindow) {
      receiptWindow.document.write(`
        <html>
          <head>
            <title>Receipt ${sale.billNumber}</title>
            <style>
              body { font-family: monospace; padding: 20px; max-width: 300px; margin: 0 auto; }
              .header { text-align: center; margin-bottom: 20px; }
              .items { width: 100%; border-collapse: collapse; margin: 10px 0; }
              .items th, .items td { padding: 5px; text-align: left; border-bottom: 1px solid #ddd; }
              .total { margin-top: 20px; }
              .footer { text-align: center; margin-top: 30px; font-size: 10px; }
            </style>
          </head>
          <body>
            <div class="header">
              <h2>ProPOS</h2>
              <p>Book Store & Dressing Shop</p>
              <p>${sale.billNumber}</p>
              <p>${formatDate(sale.createdAt)}</p>
            </div>
            <table class="items">
              <thead><tr><th>Item</th><th>Qty</th><th>Price</th></tr></thead>
              <tbody>
                ${sale.items.map(item => `
                  <tr>
                    <td>${item.product.name}</td>
                    <td>${item.quantity}</td>
                    <td>$${item.subtotal.toFixed(2)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            <div class="total">
              <p>Subtotal: $${sale.subtotal.toFixed(2)}</p>
              <p>Tax: $${sale.tax.toFixed(2)}</p>
              <p>Discount: $${sale.discount.toFixed(2)}</p>
              <h3>Total: $${sale.total.toFixed(2)}</h3>
              <p>Payment: ${sale.paymentMethod}</p>
            </div>
            <div class="footer">
              <p>Thank you for shopping!</p>
            </div>
          </body>
        </html>
      `);
      receiptWindow.document.close();
      receiptWindow.print();
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" fontWeight="bold">Customers</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddCustomer}
          sx={{ borderRadius: 2 }}
        >
          Add Customer
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography color="textSecondary" gutterBottom>Total Customers</Typography>
                  <Typography variant="h4" fontWeight="bold">{customers.length}</Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#2563eb', width: 56, height: 56 }}>
                  <PersonIcon />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography color="textSecondary" gutterBottom>Loyalty Points</Typography>
                  <Typography variant="h4" fontWeight="bold">{totalLoyaltyPoints}</Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#f59e0b', width: 56, height: 56 }}>
                  <StarIcon />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography color="textSecondary" gutterBottom>Total Sales</Typography>
                  <Typography variant="h4" fontWeight="bold">${totalSpent.toFixed(2)}</Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#10b981', width: 56, height: 56 }}>
                  <TrendingUpIcon />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search and Table */}
      <Paper sx={{ p: 2, borderRadius: 3 }}>
        <TextField
          fullWidth
          placeholder="Search customers by name, email, or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ mb: 2 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Customer</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell align="right">Loyalty Points</TableCell>
                <TableCell align="right">Total Spent</TableCell>
                <TableCell align="center">Purchases</TableCell>
                <TableCell>Last Purchase</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredCustomers
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((customer) => {
                  const purchaseCount = getCustomerPurchaseCount(customer.id);
                  const totalSpentFromHistory = getCustomerTotalSpent(customer.id);
                  return (
                    <TableRow key={customer.id} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Avatar sx={{ mr: 2, bgcolor: '#2563eb' }}>
                            {customer.name.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="body1" fontWeight="500">{customer.name}</Typography>
                            <Typography variant="caption" color="textSecondary">
                              Joined: {new Date(customer.createdAt).toLocaleDateString()}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box>
                          <Typography variant="body2">{customer.email}</Typography>
                          <Typography variant="body2" color="textSecondary">{customer.phone}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell align="right">
                        <Chip
                          label={customer.loyaltyPoints}
                          color="warning"
                          size="small"
                          icon={<StarIcon />}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Typography fontWeight="500">${totalSpentFromHistory.toFixed(2)}</Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={`${purchaseCount} orders`}
                          size="small"
                          variant="outlined"
                          icon={<ShoppingBagIcon />}
                        />
                      </TableCell>
                      <TableCell>
                        {customer.lastPurchase ? new Date(customer.lastPurchase).toLocaleDateString() : '-'}
                      </TableCell>
                      <TableCell align="center">
                        <Tooltip title="View Purchase History">
                          <IconButton size="small" onClick={() => handleViewHistory(customer)} color="info">
                            <HistoryIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit">
                          <IconButton size="small" onClick={() => handleEditCustomer(customer)} color="primary">
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton size="small" onClick={() => handleDeleteCustomer(customer.id)} color="error">
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </TableContainer>
        
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredCustomers.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
        />
      </Paper>

      {/* Customer Purchase History Dialog */}
      <Dialog 
        open={openHistoryDialog} 
        onClose={() => setOpenHistoryDialog(false)} 
        maxWidth="md" 
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, maxHeight: '80vh' } }}
      >
        <DialogTitle sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ bgcolor: '#2563eb' }}>
                <PersonIcon />
              </Avatar>
              <Box>
                <Typography variant="h6">{selectedCustomer?.name}</Typography>
                <Typography variant="body2" color="textSecondary">{selectedCustomer?.phone}</Typography>
              </Box>
            </Box>
            <IconButton onClick={() => setOpenHistoryDialog(false)}>
              <HistoryIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent sx={{ p: 0 }}>
          <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}>
            <Tab label="Purchase History" />
            <Tab label="Statistics" />
          </Tabs>

          <TabPanel value={tabValue} index={0}>
            {selectedCustomer && getCustomerHistory(selectedCustomer.id).length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <ReceiptIcon sx={{ fontSize: 48, color: '#ccc' }} />
                <Typography color="textSecondary">No purchase history found</Typography>
              </Box>
            ) : (
              selectedCustomer && getCustomerHistory(selectedCustomer.id).map((sale) => (
                <Card key={sale.id} sx={{ m: 2, borderRadius: 2 }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                      <Box>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {sale.billNumber}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          {formatDate(sale.createdAt)}
                        </Typography>
                      </Box>
                      <Chip
                        label={`$${sale.total.toFixed(2)}`}
                        color="primary"
                        size="small"
                      />
                    </Box>
                    
                    <Divider sx={{ my: 1 }} />
                    
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Payment:</Typography>
                      <Typography variant="body2" textTransform="capitalize">{sale.paymentMethod}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Cashier:</Typography>
                      <Typography variant="body2">{sale.cashierName}</Typography>
                    </Box>
                    
                    <Button
                      size="small"
                      startIcon={expandedSale === sale.id ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                      onClick={() => setExpandedSale(expandedSale === sale.id ? null : sale.id)}
                      sx={{ mt: 1 }}
                    >
                      {expandedSale === sale.id ? 'Hide Items' : 'Show Items'}
                    </Button>
                    
                    <Collapse in={expandedSale === sale.id}>
                      <Box sx={{ mt: 2 }}>
                        <Table size="small">
                          <TableHead>
                            <TableRow>
                              <TableCell>Item</TableCell>
                              <TableCell align="right">Qty</TableCell>
                              <TableCell align="right">Price</TableCell>
                              <TableCell align="right">Total</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {sale.items.map((item, idx) => (
                              <TableRow key={idx}>
                                <TableCell>{item.product.name}</TableCell>
                                <TableCell align="right">{item.quantity}</TableCell>
                                <TableCell align="right">${item.product.price.toFixed(2)}</TableCell>
                                <TableCell align="right">${item.subtotal.toFixed(2)}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                          <Button
                            size="small"
                            startIcon={<PrintIcon />}
                            onClick={() => handlePrintReceipt(sale)}
                          >
                            Print Receipt
                          </Button>
                        </Box>
                      </Box>
                    </Collapse>
                  </CardContent>
                </Card>
              ))
            )}
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            {selectedCustomer && (
              <Box sx={{ p: 2 }}>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Card sx={{ borderRadius: 2 }}>
                      <CardContent>
                        <Typography color="textSecondary" gutterBottom>Total Purchases</Typography>
                        <Typography variant="h4" fontWeight="bold">
                          {getCustomerPurchaseCount(selectedCustomer.id)}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Card sx={{ borderRadius: 2 }}>
                      <CardContent>
                        <Typography color="textSecondary" gutterBottom>Total Spent</Typography>
                        <Typography variant="h4" fontWeight="bold">
                          ${getCustomerTotalSpent(selectedCustomer.id).toFixed(2)}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Card sx={{ borderRadius: 2 }}>
                      <CardContent>
                        <Typography color="textSecondary" gutterBottom>Average Order Value</Typography>
                        <Typography variant="h4" fontWeight="bold">
                          ${(getCustomerTotalSpent(selectedCustomer.id) / getCustomerPurchaseCount(selectedCustomer.id) || 0).toFixed(2)}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Card sx={{ borderRadius: 2 }}>
                      <CardContent>
                        <Typography color="textSecondary" gutterBottom>Loyalty Points</Typography>
                        <Typography variant="h4" fontWeight="bold">
                          {selectedCustomer.loyaltyPoints}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </Box>
            )}
          </TabPanel>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenHistoryDialog(false)}>Close</Button>
          <Button 
            variant="contained" 
            startIcon={<DownloadIcon />}
            onClick={() => {
              toast.info('Exporting customer data...');
            }}
          >
            Export Data
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add/Edit Customer Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <form onSubmit={handleSaveCustomer}>
          <DialogTitle>
            <Typography variant="h6">{editingCustomer ? 'Edit Customer' : 'Add New Customer'}</Typography>
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  name="name"
                  label="Full Name *"
                  defaultValue={editingCustomer?.name || ''}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  name="phone"
                  label="Phone Number *"
                  defaultValue={editingCustomer?.phone || ''}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  name="email"
                  label="Email"
                  type="email"
                  defaultValue={editingCustomer?.email || ''}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  name="loyaltyPoints"
                  label="Loyalty Points"
                  type="number"
                  defaultValue={editingCustomer?.loyaltyPoints || 0}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  name="address"
                  label="Address"
                  defaultValue={editingCustomer?.address || ''}
                  multiline
                  rows={2}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button type="submit" variant="contained">
              {editingCustomer ? 'Update' : 'Add Customer'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Customers;