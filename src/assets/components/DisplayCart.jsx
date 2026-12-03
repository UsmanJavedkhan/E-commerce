import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  IconButton,
  Box,
  Divider,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";

export default function DisplayCart({ cart, setCart, closeDrawer }) {
  const navigate = useNavigate();

  // Handle quantity
  const handleQuantityChange = (index, type) => {
    const updatedCart = [...cart];
    if (!updatedCart[index].quantity) updatedCart[index].quantity = 1;

    if (type === "increase") {
      updatedCart[index].quantity += 1;
    } else if (type === "decrease" && updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
    }
    setCart(updatedCart);
  };

  // Remove item
  const removeFromCart = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
  };

  // Total price
  const totalPrice = cart.reduce((sum, item) => {
    if (!item || !item.price) return sum;
    return sum + item.price * (item.quantity || 1);
  }, 0);

  return (
    <Box
      sx={{
        width: 430,
        height: "100vh", // Full drawer height
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Cart Header */}
      <Box sx={{ p: 2 }}>
        <Typography variant="h6">Your Cart 🛒 ({cart.length} items)</Typography>
        <Divider sx={{ mt: 1, mb: 2 }} />
      </Box>

      {/* Scrollable Cart Items */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          px: 2,
        }}
      >
        {cart.length === 0 ? (
          <Typography>No items in cart</Typography>
        ) : (
          cart.map((item, index) =>
            item ? (
              <Card
                key={index}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  position: "relative",
                  mb: 2,
                  p: 1,
                }}
              >
                {/* ❌ Close Button */}
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => removeFromCart(index)}
                  sx={{
                    position: "absolute",
                    top: 4,
                    right: 4,
                    zIndex: 1,
                  }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>

                {/* 🖼️ Product Image */}
                <CardMedia
                  component="img"
                  image={item.thumbnail || item.images?.[0] || "/placeholder.png"}
                  alt={item.title || "Product"}
                  sx={{ width: 80, objectFit: "contain", mr: 2 }}
                />

                {/* 📦 Product Info */}
                <CardContent sx={{ flex: 1, p: 1 }}>
                  <Typography  variant="body1" noWrap>
                    {item.title || "Untitled"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    ${item.price || 0}
                  </Typography>

                  {/* Quantity Controls */}
                  <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
                    <IconButton
                      size="small"
                      onClick={() => handleQuantityChange(index, "decrease")}
                    >
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                    <Typography sx={{ mx: 1 }}>{item.quantity || 1}</Typography>
                    <IconButton
                      size="small"
                      onClick={() => handleQuantityChange(index, "increase")}
                    >
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            ) : null
          )
        )}
      </Box>

      {/* Fixed Bottom Checkout Section */}
      {cart.length > 0 && (
        <Box
          sx={{
            p: 2,
            borderTop: "1px solid #ccc",
            backgroundColor: "#fff",
            position: "sticky",
            bottom: 0,
          }}
        >
          <Typography variant="h6" sx={{ mb: 1 }}>
            Total: ${totalPrice.toFixed(2)}
          </Typography>
          <Button
            variant="contained"
            fullWidth
            sx={{
              backgroundColor: "#00ADB5",
              color: "#fff",
              borderRadius: 2,
              "&:hover": { backgroundColor: "#0099A8" },
            }}
            onClick={() => {
              closeDrawer && closeDrawer();
              navigate("/payment", { state: { totalPrice } });
            }}
          >
            CHECKOUT
          </Button>
        </Box>
      )}
    </Box>
  );
}
