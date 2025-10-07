import React, { useEffect, useState } from "react";
import {
  Container,
  Paper,
  Typography,
  CircularProgress,
  Alert,
  TextField,
  Button,
  Grid,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { LocalizationProvider, DateTimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [transactions, setTransactions] = useState([]);
  const [allTransactions, setAllTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState({
    merchant_id: "",
    amount_trx_id: "",
    partner_reference_number: "",
    reference_number: "",
    status: "",
    amount: "",
    transaction_date: "",
    paid_date: "",
  });

  const navigate = useNavigate();


  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) navigate("/");
    else fetchTransactions();
  }, []);

  const formatDate = (isoString) => {
    if (!isoString) return "";
    const d = new Date(isoString);
    return d.toLocaleString("id-ID", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  const fetchTransactions = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:8080/api/v1/transactions", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Transaksi Tidak Ditemukan");
      const data = await res.json();
      const dataWithId = data.map((item, index) => ({
        id: index + 1,
        ...item,
        transaction_date: formatDate(item.transaction_date),
        paid_date: formatDate(item.paid_date),
      }));
      setTransactions(dataWithId);
      setAllTransactions(dataWithId);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };


  const handleFilter = (e) => {
    e.preventDefault();
    const filtered = allTransactions.filter((t) => {
      return (
        (!filter.merchant_id ||
          t.merchant_id
            .toLowerCase()
            .includes(filter.merchant_id.toLowerCase())) &&
        (!filter.amount_trx_id ||
          t.amount_trx_id.toLowerCase().includes(filter.amount_trx_id.toLowerCase())) &&
        (!filter.partner_reference_number ||
          t.partner_reference_number
            .toLowerCase()
            .includes(filter.partner_reference_number.toLowerCase())) &&
        (!filter.reference_number ||
          t.reference_number
            .toLowerCase()
            .includes(filter.reference_number.toLowerCase())) &&
        (!filter.status ||
          t.status.toLowerCase().includes(filter.status.toLowerCase())) &&
        (!filter.amount || t.amount.toString().includes(filter.amount))
      );
    });
    setTransactions(filtered);
  };

  const handleReset = () => { 
    setFilter({
      merchant_id: "",
      amount_trx_id: "",
      partner_reference_number: "",
      reference_number: "",
      status: "",
      amount: "",
      transaction_date: "",
      paid_date: "",
    });
    setTransactions(allTransactions);
  };

  const columns = [
    { field: "merchant_id", headerName: "Merchant ID", width: 150 },
    { field: "amount_trx_id", headerName: "Trx ID", width: 150 },
    { field: "partner_reference_number", headerName: "Partner Ref No", width: 200 },
    { field: "reference_number", headerName: "Reference No", width: 150 },
    {
      field: "status",
      headerName: "Status",
      width: 150,
      renderCell: (params) => (
        <span
          style={{
            color:
              params.value === "SUCCESS"
                ? "green"
                : params.value === "FAILED"
                ? "red"
                : "gray",
            fontWeight: "bold",
          }}
        >
          {params.value}
        </span>
      ),
    },
    { field: "amount", headerName: "Amount", width: 120 },
    { field: "transaction_date", headerName: "Transaction Date", width: 180 },
    { field: "paid_date", headerName: "Paid Date", width: 180 },
  ];

  return (
    <Container maxWidth="lg" style={{ marginTop: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h4" gutterBottom>
          Merchant Status Tracker
        </Typography>
        <Button
          variant="outlined"
          color="error"
          onClick={handleLogout}
          style={{ height: "40px", marginTop: "10px" }}
        >
          Logout
        </Button>
      </div>

   
         <Paper elevation={3} style={{ padding: "20px", marginBottom: "20px" }}>
        <form onSubmit={handleFilter}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                label="Merchant ID"
                placeholder="Masukkan Datanya"
                value={filter.merchant_id}
                onChange={(e) => setFilter({ ...filter, merchant_id: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                label="Trx ID"
                placeholder="Masukkan Datanya"
                value={filter.amount_trx_id}
                onChange={(e) => setFilter({ ...filter, amount_trx_id: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                label="Partner Ref No"
                placeholder="Masukkan Datanya"
                value={filter.partner_reference_number}
                onChange={(e) => setFilter({ ...filter, partner_reference_number: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                label="Reference No"
                placeholder="Masukkan Datanya"
                value={filter.reference_number}
                onChange={(e) => setFilter({ ...filter, reference_number: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                label="Status"
                placeholder="Masukkan Datanya"
                value={filter.status}
                onChange={(e) => setFilter({ ...filter, status: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                label="Amount"
                type="number"
                placeholder="Masukkan Datanya"
                value={filter.amount}
                onChange={(e) => setFilter({ ...filter, amount: e.target.value })}
              />
            </Grid>
         <Grid item xs={12} sm={3}>
  <LocalizationProvider dateAdapter={AdapterDateFns}>
    <DateTimePicker 
      label="Transaction Date"
      value={filter.transaction_date || null}
      onChange={(newValue) => setFilter({ ...filter, transaction_date: newValue })}
      renderInput={(params) => <TextField fullWidth {...params} />}
    />
  </LocalizationProvider>
</Grid>

<Grid item xs={12} sm={3}>
  <LocalizationProvider dateAdapter={AdapterDateFns}>
    <DateTimePicker
      label="Paid Date"
      value={filter.paid_date || null}
      onChange={(newValue) => setFilter({ ...filter, paid_date: newValue })}
      renderInput={(params) => <TextField fullWidth {...params} />}
    />
  </LocalizationProvider>
</Grid>

          </Grid>
          <Button type="submit" variant="contained" color="primary" style={{ marginTop: "20px", marginRight: "10px" }}>
            Filter
          </Button>
          <Button type="button" variant="outlined" color="secondary" style={{ marginTop: "20px" }} onClick={handleReset}>
            Reset Filter
          </Button>
        </form>
      </Paper>

      {loading && (
        <div style={{ textAlign: "center", margin: "20px 0" }}>
          <CircularProgress />
        </div>
      )}
      {error && <Alert severity="error">{error}</Alert>}
      {!loading && transactions.length === 0 && !error && (
        <Alert severity="info">Transaksi Tidak Ditemukan</Alert>
      )}
      {transactions.length > 0 && (
        <div style={{ height: 500, width: "100%" }}>
          <DataGrid
            rows={transactions}
            columns={columns}
            pageSize={10}
            rowsPerPageOptions={[5, 10, 20]}
            autoHeight
            disableSelectionOnClick
          />
        </div>
      )}
    </Container>
  );
}
