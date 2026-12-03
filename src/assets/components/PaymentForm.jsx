import React, { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Button,
  Container,
  Paper,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

export default function PaymentForm() {
  const navigate = useNavigate();
  const location = useLocation();

  // get total amount passed from cart
  const totalPrice = location.state?.totalPrice || 0;

  const [formData, setFormData] = useState({
    name: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.cardNumber || !formData.address) {
      alert("Please fill all required fields!");
      return;
    }

    alert(`✅ Payment of $${totalPrice.toFixed(2)} successful!`);
    navigate("/"); // redirect to home after payment
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 6, mb: 6 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
        <Typography
          variant="h5"
          textAlign="center"
          fontWeight="bold"
          gutterBottom
        >
          Payment Details 💳
        </Typography>

        <Typography
          variant="subtitle1"
          textAlign="center"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Total Amount: <b>${totalPrice.toFixed(2)}</b>
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            fullWidth
          />

          <TextField
            label="Card Number"
            name="cardNumber"
            value={formData.cardNumber}
            onChange={handleChange}
            required
            fullWidth
            inputProps={{ maxLength: 16 }}
          />

          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              label="Expiry Date (MM/YY)"
              name="expiry"
              value={formData.expiry}
              onChange={handleChange}
              required
              fullWidth
            />
            <TextField
              label="CVV"
              name="cvv"
              value={formData.cvv}
              onChange={handleChange}
              required
              fullWidth
              inputProps={{ maxLength: 3 }}
            />
          </Box>

          <TextField
            label="Billing Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
            fullWidth
            multiline
            rows={2}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              mt: 2,
              backgroundColor: "#00ADB5",
              color: "#fff",
              borderRadius: 2,
              "&:hover": { backgroundColor: "#0099A8" },
            }}
          >
            Pay ${totalPrice.toFixed(2)}
          </Button>

          <Button
            fullWidth
            variant="outlined"
            sx={{ mt: 1 }}
            onClick={() => navigate(-1)}
          >
            Cancel
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
