
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Rating from '@mui/material/Rating';
import { useNavigate } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Stack from "@mui/material/Stack";

export function MediaCard({ card_data, addToCart, onEdit, onDelete }) {
  const navigate = useNavigate();
  return (
    <Card sx={{ maxWidth: 345 }}>
      {/* Product Image */}
      <CardMedia
        component="img"
        sx={{ height: 200, objectFit: "contain", p: 2 }}
        image={card_data.thumbnail || card_data.images?.[0] || "/placeholder.png"}
        alt={card_data.title}
      />

      {/* Product Info */}
      <CardContent>
        <Typography gutterBottom variant="h6" component="div" noWrap>
          {card_data.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          ${card_data.price}
        </Typography>

        {/* Rating */}
        <Rating
          name="read-only"
          value={card_data.rating || 0}
          precision={0.5}
          readOnly
          size="small"
        />
        <Typography variant="caption" sx={{ ml: 1 }}>
          ({card_data.stock} in stock)
        </Typography>
      </CardContent>

      {/* Buttons */}
      <CardActions sx={{ justifyContent: "space-between" }}>
        <Stack direction="row" spacing={1}>
          <Button size="small" onClick={() => addToCart(card_data)}>
            Add to Cart
          </Button>
          <Button size="small" onClick={() => navigate(`/product/${card_data.id}`)}>
            Details
          </Button>
        </Stack>

        <Stack direction="row">
          <IconButton size="small" onClick={() => onEdit && onEdit(card_data)}>
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => onDelete && onDelete(card_data)}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Stack>
      </CardActions>
    </Card>
  );
}
