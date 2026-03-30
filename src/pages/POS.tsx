import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  Paper,
  TextField,
  Button,
  IconButton,
  Typography,
  Chip,
  InputAdornment,
  Alert,
  Card,
  CardContent,
  CardActions,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Badge,
  Slide,
  Fade,
  CircularProgress,
  Divider,
  Stack,
  Tooltip,
} from "@mui/material";
import {
  Search as SearchIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  QrCodeScanner as ScanIcon,
  Print as PrintIcon,
  Payment as PaymentIcon,
  ShoppingCart as CartIcon,
  PersonAdd as PersonAddIcon,
  Phone as PhoneIcon,
  Receipt as ReceiptIcon,
  CheckCircle as CheckCircleIcon,
  LocalOffer as DiscountIcon,
  Close as CloseIcon,
  Save as SaveIcon,
  CreditCard as CardIcon,
  Payments as CashIcon,
  QrCode as QRCodeIcon,
  Store as StoreIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  LocationOn as LocationIcon,
} from "@mui/icons-material";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  setDiscount,
  setCustomerInfo,
} from "../store/slices/cartSlice";
import { toast } from "react-toastify";
import BarcodeScanner from "../components/BarcodeScanner";
import PaymentDialog from "../components/PaymentDialog";
import { generateReceipt, printReceipt } from "../utils/receiptGenerator";
import {
  products as initialProducts,
  customers as sampleCustomers,
} from "../data/sampleData";
import { Customer, Product, CartItem } from "../types";

// Extended Product type for POS
interface POSProduct extends Product {
  image?: string;
}

const POS: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    items: cart,
    discount,
    customerInfo,
  } = useAppSelector((state) => state.cart);
  const { user } = useAppSelector((state) => state.auth);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | "book" | "clothing"
  >("all");
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [scannerDialogOpen, setScannerDialogOpen] = useState(false);
  const [customerDialogOpen, setCustomerDialogOpen] = useState(false);
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [products, setProducts] = useState<POSProduct[]>(initialProducts);
  const [discountAmount, setDiscountAmount] = useState(discount);
  const [discountType, setDiscountType] = useState<"percentage" | "fixed">(
    "fixed",
  );
  const [customerSearchTerm, setCustomerSearchTerm] = useState("");
  const [customers, setCustomers] = useState<Customer[]>(sampleCustomers);
  const [showCustomerSearch, setShowCustomerSearch] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saleComplete, setSaleComplete] = useState(false);

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.barcode.includes(searchTerm) ||
      (product.author &&
        product.author.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (product.brand &&
        product.brand.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Filter customers
  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(customerSearchTerm.toLowerCase()) ||
      customer.phone.includes(customerSearchTerm) ||
      (customer.email &&
        customer.email
          .toLowerCase()
          .includes(customerSearchTerm.toLowerCase())),
  );

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax - discountAmount;

  const handleAddToCart = (product: POSProduct) => {
    if (product.stock === 0) {
      toast.error(`${product.name} is out of stock!`);
      return;
    }
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart`);
  };

  const handleScan = (barcode: string) => {
    const product = products.find((p) => p.barcode === barcode);
    if (product) {
      handleAddToCart(product);
    } else {
      toast.error("Product not found!");
    }
  };

  const handleApplyDiscount = () => {
    let finalDiscount = discountAmount;
    if (discountType === "percentage" && discountAmount > 100) {
      toast.error("Discount cannot exceed 100%");
      return;
    }
    if (discountType === "percentage") {
      finalDiscount = (subtotal * discountAmount) / 100;
    }
    dispatch(setDiscount(finalDiscount));
    toast.success(
      `Discount applied: ${discountType === "percentage" ? discountAmount + "%" : "$" + discountAmount}`,
    );
  };

  const handleSelectCustomer = (customer: Customer) => {
    setCustomerName(customer.name);
    setCustomerPhone(customer.phone);
    setCustomerEmail(customer.email || "");
    setShowCustomerSearch(false);
    setCustomerSearchTerm("");
    toast.success(`Customer selected: ${customer.name}`);
  };

  const handleSaveCustomer = () => {
    if (!customerPhone) {
      toast.error("Customer phone number is required!");
      return;
    }

    if (!customerName) {
      toast.error("Customer name is required!");
      return;
    }

    dispatch(
      setCustomerInfo({
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
      }),
    );

    // Save to customers list if new
    if (!customers.find((c) => c.phone === customerPhone)) {
      const newCustomer: Customer = {
        id: Date.now().toString(),
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        loyaltyPoints: 0,
        totalSpent: 0,
        createdAt: new Date().toISOString(),
      };
      setCustomers([...customers, newCustomer]);
    }

    setCustomerDialogOpen(false);
    toast.success("Customer information saved");
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error("Cart is empty!");
      return;
    }

    if (!customerPhone && !customerInfo.phone) {
      setCustomerDialogOpen(true);
      return;
    }
    setPaymentDialogOpen(true);
  };

  const handlePaymentComplete = async (
    paymentMethod: string,
    cashReceived?: number,
  ) => {
    setLoading(true);

    // Update product stock
    const updatedProducts = [...products];
    cart.forEach((cartItem) => {
      const productIndex = updatedProducts.findIndex(
        (p) => p.id === cartItem.product.id,
      );
      if (productIndex !== -1) {
        updatedProducts[productIndex] = {
          ...updatedProducts[productIndex],
          stock: updatedProducts[productIndex].stock - cartItem.quantity,
        };
      }
    });
    setProducts(updatedProducts);

    // Update customer total spent
    if (customerPhone || customerInfo.phone) {
      const phone = customerInfo.phone || customerPhone;
      const customerIndex = customers.findIndex((c) => c.phone === phone);
      if (customerIndex !== -1) {
        const updatedCustomers = [...customers];
        updatedCustomers[customerIndex] = {
          ...updatedCustomers[customerIndex],
          totalSpent: updatedCustomers[customerIndex].totalSpent + total,
          loyaltyPoints:
            updatedCustomers[customerIndex].loyaltyPoints +
            Math.floor(total / 10),
          lastPurchase: new Date().toISOString(),
        };
        setCustomers(updatedCustomers);
      }
    }

    const sale = {
      id: Date.now().toString(),
      billNumber: `INV-${new Date().getFullYear()}${(new Date().getMonth() + 1).toString().padStart(2, "0")}${new Date().getDate().toString().padStart(2, "0")}-${Math.floor(Math.random() * 1000)}`,
      items: cart,
      subtotal,
      discount: discountAmount,
      tax,
      total,
      paymentMethod: paymentMethod as any,
      paymentStatus: "paid" as const,
      customerName: customerInfo.name || customerName || "Guest",
      customerEmail: customerInfo.email || customerEmail,
      customerPhone: customerInfo.phone || customerPhone,
      cashierId: user?.id || "1",
      cashierName: user?.username || "Cashier",
      createdAt: new Date().toISOString(),
    };

    // Generate and print receipt
    generateReceipt(sale);

    // Auto-print receipt after short delay
    setTimeout(() => {
      printReceipt(sale);
    }, 500);

    toast.success(`Sale completed! Bill #${sale.billNumber}`);
    toast.info(`Loyalty points earned: ${Math.floor(total / 10)}`);

    dispatch(clearCart());
    setDiscountAmount(0);
    setCustomerPhone("");
    setCustomerName("");
    setCustomerEmail("");
    setSaleComplete(true);
    setPaymentDialogOpen(false);
    setLoading(false);

    // Reset sale complete message after 3 seconds
    setTimeout(() => setSaleComplete(false), 3000);
  };

  const handleClearCart = () => {
    if (
      cart.length > 0 &&
      window.confirm("Are you sure you want to clear the cart?")
    ) {
      dispatch(clearCart());
      toast.info("Cart cleared");
    }
  };

  return (
    <Box
      sx={{
        flexGrow: 1,
        bgcolor: "#f8fafc",
        minHeight: "100vh",
        p: { xs: 1, sm: 2, md: 3 },
      }}
    >
      <Grid container spacing={3}>
        {/* Products Section */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: 2,
                mb: 3,
              }}
            >
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Search by name, barcode, author, or brand..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{ flex: 1 }}
              />
              <Button
                variant="contained"
                startIcon={<ScanIcon />}
                onClick={() => setScannerDialogOpen(true)}
                sx={{ borderRadius: 2, px: 3, whiteSpace: "nowrap" }}
              >
                Scan
              </Button>
            </Box>

            <Box sx={{ display: "flex", gap: 1, mb: 3, flexWrap: "wrap" }}>
              <Chip
                label="All Products"
                onClick={() => setSelectedCategory("all")}
                color={selectedCategory === "all" ? "primary" : "default"}
                sx={{ px: 2, py: 1, fontSize: "0.9rem" }}
              />
              <Chip
                label="📚 Books"
                onClick={() => setSelectedCategory("book")}
                color={selectedCategory === "book" ? "primary" : "default"}
                sx={{ px: 2, py: 1, fontSize: "0.9rem" }}
              />
              <Chip
                label="👕 Clothing"
                onClick={() => setSelectedCategory("clothing")}
                color={selectedCategory === "clothing" ? "primary" : "default"}
                sx={{ px: 2, py: 1, fontSize: "0.9rem" }}
              />
            </Box>

            <Grid container spacing={2}>
              {filteredProducts.map((product) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      transition: "transform 0.2s, box-shadow 0.2s",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: 3,
                      },
                      cursor: "pointer",
                    }}
                    onClick={() => handleAddToCart(product)}
                  >
                    <CardContent>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                        }}
                      >
                        <Typography
                          variant="h6"
                          noWrap
                          sx={{
                            fontWeight: 600,
                            fontSize: { xs: "1rem", sm: "1.1rem" },
                          }}
                        >
                          {product.name}
                        </Typography>
                        {product.stock < 5 && product.stock > 0 && (
                          <Chip
                            label="Low Stock"
                            size="small"
                            color="warning"
                          />
                        )}
                        {product.stock === 0 && (
                          <Chip
                            label="Out of Stock"
                            size="small"
                            color="error"
                          />
                        )}
                      </Box>
                      <Typography
                        color="textSecondary"
                        gutterBottom
                        variant="body2"
                      >
                        {product.category === "book"
                          ? `By ${product.author}`
                          : `${product.brand} • ${product.color} • ${product.size}`}
                      </Typography>
                      <Typography
                        variant="h5"
                        color="primary"
                        sx={{ fontWeight: 700, mt: 1 }}
                      >
                        ${product.price.toFixed(2)}
                      </Typography>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mt: 1,
                        }}
                      >
                        <Chip
                          label={`Stock: ${product.stock}`}
                          size="small"
                          color={
                            product.stock > 10
                              ? "success"
                              : product.stock > 0
                                ? "warning"
                                : "error"
                          }
                        />
                        <Tooltip title="Add to cart">
                          <IconButton
                            color="primary"
                            size="small"
                            disabled={product.stock === 0}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddToCart(product);
                            }}
                          >
                            <AddIcon />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {filteredProducts.length === 0 && (
              <Box sx={{ textAlign: "center", py: 4 }}>
                <Typography color="textSecondary">No products found</Typography>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Cart Section */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <Paper
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              position: "sticky",
              top: 20,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Badge badgeContent={cart.length} color="primary">
                  <CartIcon />
                </Badge>
                <Typography variant="h6">Shopping Cart</Typography>
              </Box>
              {cart.length > 0 && (
                <Button
                  variant="text"
                  color="error"
                  size="small"
                  onClick={handleClearCart}
                >
                  Clear All
                </Button>
              )}
            </Box>

            {/* Customer Info Display */}
            {(customerInfo.phone || customerPhone) && (
              <Alert
                severity="success"
                sx={{ mb: 2, borderRadius: 2 }}
                icon={<PersonIcon />}
              >
                <Typography variant="body2">
                  <strong>Customer:</strong> {customerInfo.name || customerName}
                </Typography>
                <Typography variant="body2">
                  <strong>Phone:</strong> {customerInfo.phone || customerPhone}
                </Typography>
              </Alert>
            )}

            <TableContainer sx={{ maxHeight: 400, overflow: "auto" }}>
              <Table stickyHeader size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Item</TableCell>
                    <TableCell align="right">Price</TableCell>
                    <TableCell align="center">Qty</TableCell>
                    <TableCell align="right">Total</TableCell>
                    <TableCell align="center"></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {cart.map((item) => (
                    <TableRow key={item.product.id}>
                      <TableCell>
                        <Typography
                          variant="body2"
                          noWrap
                          sx={{ maxWidth: 120 }}
                        >
                          {item.product.name}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        ${item.product.price.toFixed(2)}
                      </TableCell>
                      <TableCell align="center">
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <IconButton
                            size="small"
                            onClick={() =>
                              dispatch(
                                updateQuantity({
                                  productId: item.product.id,
                                  quantity: item.quantity - 1,
                                }),
                              )
                            }
                          >
                            <RemoveIcon fontSize="small" />
                          </IconButton>
                          <Typography
                            sx={{ mx: 1, minWidth: 30, textAlign: "center" }}
                          >
                            {item.quantity}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() =>
                              dispatch(
                                updateQuantity({
                                  productId: item.product.id,
                                  quantity: item.quantity + 1,
                                }),
                              )
                            }
                          >
                            <AddIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </TableCell>
                      <TableCell align="right">
                        ${item.subtotal.toFixed(2)}
                      </TableCell>
                      <TableCell align="center">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() =>
                            dispatch(removeFromCart(item.product.id))
                          }
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            {cart.length === 0 && (
              <Alert severity="info" sx={{ mt: 2, borderRadius: 2 }}>
                Cart is empty. Add products to continue.
              </Alert>
            )}

            {/* Discount Section */}
            {cart.length > 0 && (
              <Box sx={{ mt: 2 }}>
                <Box
                  sx={{ display: "flex", gap: 1, alignItems: "center", mb: 2 }}
                >
                  <TextField
                    size="small"
                    label="Discount"
                    type="number"
                    value={discountAmount}
                    onChange={(e) => setDiscountAmount(Number(e.target.value))}
                    sx={{ width: 120 }}
                    InputProps={{
                      startAdornment:
                        discountType === "fixed" ? (
                          <InputAdornment position="start">$</InputAdornment>
                        ) : null,
                      endAdornment:
                        discountType === "percentage" ? (
                          <InputAdornment position="end">%</InputAdornment>
                        ) : null,
                    }}
                  />
                  <FormControl size="small" sx={{ minWidth: 100 }}>
                    <Select
                      value={discountType}
                      onChange={(e) =>
                        setDiscountType(
                          e.target.value as "percentage" | "fixed",
                        )
                      }
                    >
                      <MenuItem value="fixed">Fixed ($)</MenuItem>
                      <MenuItem value="percentage">Percentage (%)</MenuItem>
                    </Select>
                  </FormControl>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<DiscountIcon />}
                    onClick={handleApplyDiscount}
                  >
                    Apply
                  </Button>
                </Box>
              </Box>
            )}

            {/* Totals */}
            <Box
              sx={{
                mt: 2,
                pt: 2,
                borderTop: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
              >
                <Typography>Subtotal:</Typography>
                <Typography>${subtotal.toFixed(2)}</Typography>
              </Box>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
              >
                <Typography>Tax (10%):</Typography>
                <Typography>${tax.toFixed(2)}</Typography>
              </Box>
              {discountAmount > 0 && (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 1,
                  }}
                >
                  <Typography color="error">Discount:</Typography>
                  <Typography color="error">
                    -$
                    {(discountType === "percentage"
                      ? (subtotal * discountAmount) / 100
                      : discountAmount
                    ).toFixed(2)}
                  </Typography>
                </Box>
              )}
              <Divider sx={{ my: 1 }} />
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
              >
                <Typography variant="h6">Total:</Typography>
                <Typography variant="h6" color="primary" fontWeight="bold">
                  ${total.toFixed(2)}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  flexDirection: { xs: "column", sm: "row" },
                }}
              >
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<PersonAddIcon />}
                  onClick={() => setCustomerDialogOpen(true)}
                  disabled={cart.length === 0}
                >
                  Add Customer
                </Button>
                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  size="large"
                  startIcon={<PaymentIcon />}
                  onClick={handleCheckout}
                  disabled={cart.length === 0 || loading}
                  sx={{ borderRadius: 2 }}
                >
                  {loading ? <CircularProgress size={24} /> : "Checkout"}
                </Button>
              </Box>
            </Box>

            {saleComplete && (
              <Fade in={saleComplete}>
                <Alert
                  severity="success"
                  icon={<CheckCircleIcon />}
                  sx={{ mt: 2, borderRadius: 2 }}
                >
                  Sale completed successfully! Receipt printed.
                </Alert>
              </Fade>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Barcode Scanner Dialog */}
      <BarcodeScanner
        open={scannerDialogOpen}
        onClose={() => setScannerDialogOpen(false)}
        onScan={handleScan}
      />

      {/* Customer Information Dialog */}
      <Dialog
        open={customerDialogOpen}
        onClose={() => setCustomerDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h6">Customer Information</Typography>
          <IconButton onClick={() => setCustomerDialogOpen(false)} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 2, borderRadius: 2 }}>
            Customer phone number is required for billing
          </Alert>

          {/* Search Existing Customer */}
          <Box sx={{ mb: 2 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search existing customer by name or phone..."
              value={customerSearchTerm}
              onChange={(e) => {
                setCustomerSearchTerm(e.target.value);
                setShowCustomerSearch(true);
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {showCustomerSearch &&
            customerSearchTerm &&
            filteredCustomers.length > 0 && (
              <Box sx={{ mb: 2, maxHeight: 200, overflow: "auto" }}>
                {filteredCustomers.slice(0, 5).map((customer) => (
                  <Card
                    key={customer.id}
                    sx={{
                      mb: 1,
                      cursor: "pointer",
                      "&:hover": { bgcolor: "action.hover" },
                    }}
                    onClick={() => handleSelectCustomer(customer)}
                  >
                    <CardContent sx={{ py: 1, "&:last-child": { pb: 1 } }}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Box>
                          <Typography variant="body2" fontWeight="bold">
                            {customer.name}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {customer.phone}
                          </Typography>
                        </Box>
                        <Chip
                          label={`${customer.loyaltyPoints} pts`}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            )}

          <Divider sx={{ my: 2 }}>OR Add New Customer</Divider>

          <TextField
            fullWidth
            label="Full Name *"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            margin="normal"
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            label="Phone Number *"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            margin="normal"
            required
            type="tel"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PhoneIcon />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            label="Email (Optional)"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            margin="normal"
            type="email"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon />
                </InputAdornment>
              ),
            }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setCustomerDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSaveCustomer}
            startIcon={<SaveIcon />}
          >
            Save Customer
          </Button>
        </DialogActions>
      </Dialog>

      {/* Payment Dialog */}
      <PaymentDialog
        open={paymentDialogOpen}
        onClose={() => setPaymentDialogOpen(false)}
        total={total}
        subtotal={subtotal}
        tax={tax}
        discount={discountAmount}
        cart={cart}
        customerInfo={{
          name: customerInfo.name || customerName,
          phone: customerInfo.phone || customerPhone,
          email: customerInfo.email || customerEmail,
        }}
        onConfirm={handlePaymentComplete}
      />
    </Box>
  );
};

export default POS;
