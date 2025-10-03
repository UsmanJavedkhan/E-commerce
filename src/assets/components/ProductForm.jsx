import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Grid,
} from "@mui/material";

export default function ProductForm({
  open,
  onClose,
  onSave,
  initialData = null,
  categories = [],
}) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    rating: "",
    thumbnail: "",
    images: [],
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || "",
        description: initialData.description || "",
        price: initialData.price || "",
        stock: initialData.stock || "",
        category: initialData.category || "",
        rating: initialData.rating || 0,
        thumbnail: initialData.thumbnail || initialData.images?.[0] || "",
        images: initialData.images || (initialData.thumbnail ? [initialData.thumbnail] : []),
      });
    } else {
      setForm({
        title: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        rating: 0,
        thumbnail: "",
        images: [],
      });
    }
  }, [initialData, open]);

  const handleChange = (key) => (e) => {
    setForm((s) => ({ ...s, [key]: e.target.value }));
  };

  const handleSave = () => {
    // Basic validation
    if (!form.title || !form.price) {
      alert("Please provide at least title and price.");
      return;
    }
    // Normalize numeric fields
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock || 0),
      rating: Number(form.rating || 0),
      images: form.images && form.images.length ? form.images : form.thumbnail ? [form.thumbnail] : [],
      thumbnail: form.thumbnail || (form.images && form.images[0]) || "",
    };
    onSave(payload);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>{initialData ? "Edit Product" : "Add Product"}</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 1 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                label="Title"
                fullWidth
                value={form.title}
                onChange={handleChange("title")}
                margin="dense"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                label="Category"
                fullWidth
                value={form.category}
                onChange={handleChange("category")}
                margin="dense"
                placeholder="e.g. smartphones"
                select={false}
                helperText={categories && categories.length ? "Choose or type a category" : ""}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Description"
                fullWidth
                multiline
                rows={3}
                value={form.description}
                onChange={handleChange("description")}
                margin="dense"
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                label="Price"
                fullWidth
                value={form.price}
                onChange={handleChange("price")}
                margin="dense"
                type="number"
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label="Stock"
                fullWidth
                value={form.stock}
                onChange={handleChange("stock")}
                margin="dense"
                type="number"
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label="Rating"
                fullWidth
                value={form.rating}
                onChange={handleChange("rating")}
                margin="dense"
                type="number"
                inputProps={{ step: 0.1, min: 0, max: 5 }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Thumbnail / Image URL"
                fullWidth
                value={form.thumbnail}
                onChange={handleChange("thumbnail")}
                margin="dense"
                helperText="Provide an image URL (we'll use it as thumbnail)."
              />
            </Grid>
          </Grid>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>
          {initialData ? "Save Changes" : "Add Product"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
