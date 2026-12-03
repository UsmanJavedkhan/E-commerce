import React from "react";
import { Box, Typography, Button, Container } from "@mui/material";

const HeroSection = () => {
  return (
    <Box
      sx={{
        height: "83vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1567695753993-196ad109ae8b?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center", // ✅ centers text horizontally
        color: "white",
        marginTop: "60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Overlay for better text visibility */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "rgba(0, 0, 0, 0.55)", // dark overlay
        }}
      />

      <Container
        maxWidth="md"
        sx={{
          position: "relative",
          zIndex: 2,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: "bold",
            mb: 2,
            fontSize: { xs: "2rem", md: "3.5rem" },
          }}
        >
          Discover Your Style
        </Typography>

        <Typography
          variant="h6"
          sx={{
            mb: 4,
            maxWidth: "600px",
            mx: "auto",
            color: "#ddd",
          }}
        >
          Shop the latest trends in men’s and women’s fashion. Quality clothing
          that fits your lifestyle.
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#00ADB5",
              color: "#fff",
              px: 4,
              py: 1,
              fontSize: "1rem",
              borderRadius: 3,
              textTransform: "none",
              "&:hover": { backgroundColor: "#00CED1" },
            }}
          >
            Shop Now
          </Button>

          <Button
            variant="outlined"
            sx={{
              color: "#fff",
              borderColor: "#fff",
              px: 4,
              py: 1,
              fontSize: "1rem",
              borderRadius: 3,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.1)",
                borderColor: "#00ADB5",
                color: "#00ADB5",
              },
            }}
          >
            Learn More
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;
