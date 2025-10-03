import { useState, useEffect } from "react";
import axios from "axios";
import { MediaCard } from "./card";
import HeroSection from "./HeroSection";
import {
  Box,
  CircularProgress,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

function AllCards({ addToCart }) {
  const [data, setData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const pageSize = 12;

  // ✅ Fetch categories on mount
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products/categories")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error(err));
  }, []);

  // ✅ Fetch products (with pagination + category filter)
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const skip = (page - 1) * pageSize;
      const url =
        selectedCategory === "all"
          ? `https://dummyjson.com/products?limit=${pageSize}&skip=${skip}`
          : `https://dummyjson.com/products/category/${selectedCategory}?limit=${pageSize}&skip=${skip}`;

      const res = await axios.get(url);

      setData(res.data.products || []);
      setTotalResults(res.data.total || 0);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page, selectedCategory]);

  const totalPages = Math.ceil(totalResults / pageSize);
  const maxPageButtons = 5;
  const startPage =
    Math.floor((page - 1) / maxPageButtons) * maxPageButtons + 1;
  const endPage = Math.min(startPage + maxPageButtons - 1, totalPages);

  const CategoryList = (
    <Box sx={{ width: 250, p: 2 }}>
      <List>
        <ListItem disablePadding>
          <ListItemButton
            selected={selectedCategory === "all"}
            onClick={() => {
              setSelectedCategory("all");
              setPage(1);
              setDrawerOpen(false);
            }}
          >
            <ListItemText primary="All Products" />
          </ListItemButton>
        </ListItem>
        <Divider sx={{ my: 1 }} />
        {categories.map((cat, i) => (
          <ListItem key={i} disablePadding>
            <ListItemButton
              selected={selectedCategory === (cat.slug || cat)}
              onClick={() => {
                setSelectedCategory(cat.slug || cat);
                setPage(1);
                setDrawerOpen(false);
              }}
            >
              <ListItemText primary={cat.name || cat} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <HeroSection />

      <Box className="flex flex-col md:flex-row">

         <Box
  sx={{
    width: 250,
    display: { xs: "none", md: "block" },
    borderLeft: "1px solid #ddd",
    position: "sticky",
    top: 80,
    alignSelf: "flex-start",
    height: "fit-content",  
  }}
>
  {CategoryList}
</Box>


  {/* Drawer for mobile */}
      <Box
        sx={{
          position: "fixed",
          top: 80,
          left: 10,
          zIndex: 1200,
          display: { xs: "block", md: "none" },
        }}
      >
        <IconButton
          onClick={() => setDrawerOpen(true)}
          sx={{ background: "#000", color: "#fff" }}
        >
          <MenuIcon />
        </IconButton>
      </Box>
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        {CategoryList}
      </Drawer>


        {/* Left: Products */}
        <Box sx={{ flex: 1, p: 2 }}>
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 p-4">
            {loading ? (
              <div className="col-span-3 flex justify-center items-center h-40">
                <CircularProgress />
              </div>
            ) : (
              data.map((item, index) => (
                <MediaCard key={index} card_data={item} addToCart={addToCart} />
              ))
            )}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-6 space-x-2 items-center">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className={`px-3 py-1 rounded-md border transition-colors ${
                page === 1
                  ? "bg-white/80 text-black border-black cursor-not-allowed"
                  : "bg-white/80 text-black border-black hover:bg-gray-200"
              }`}
            >
              ←
            </button>

            {Array.from(
              { length: endPage - startPage + 1 },
              (_, i) => startPage + i
            ).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => setPage(pageNum)}
                className={`px-3 py-1 rounded-md border transition-colors ${
                  pageNum === page
                    ? "bg-black text-white border-black"
                    : "bg-white text-black border-black hover:bg-gray-200"
                }`}
              >
                {pageNum}
              </button>
            ))}

            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className={`px-3 py-1 rounded-md border transition-colors ${
                page === totalPages
                  ? "bg-white/80 text-black border-black cursor-not-allowed"
                  : "bg-white/80 text-black border-black hover:bg-gray-200"
              }`}
            >
              →
            </button>
          </div>
        </Box>

     
      </Box>

    
    </>
  );
}

export default AllCards;
