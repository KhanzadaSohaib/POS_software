import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  Typography,
  Button,
  Alert,
  CircularProgress,
  IconButton,
} from "@mui/material";
import {
  Close as CloseIcon,
  QrCodeScanner as ScannerIcon,
} from "@mui/icons-material";
import { toast } from "react-toastify";

interface BarcodeScannerProps {
  open: boolean;
  onClose: () => void;
  onScan: (barcode: string) => void;
}

declare global {
  interface Window {
    Quagga: any;
  }
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({
  open,
  onClose,
  onScan,
}) => {
  const scannerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasCamera, setHasCamera] = useState(true);
  const [manualBarcode, setManualBarcode] = useState("");

  const initializeScanner = useCallback(() => {
    if (!window.Quagga || !scannerRef.current) return;

    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        stream.getTracks().forEach((track) => track.stop());
        setHasCamera(true);
        setError(null);

        window.Quagga.init(
          {
            inputStream: {
              name: "Live",
              type: "LiveStream",
              target: scannerRef.current,
              constraints: {
                width: 640,
                height: 480,
                facingMode: "environment",
              },
            },
            decoder: {
              readers: [
                "code_128_reader",
                "ean_reader",
                "ean_8_reader",
                "code_39_reader",
                "codabar_reader",
                "upc_reader",
                "upc_e_reader",
              ],
            },
            locate: true,
          },
          (err: any) => {
            if (err) {
              setError(
                "Failed to initialize camera. Please check permissions.",
              );
              setLoading(false);
              return;
            }
            setLoading(false);
            window.Quagga.start();
          },
        );

        window.Quagga.onDetected((data: any) => {
          if (data && data.codeResult) {
            const barcode = data.codeResult.code;
            onScan(barcode);
            window.Quagga.stop();
            onClose();
            toast.success(`Scanned: ${barcode}`);
          }
        });
      })
      .catch((err) => {
        setHasCamera(false);
        setError("No camera detected or access denied");
        setLoading(false);
      });
  }, [onScan, onClose]);

  useEffect(() => {
    if (open && scannerRef.current && !window.Quagga) {
      const script = document.createElement("script");
      script.src =
        "https://cdn.jsdelivr.net/npm/quagga@0.12.1/dist/quagga.min.js";
      script.async = true;

      script.onload = () => {
        initializeScanner();
      };

      script.onerror = () => {
        setError("Failed to load scanner library");
        setLoading(false);
      };

      document.body.appendChild(script);

      return () => {
        if (window.Quagga) {
          try {
            window.Quagga.stop();
          } catch (e) {}
        }
        document.body.removeChild(script);
      };
    } else if (open && window.Quagga) {
      initializeScanner();
    }
  }, [open, initializeScanner]);

  const handleManualSubmit = () => {
    if (manualBarcode.trim()) {
      onScan(manualBarcode.trim());
      onClose();
      setManualBarcode("");
    } else {
      toast.error("Please enter a barcode");
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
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
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <ScannerIcon color="primary" />
          <Typography variant="h6">Scan Barcode</Typography>
        </Box>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        {loading && (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <CircularProgress size={48} />
            <Typography sx={{ mt: 2 }}>Initializing camera...</Typography>
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box
          ref={scannerRef}
          sx={{
            width: "100%",
            height: 300,
            backgroundColor: "#000",
            position: "relative",
            overflow: "hidden",
            borderRadius: 2,
            display: hasCamera && !error && !loading ? "block" : "none",
          }}
        />

        {(!hasCamera || error) && !loading && (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <Typography color="textSecondary" gutterBottom>
              Camera not available
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Enter barcode manually:
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <input
                type="text"
                value={manualBarcode}
                onChange={(e) => setManualBarcode(e.target.value)}
                placeholder="Enter barcode number"
                style={{
                  flex: 1,
                  padding: "10px",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  fontSize: "16px",
                }}
                onKeyPress={(e) => e.key === "Enter" && handleManualSubmit()}
              />
              <Button variant="contained" onClick={handleManualSubmit}>
                Add
              </Button>
            </Box>
          </Box>
        )}

        {hasCamera && !error && !loading && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="textSecondary" align="center">
              Position the barcode in front of the camera
            </Typography>
            <Box
              sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 2 }}
            >
              <Button
                variant="outlined"
                onClick={() => {
                  setManualBarcode("");
                  setError("Manual entry mode");
                }}
              >
                Manual Entry
              </Button>
            </Box>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BarcodeScanner;
