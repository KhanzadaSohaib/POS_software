import React, { useState } from "react";
import {
  Box,
  Button,
  Paper,
  Typography,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Grid,
  Chip,
  Alert,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  FormControl,
  InputLabel,
  Select,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  GetApp as ExportIcon,
  Warning as WarningIcon,
} from "@mui/icons-material";
import { toast } from "react-toastify";

interface Product {
  id: string;
  barcode: string;
  name: string;
  category: "book" | "clothing";
  price: number;
  stock: number;
  description?: string;
  author?: string;
  isbn?: string;
  publisher?: string;
  pages?: number;
  genre?: string;
  size?: string;
  color?: string;
  brand?: string;
  material?: string;
  gender?: "men" | "women" | "unisex" | "kids";
}

// Sample data
const sampleProducts: Product[] = [
  {
    id: "1",
    barcode: "9780132350884",
    name: "Clean Code",
    category: "book",
    price: 45.99,
    stock: 10,
    author: "Robert C. Martin",
    isbn: "9780132350884",
    publisher: "Prentice Hall",
    pages: 464,
    genre: "Programming",
  },
  {
    id: "2",
    barcode: "9780201633610",
    name: "Design Patterns",
    category: "book",
    price: 55.99,
    stock: 5,
    author: "Gang of Four",
    isbn: "9780201633610",
    publisher: "Addison-Wesley",
    pages: 395,
    genre: "Programming",
  },
  {
    id: "3",
    barcode: "CLT001",
    name: "Classic T-Shirt",
    category: "clothing",
    price: 19.99,
    stock: 20,
    size: "M",
    color: "Black",
    brand: "Nike",
    material: "Cotton",
    gender: "unisex",
  },
  {
    id: "4",
    barcode: "CLT002",
    name: "Jeans",
    category: "clothing",
    price: 49.99,
    stock: 15,
    size: "32",
    color: "Blue",
    brand: "Levi's",
    material: "Denim",
    gender: "men",
  },
];

const Inventory: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [category, setCategory] = useState<"book" | "clothing">("book");
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | "book" | "clothing"
  >("all");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.barcode.includes(searchTerm) ||
      product.author?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" || product.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const lowStockCount = products.filter((p) => p.stock < 10).length;

  const handleAddProduct = () => {
    setEditingProduct(null);
    setCategory("book");
    setOpenDialog(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setCategory(product.category);
    setOpenDialog(true);
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
      toast.success("Product deleted successfully");
    }
  };

  const handleSaveProduct = (event: React.FormEvent) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);

    const newProduct: any = {
      id: editingProduct?.id || Date.now().toString(),
      barcode: formData.get("barcode") as string,
      name: formData.get("name") as string,
      category: category,
      price: parseFloat(formData.get("price") as string),
      stock: parseInt(formData.get("stock") as string),
    };

    if (category === "book") {
      newProduct.author = formData.get("author") as string;
      newProduct.isbn = formData.get("isbn") as string;
      newProduct.publisher = formData.get("publisher") as string;
      newProduct.pages = parseInt(formData.get("pages") as string);
      newProduct.genre = formData.get("genre") as string;
    } else {
      newProduct.size = formData.get("size") as string;
      newProduct.color = formData.get("color") as string;
      newProduct.brand = formData.get("brand") as string;
      newProduct.material = formData.get("material") as string;
      newProduct.gender = formData.get("gender") as string;
    }

    if (editingProduct) {
      setProducts(
        products.map((p) => (p.id === editingProduct.id ? newProduct : p)),
      );
      toast.success("Product updated successfully");
    } else {
      setProducts([...products, newProduct]);
      toast.success("Product added successfully");
    }

    setOpenDialog(false);
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4">Inventory Management</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddProduct}
        >
          Add Product
        </Button>
      </Box>

      {lowStockCount > 0 && (
        <Alert severity="warning" icon={<WarningIcon />} sx={{ mb: 3 }}>
          {lowStockCount} product(s) have low stock (less than 10 units)
        </Alert>
      )}

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              placeholder="Search by name, barcode, author, brand..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={categoryFilter}
                label="Category"
                onChange={(e) => setCategoryFilter(e.target.value as any)}
              >
                <MenuItem value="all">All Categories</MenuItem>
                <MenuItem value="book">Books</MenuItem>
                <MenuItem value="clothing">Clothing</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<ExportIcon />}
              onClick={() => {
                // Export functionality
                toast.info("Exporting inventory...");
              }}
            >
              Export
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Barcode</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Category</TableCell>
                <TableCell align="right">Price</TableCell>
                <TableCell align="right">Stock</TableCell>
                <TableCell>Details</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredProducts
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((product) => (
                  <TableRow key={product.id} hover>
                    <TableCell>{product.barcode}</TableCell>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>
                      <Chip
                        label={product.category}
                        size="small"
                        color={product.category === "book" ? "info" : "success"}
                      />
                    </TableCell>
                    <TableCell align="right">
                      ${product.price.toFixed(2)}
                    </TableCell>
                    <TableCell align="right">
                      <Chip
                        label={product.stock}
                        size="small"
                        color={
                          product.stock > 10
                            ? "success"
                            : product.stock > 0
                              ? "warning"
                              : "error"
                        }
                      />
                    </TableCell>
                    <TableCell>
                      {product.category === "book" ? (
                        <Typography variant="caption">
                          {product.author} | {product.genre}
                        </Typography>
                      ) : (
                        <Typography variant="caption">
                          {product.size} | {product.color} | {product.brand}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell align="center">
                      <IconButton
                        size="small"
                        onClick={() => handleEditProduct(product)}
                        color="primary"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleDeleteProduct(product.id)}
                        color="error"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredProducts.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
        />
      </Paper>

      {/* Add/Edit Product Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <form onSubmit={handleSaveProduct}>
          <DialogTitle>
            {editingProduct ? "Edit Product" : "Add New Product"}
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  name="barcode"
                  label="Barcode"
                  defaultValue={editingProduct?.barcode || ""}
                  required
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  name="name"
                  label="Product Name"
                  defaultValue={editingProduct?.name || ""}
                  required
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Category</InputLabel>
                  <Select
                    value={category}
                    label="Category"
                    onChange={(e) =>
                      setCategory(e.target.value as "book" | "clothing")
                    }
                  >
                    <MenuItem value="book">Book</MenuItem>
                    <MenuItem value="clothing">Clothing</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  name="price"
                  label="Price"
                  type="number"
                  defaultValue={editingProduct?.price || ""}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">$</InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  name="stock"
                  label="Stock"
                  type="number"
                  defaultValue={editingProduct?.stock || ""}
                  required
                />
              </Grid>

              {/* Category specific fields */}
              {category === "book" ? (
                <>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      name="author"
                      label="Author"
                      defaultValue={editingProduct?.author || ""}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      name="isbn"
                      label="ISBN"
                      defaultValue={editingProduct?.isbn || ""}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      name="publisher"
                      label="Publisher"
                      defaultValue={editingProduct?.publisher || ""}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      name="pages"
                      label="Pages"
                      type="number"
                      defaultValue={editingProduct?.pages || ""}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      name="genre"
                      label="Genre"
                      defaultValue={editingProduct?.genre || ""}
                    />
                  </Grid>
                </>
              ) : (
                <>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      name="size"
                      label="Size"
                      defaultValue={editingProduct?.size || ""}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      name="color"
                      label="Color"
                      defaultValue={editingProduct?.color || ""}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      name="brand"
                      label="Brand"
                      defaultValue={editingProduct?.brand || ""}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      name="material"
                      label="Material"
                      defaultValue={editingProduct?.material || ""}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <FormControl fullWidth>
                      <InputLabel>Gender</InputLabel>
                      <Select
                        name="gender"
                        label="Gender"
                        defaultValue={editingProduct?.gender || "unisex"}
                      >
                        <MenuItem value="men">Men</MenuItem>
                        <MenuItem value="women">Women</MenuItem>
                        <MenuItem value="unisex">Unisex</MenuItem>
                        <MenuItem value="kids">Kids</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </>
              )}
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button type="submit" variant="contained">
              {editingProduct ? "Update" : "Add"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Inventory;
