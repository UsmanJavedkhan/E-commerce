import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  CircularProgress,
  Button,
  Rating,
  Grid,
} from "@mui/material";
import axios from "axios";

export default function ProductDetails({card_data, addToCart}) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const fetchProduct = async () => {
  //     try {
  //       const res = await axios.get(`https://dummyjson.com/products/${id}`);
  //       setProduct(res.data);
  //       setSelectedImage(res.data.images[0]); 
  //     } catch (err) {
  //       console.error("Failed to fetch product", err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchProduct();
  // }, [id]);


  useEffect(() => {
  const fetchProduct = async () => {
    setLoading(true);
    try {
      // handle local products
      if (String(id).startsWith("local-")) {
        const userProducts = JSON.parse(localStorage.getItem("user_products") || "[]");
        const found = userProducts.find((p) => p.id === id);
        if (found) {
          setProduct(found);
          setSelectedImage(found.images?.[0] || found.thumbnail || "");
        } else {
          setProduct(null);
        }
        setLoading(false);
        return;
      }

      // For API ids, first check if edited or deleted in local storage
      const edited = JSON.parse(localStorage.getItem("edited_products") || "{}");
      const deleted = JSON.parse(localStorage.getItem("deleted_product_ids") || "[]");
      if (deleted.includes(String(id))) {
        setProduct(null);
        setLoading(false);
        return;
      }

      // fetch from API
      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      let fetched = res.data;
      // apply edit if exists
      if (edited[String(id)]) {
        fetched = { ...fetched, ...edited[String(id)] };
      }
      setProduct(fetched);
      setSelectedImage(fetched.images?.[0] || fetched.thumbnail || "");
    } catch (err) {
      console.error("Failed to fetch product", err);
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };
  fetchProduct();
}, [id]);

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!product) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h6">Product not found 🚫</Typography>
        <Button onClick={() => navigate("/")}>Back to Products</Button>
      </Box>
    );
  }

  return (
    <>

     

      <Box sx={{ p: 4, mt: 8 }}>
        <Grid container spacing={4}>
         
          <Grid item xs={12} md={6}>
          
            <Box
              component="img"
              src={selectedImage}
              alt={product.title}
              sx={{
                width: "100%",
                maxHeight: 400,
                objectFit: "contain",
                borderRadius: 2,
                boxShadow: 3,
                mb: 2,
              }}
            />

            {/* Thumbnails */}
            <Box sx={{ display: "flex", gap: 2, overflowX: "auto" }}>
              {product.images.map((img, i) => (
                <Box
                  key={i}
                  component="img"
                  src={img}
                  alt={`thumb-${i}`}
                  onClick={() => setSelectedImage(img)}
                  sx={{
                    width: 80,
                    height: 80,
                    objectFit: "contain",
                    borderRadius: 1,
                    cursor: "pointer",
                    border:
                      selectedImage === img
                        ? "2px solid blue"
                        : "1px solid gray",
                    transition: "0.3s",
                    "&:hover": { border: "2px solid black" },
                  }}
                />
              ))}
            </Box>
          </Grid>

          {/* Right: Info */}
          <Grid item xs={12} md={6}>
            <Typography variant="h4" gutterBottom>
              {product.title}
            </Typography>
            <Typography variant="h6" sx={{ color: "green", mb: 2 }}>
              ${product.price}
            </Typography>

            <Rating
              value={product.rating}
              precision={0.5}
              readOnly
              size="large"
            />
            <Typography variant="body1" sx={{ mt: 2, mb: 3 }}>
              {product.description}
            </Typography>

            <Button
              variant="contained"
              color="primary"
              sx={{ mr: 2 , backgroundColor: "#00ADB5"}}
               onClick={() => addToCart(product)}
            >
              Add to Cart
            </Button>
           <Button
  variant="outlined"
  onClick={() => navigate("/")}
  sx={{
    backgroundColor: "#00ADB5",
    color: "white",
    borderColor: "#00ADB5",
    "&:hover": {
      backgroundColor: "#0099A5",
      borderColor: "#0099A5",
    },
  }}
>
  Back to Products
</Button>

          </Grid>
        </Grid>
      </Box>
    </>
  );
}
