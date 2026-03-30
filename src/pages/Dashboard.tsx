import React from "react";
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  LinearProgress,
} from "@mui/material";
import {
  TrendingUp as TrendingUpIcon,
  ShoppingCart as CartIcon,
  AttachMoney as MoneyIcon,
  Inventory as InventoryIcon,
  MoreVert as MoreVertIcon,
  Receipt as ReceiptIcon,
  People as PeopleIcon,
} from "@mui/icons-material";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Define types
interface SalesData {
  name: string;
  sales: number;
}

interface CategoryData {
  name: string;
  value: number;
}

interface RecentSale {
  id: number;
  customer: string;
  amount: number;
  time: string;
  items: number;
}

interface LowStockItem {
  id: number;
  name: string;
  stock: number;
  threshold: number;
}

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  trend?: string;
}

// StatCard Component
const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  color,
  trend,
}) => (
  <Card>
    <CardContent>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box>
          <Typography color="textSecondary" gutterBottom variant="body2">
            {title}
          </Typography>
          <Typography variant="h4" component="div">
            {value}
          </Typography>
          {trend && (
            <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
              <TrendingUpIcon sx={{ color: "success.main", fontSize: 16 }} />
              <Typography
                variant="caption"
                color="success.main"
                sx={{ ml: 0.5 }}
              >
                {trend}
              </Typography>
            </Box>
          )}
        </Box>
        <Avatar sx={{ bgcolor: color, width: 56, height: 56 }}>{icon}</Avatar>
      </Box>
    </CardContent>
  </Card>
);

const Dashboard: React.FC = () => {
  // Sample data - replace with actual API data
  const stats = {
    todaySales: 350000,
    todayOrders: 24,
    totalProducts: 156,
    lowStock: 8,
    totalCustomers: 89,
    averageOrder: 14583,
  };

  const salesData: SalesData[] = [
    { name: "Mon", sales: 4000 },
    { name: "Tue", sales: 3000 },
    { name: "Wed", sales: 5000 },
    { name: "Thu", sales: 2780 },
    { name: "Fri", sales: 6890 },
    { name: "Sat", sales: 8390 },
    { name: "Sun", sales: 7390 },
  ];

  const categoryData: CategoryData[] = [
    { name: "Books", value: 45 },
    { name: "Clothing", value: 55 },
  ];

  const COLORS = ["#0088FE", "#00C49F"];

  const recentSales: RecentSale[] = [
    { id: 1, customer: "Ali Ahmed", amount: 12877, time: "10:30 AM", items: 3 },
    { id: 2, customer: "Sara Khan", amount: 5597, time: "10:15 AM", items: 5 },
    {
      id: 3,
      customer: "Bilal Ahmed",
      amount: 13997,
      time: "09:45 AM",
      items: 2,
    },
    {
      id: 4,
      customer: "Fatima Raza",
      amount: 35000,
      time: "09:30 AM",
      items: 7,
    },
    {
      id: 5,
      customer: "Usman Chaudhry",
      amount: 18900,
      time: "09:00 AM",
      items: 4,
    },
  ];

  const lowStockItems: LowStockItem[] = [
    { id: 1, name: "Clean Code", stock: 3, threshold: 10 },
    { id: 2, name: "Classic T-Shirt", stock: 2, threshold: 15 },
    { id: 3, name: "Design Patterns", stock: 1, threshold: 8 },
    { id: 4, name: "Jeans", stock: 4, threshold: 12 },
  ];

  // Format PKR currency
  const formatPKR = (amount: number): string => {
    return `Rs ${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
  };

  // Custom label for Pie chart
  const renderPieLabel = (props: any) => {
    const { name, value } = props;
    return `${name}: ${value}%`;
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard / ڈیش بورڈ
      </Typography>

      <Grid container spacing={3}>
        {/* Stats Cards */}
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <StatCard
            title="Today's Sales / آج کی فروخت"
            value={formatPKR(stats.todaySales)}
            icon={<MoneyIcon />}
            color="#4caf50"
            trend="+15% vs yesterday"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <StatCard
            title="Today's Orders / آج کے آرڈرز"
            value={stats.todayOrders}
            icon={<CartIcon />}
            color="#2196f3"
            trend="+5% vs yesterday"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <StatCard
            title="Total Products / کل مصنوعات"
            value={stats.totalProducts}
            icon={<InventoryIcon />}
            color="#ff9800"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <StatCard
            title="Low Stock Alert / کم اسٹاک"
            value={stats.lowStock}
            icon={<ReceiptIcon />}
            color="#f44336"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <StatCard
            title="Total Customers / کل گاہک"
            value={stats.totalCustomers}
            icon={<PeopleIcon />}
            color="#9c27b0"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <StatCard
            title="Average Order / اوسط آرڈر"
            value={formatPKR(stats.averageOrder)}
            icon={<TrendingUpIcon />}
            color="#00bcd4"
          />
        </Grid>

        {/* Sales Chart */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper sx={{ p: 2 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography variant="h6">Sales Overview / فروخت کا جائزہ</Typography>
              <IconButton size="small">
                <MoreVertIcon />
              </IconButton>
            </Box>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#8884d8"
                  fill="#8884d8"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Category Distribution */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Sales by Category / زمرہ جات
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={renderPieLabel}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Recent Sales */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Recent Sales / حالیہ فروخت
            </Typography>
            <List>
              {recentSales.map((sale) => (
                <ListItem
                  key={sale.id}
                  secondaryAction={
                    <Chip
                      label={formatPKR(sale.amount)}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  }
                >
                  <ListItemAvatar>
                    <Avatar>
                      <ReceiptIcon />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={sale.customer}
                    secondary={`${sale.time} • ${sale.items} items`}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Low Stock Alerts */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom color="error">
              Low Stock Alerts / کم اسٹاک الرٹس
            </Typography>
            <List>
              {lowStockItems.map((item) => (
                <ListItem key={item.id}>
                  <ListItemText
                    primary={item.name}
                    secondary={`Stock: ${item.stock} (Min: ${item.threshold})`}
                  />
                  <Box sx={{ width: "30%", ml: 2 }}>
                    <LinearProgress
                      variant="determinate"
                      value={(item.stock / item.threshold) * 100}
                      color="error"
                    />
                  </Box>
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;