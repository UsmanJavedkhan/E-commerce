import React from "react";
import { Box, Typography, Button, Container } from "@mui/material";

const HeroSection = () => {
  return (
    <Box
      sx={{
        height: "95vh",
        backgroundImage: "url('https://images.unsplash.com/photo-1567695753993-196ad109ae8b?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        color: "white",
        marginTop:"60px"
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          sx={{ fontWeight: "bold" }}
        >
          Discover Your Style
        </Typography>
        <Typography variant="h6" sx={{ mb: 4, maxWidth: "500px" }}>
          Shop the latest trends in men’s and women’s fashion. Quality clothing
          that fits your lifestyle.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          sx={{ mr: 2 }}
        >
          Shop Now
        </Button>
        <Button
          variant="outlined"
          color="inherit"
          size="large"
        >
          Learn More
        </Button>
      </Container>
    </Box>
  );
};

export default HeroSection;
