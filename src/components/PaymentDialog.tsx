import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography,
  Box,
  Divider,
  Paper,
  Grid,
  Chip,
  IconButton,
  InputAdornment,
  Alert,
} from "@mui/material";
import {
  Close as CloseIcon,
  CreditCard as CardIcon,
  AttachMoney as CashIcon,
  QrCode as QRCodeIcon,
  Receipt as ReceiptIcon,
} from "@mui/icons-material";
import { CartItem } from "../types";

interface PaymentDialogProps {
  open: boolean;
  onClose: () => void;
  total: number;
  subtotal: number;
  tax: number;
  discount: number;
  cart: CartItem[];
  customerInfo: {
    name: string;
    phone: string;
    email?: string;
  };
  onConfirm: (paymentMethod: string, cashReceived?: number) => void;
}

const PaymentDialog: React.FC<PaymentDialogProps> = ({
  open,
  onClose,
  total,
  subtotal,
  tax,
  discount,
  cart,
  customerInfo,
  onConfirm,
}) => {
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [cashReceived, setCashReceived] = useState(total);
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

  const change = cashReceived - total;
  const isCashValid = cashReceived >= total;

  const handleConfirm = () => {
    if (paymentMethod === "cash" && isCashValid) {
      onConfirm(paymentMethod, cashReceived);
    } else if (paymentMethod === "card" && cardNumber.length === 16) {
      onConfirm(paymentMethod);
    } else {
      onConfirm(paymentMethod);
    }
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(" ");
    } else {
      return value;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return v.substring(0, 2) + (v.length > 2 ? "/" + v.substring(2, 4) : "");
    }
    return v;
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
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
        <Typography variant="h5" fontWeight="bold">
          Complete Payment
        </Typography>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Grid container spacing={3}>
          {/* Left side - Payment Details */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="subtitle1" gutterBottom fontWeight="bold">
              Customer Information
            </Typography>
            <Box sx={{ mb: 3, p: 2, bgcolor: "#f5f5f5", borderRadius: 2 }}>
              <Typography variant="body2">
                <strong>Name:</strong> {customerInfo.name || "Guest"}
              </Typography>
              <Typography variant="body2">
                <strong>Phone:</strong> {customerInfo.phone || "Not provided"}
              </Typography>
              {customerInfo.email && (
                <Typography variant="body2">
                  <strong>Email:</strong> {customerInfo.email}
                </Typography>
              )}
            </Box>

            <Typography variant="subtitle1" gutterBottom fontWeight="bold">
              Payment Method
            </Typography>
            <FormControl component="fieldset" sx={{ mb: 3, width: "100%" }}>
              <RadioGroup
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <Paper variant="outlined" sx={{ mb: 1, p: 1 }}>
                  <FormControlLabel
                    value="cash"
                    control={<Radio />}
                    label={
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <CashIcon color="success" />
                        <span>Cash</span>
                      </Box>
                    }
                  />
                </Paper>
                <Paper variant="outlined" sx={{ mb: 1, p: 1 }}>
                  <FormControlLabel
                    value="card"
                    control={<Radio />}
                    label={
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <CardIcon color="primary" />
                        <span>Credit/Debit Card</span>
                      </Box>
                    }
                  />
                </Paper>
                <Paper variant="outlined" sx={{ mb: 1, p: 1 }}>
                  <FormControlLabel
                    value="mobile_payment"
                    control={<Radio />}
                    label={
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <QRCodeIcon color="secondary" />
                        <span>Mobile Payment (QR Code)</span>
                      </Box>
                    }
                  />
                </Paper>
              </RadioGroup>
            </FormControl>

            {paymentMethod === "cash" && (
              <Box>
                <TextField
                  fullWidth
                  label="Cash Received"
                  type="number"
                  value={cashReceived}
                  onChange={(e) => setCashReceived(Number(e.target.value))}
                  sx={{ mb: 2 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">$</InputAdornment>
                    ),
                  }}
                />
                {cashReceived >= total ? (
                  <Alert severity="success" sx={{ borderRadius: 2 }}>
                    <Typography variant="h6">
                      Change: ${change.toFixed(2)}
                    </Typography>
                  </Alert>
                ) : (
                  <Alert severity="error" sx={{ borderRadius: 2 }}>
                    <Typography>
                      Insufficient amount. Need: $
                      {(total - cashReceived).toFixed(2)} more
                    </Typography>
                  </Alert>
                )}
              </Box>
            )}

            {paymentMethod === "card" && (
              <Box>
                <TextField
                  fullWidth
                  label="Card Number"
                  value={cardNumber}
                  onChange={(e) =>
                    setCardNumber(formatCardNumber(e.target.value))
                  }
                  placeholder="**** **** **** ****"
                  sx={{ mb: 2 }}
                  inputProps={{ maxLength: 19 }}
                />
                <TextField
                  fullWidth
                  label="Card Holder Name"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                  sx={{ mb: 2 }}
                />
                <Grid container spacing={2}>
                  <Grid size={{ xs: 6 }}>
                    <TextField
                      fullWidth
                      label="Expiry Date"
                      value={expiryDate}
                      onChange={(e) =>
                        setExpiryDate(formatExpiryDate(e.target.value))
                      }
                      placeholder="MM/YY"
                      inputProps={{ maxLength: 5 }}
                    />
                  </Grid>
                  <Grid size={{ xs: 6 }}>
                    <TextField
                      fullWidth
                      label="CVV"
                      type="password"
                      value={cvv}
                      onChange={(e) =>
                        setCvv(e.target.value.replace(/\D/g, ""))
                      }
                      inputProps={{ maxLength: 3 }}
                    />
                  </Grid>
                </Grid>
              </Box>
            )}

            {paymentMethod === "mobile_payment" && (
              <Box sx={{ textAlign: "center", py: 2 }}>
                <Alert severity="info" sx={{ mb: 2 }}>
                  Scan QR code with your mobile payment app
                </Alert>
                <Paper
                  sx={{
                    width: 200,
                    height: 200,
                    mx: "auto",
                    my: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "2px dashed #ccc",
                    bgcolor: "#f9f9f9",
                  }}
                >
                  <Box sx={{ textAlign: "center" }}>
                    <QRCodeIcon sx={{ fontSize: 60, color: "#666" }} />
                    <Typography
                      variant="caption"
                      display="block"
                      color="textSecondary"
                    >
                      ${total.toFixed(2)}
                    </Typography>
                  </Box>
                </Paper>
                <Typography variant="caption" color="textSecondary">
                  PayPal, Google Pay, Apple Pay, and more accepted
                </Typography>
              </Box>
            )}
          </Grid>

          {/* Right side - Order Summary */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Order Summary
              </Typography>

              <Box sx={{ maxHeight: 300, overflow: "auto", mb: 2 }}>
                {cart.map((item) => (
                  <Box key={item.product.id} sx={{ mb: 2 }}>
                    <Box
                      sx={{ display: "flex", justifyContent: "space-between" }}
                    >
                      <Typography
                        variant="body2"
                        noWrap
                        sx={{ maxWidth: "60%" }}
                      >
                        {item.product.name}
                      </Typography>
                      <Typography variant="body2" fontWeight="bold">
                        ${item.subtotal.toFixed(2)}
                      </Typography>
                    </Box>
                    <Typography variant="caption" color="textSecondary">
                      Qty: {item.quantity} x ${item.product.price.toFixed(2)}
                    </Typography>
                    {item.product.category === "book" &&
                      item.product.author && (
                        <Typography
                          variant="caption"
                          color="textSecondary"
                          display="block"
                        >
                          By: {item.product.author}
                        </Typography>
                      )}
                    <Divider sx={{ mt: 1 }} />
                  </Box>
                ))}
              </Box>

              <Box sx={{ mt: 2 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 1,
                  }}
                >
                  <Typography>Subtotal:</Typography>
                  <Typography>${subtotal.toFixed(2)}</Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 1,
                  }}
                >
                  <Typography>Tax (10%):</Typography>
                  <Typography>${tax.toFixed(2)}</Typography>
                </Box>
                {discount > 0 && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 1,
                    }}
                  >
                    <Typography color="error">Discount:</Typography>
                    <Typography color="error">
                      -${discount.toFixed(2)}
                    </Typography>
                  </Box>
                )}
                <Divider sx={{ my: 1 }} />
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography variant="h6">Total:</Typography>
                  <Typography variant="h6" color="primary" fontWeight="bold">
                    ${total.toFixed(2)}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  mt: 2,
                  pt: 2,
                  borderTop: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Chip
                  icon={<ReceiptIcon />}
                  label={`Payment: ${paymentMethod.replace("_", " ").toUpperCase()}`}
                  color="primary"
                  size="small"
                />
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} variant="outlined">
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleConfirm}
          disabled={
            (paymentMethod === "cash" && !isCashValid) ||
            (paymentMethod === "card" &&
              (cardNumber.length < 16 || !cardHolder || !expiryDate || !cvv))
          }
          sx={{ borderRadius: 2, px: 4 }}
        >
          Confirm Payment
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PaymentDialog;
