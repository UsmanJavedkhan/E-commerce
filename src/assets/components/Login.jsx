import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Avatar,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

export default function Login({ setUser, setToken }) {
  const [username, setUsername] = useState("");  // mor_2314
  const [password, setPassword] = useState(""); // 83r5^_
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://fakestoreapi.com/auth/login", {
        username,
        password,
      });

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("username", username);

        setToken(res.data.token);
        setUser(username);

        navigate("/");
      }
    } catch (err) {
      setError("Invalid username or password ❌");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#121212", // dark background
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          width: 350,
          textAlign: "center",
          bgcolor: "#1e1e1e",
          color: "white",
          borderRadius: 3,
        }}
      >
        <Avatar sx={{ bgcolor: "primary.main", mx: "auto", mb: 2 }}>
          <LockOutlinedIcon />
        </Avatar>
        <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
          Sign In
        </Typography>
        <form onSubmit={handleLogin}>
          <TextField
            fullWidth
            variant="outlined"
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            margin="normal"
            InputProps={{ style: { color: "white" } }}
            InputLabelProps={{ style: { color: "gray" } }}
            sx={{ bgcolor: "#2c2c2c", borderRadius: 1 }}
          />
          <TextField
            fullWidth
            type="password"
            variant="outlined"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            margin="normal"
            InputProps={{ style: { color: "white" } }}
            InputLabelProps={{ style: { color: "gray" } }}
            sx={{ bgcolor: "#2c2c2c", borderRadius: 1 }}
          />
          {error && (
            <Typography color="error" variant="body2" sx={{ mt: 1 }}>
              {error}
            </Typography>
          )}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              bgcolor: "primary.main",
              ":hover": { bgcolor: "primary.dark" },
            }}
          >
            Login
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
