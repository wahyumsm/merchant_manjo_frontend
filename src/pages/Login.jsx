import React, { useState } from "react";
import { Paper, TextField, Button, Typography, Alert } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      const url =
        mode === "login"
          ? "http://localhost:8080/api/v1/login"
          : "http://localhost:8080/api/v1/register";

      const res = await axios.post(url, { username, password });
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        navigate("/home");
      }
    } catch (err) {
      setError("❌ Username/password salah atau server error");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <Paper style={{ padding: 20, width: 320, textAlign: "center" }}>
        <Typography variant="h5" gutterBottom>
          {mode === "login" ? "Login" : "Register"}
        </Typography>
        <form onSubmit={handleAuth}>
          <TextField
            fullWidth
            label="Username"
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <Alert severity="error">{error}</Alert>}
          <Button
            fullWidth
            variant="contained"
            color="primary"
            type="submit"
            style={{ marginTop: 10 }}
          >
            {mode === "login" ? "Login" : "Register"}
          </Button>
        </form>
        <Button
          variant="text"
          onClick={() => setMode(mode === "login" ? "register" : "login")}
          style={{ marginTop: 10 }}
        >
          {mode === "login" ? "Belum punya akun?" : "Sudah punya akun?"}
        </Button>
      </Paper>
    </div>
  );
}
