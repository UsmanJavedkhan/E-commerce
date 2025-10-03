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

export default function DisplayCart({ cart, setCart, closeDrawer }) {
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

  // Total price (ignore invalid items)
  const totalPrice = cart.reduce((sum, item) => {
    if (!item || !item.price) return sum;
    return sum + item.price * (item.quantity || 1);
  }, 0);

  return (
    <Box sx={{ width: 400, p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Your Cart 🛒 ({cart.length} items)
      </Typography>
      <Divider sx={{ mb: 2 }} />

      {cart.length === 0 ? (
        <Typography>No items in cart</Typography>
      ) : (
        <>
          {cart.map((item, index) =>
            item ? ( 
              <Card
                key={index}
                sx={{ display: "flex", mb: 2, alignItems: "center", p: 1 }}
              >
                <CardMedia
                  component="img"
                  image={item.thumbnail || item.images?.[0] || "/placeholder.png"}
                  alt={item.title || "Product"}
                  sx={{ width: 80, objectFit: "contain", mr: 2 }}
                />
                <CardContent sx={{ flex: 1, p: 1 }}>
                  <Typography variant="body1" noWrap>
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
                    <Typography sx={{ mx: 1 }}>
                      {item.quantity || 1}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={() => handleQuantityChange(index, "increase")}
                    >
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </Box>

                  <Button
                    size="small"
                    color="error"
                    onClick={() => removeFromCart(index)}
                    sx={{ mt: 1 }}
                  >
                    Remove
                  </Button>
                </CardContent>
              </Card>
            ) : null
          )}

          <Divider sx={{ my: 2 }} />
          <Typography variant="h6">Total: ${totalPrice.toFixed(2)}</Typography>

          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            onClick={() => {
              alert(`Proceeding to pay $${totalPrice.toFixed(2)}`);
              closeDrawer && closeDrawer();
            }}
          >
            Proceed to Checkout
          </Button>
        </>
      )}
    </Box>
  );
}
