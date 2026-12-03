import { useState, useEffect } from "react";
import axios from "axios";
import { MediaCard } from "./card";
import HeroSection from "./HeroSection";
import ProductForm from "./ProductForm";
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
  Button,
  Tooltip,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AddIcon from "@mui/icons-material/Add";

function AllCards({ addToCart }) {
  const [data, setData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const pageSize = 12;

  // Local storage keys
  const LS_USER_PRODUCTS = "user_products";
  const LS_EDITED = "edited_products";
  const LS_DELETED = "deleted_product_ids";

  // local UI state for product modal
  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // load categories
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products/categories")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error(err));
  }, []);

  // helper: read local storage
  const readLocal = () => {
    const userProducts = JSON.parse(localStorage.getItem(LS_USER_PRODUCTS) || "[]");
    const edited = JSON.parse(localStorage.getItem(LS_EDITED) || "{}");
    const deleted = JSON.parse(localStorage.getItem(LS_DELETED) || "[]");
    return { userProducts, edited, deleted };
  };

  const saveLocal = ({ userProducts, edited, deleted }) => {
    if (userProducts !== undefined) localStorage.setItem(LS_USER_PRODUCTS, JSON.stringify(userProducts));
    if (edited !== undefined) localStorage.setItem(LS_EDITED, JSON.stringify(edited));
    if (deleted !== undefined) localStorage.setItem(LS_DELETED, JSON.stringify(deleted));
  };

  // fetch products (API) and then merge local modifications
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const skip = (page - 1) * pageSize;
      const url =
        selectedCategory === "all"
          ? `https://dummyjson.com/products?limit=${pageSize}&skip=${skip}`
          : `https://dummyjson.com/products/category/${selectedCategory}?limit=${pageSize}&skip=${skip}`;

      const res = await axios.get(url);
      const apiProducts = res.data.products || [];
      let total = res.data.total || 0;

      // apply local changes
      const { userProducts, edited, deleted } = readLocal();

      // Filter out deleted API products
      const filteredApi = apiProducts.filter((p) => !deleted.includes(String(p.id)));

      // Apply edits (if any)
      const applied = filteredApi.map((p) => {
        const key = String(p.id);
        if (edited[key]) {
          return { ...p, ...edited[key] };
        }
        return p;
      });

      // Append user-created products (filter by category if needed)
      const userFiltered = userProducts.filter((up) =>
        selectedCategory === "all" ? true : (up.category || "").toLowerCase() === String(selectedCategory).toLowerCase()
      );

      // Show user products first
      const merged = [...userFiltered, ...applied];

      setData(merged);
      // adjust total results to include userProducts for pagination calculation
      setTotalResults(total + userProducts.length);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, selectedCategory]);

  // Add product (save to localStorage)
  const handleAddProduct = (productPayload) => {
    // create a unique id for local product, prefix with "local-" to avoid clash
    const id = `local-${Date.now()}`; // or use uuidv4()
    const newProduct = {
      id,
      ...productPayload,
      // ensure shapes used elsewhere
      images: productPayload.images && productPayload.images.length ? productPayload.images : productPayload.thumbnail ? [productPayload.thumbnail] : [],
      thumbnail: productPayload.thumbnail || (productPayload.images && productPayload.images[0]) || "",
    };

    const { userProducts, edited, deleted } = readLocal();
    const updated = [newProduct, ...userProducts];
    saveLocal({ userProducts: updated, edited, deleted });
    setFormOpen(false);
    setEditingProduct(null);
    // refresh view
    fetchProducts();
  };

  // Edit product (for api or local)
  const handleEditProduct = (productPayload) => {
    // If editing a local product (id startsWith local-), update it in user_products
    if (String(editingProduct.id).startsWith("local-")) {
      const { userProducts, edited, deleted } = readLocal();
      const updated = userProducts.map((p) => (p.id === editingProduct.id ? { ...p, ...productPayload, id: p.id } : p));
      saveLocal({ userProducts: updated, edited, deleted });
    } else {
      // For API product, save into edited_products map by id
      const { userProducts, edited, deleted } = readLocal();
      const key = String(editingProduct.id);
      const editedMap = { ...edited, [key]: { ...edited[key], ...productPayload } };
      saveLocal({ userProducts, edited: editedMap, deleted });
    }
    setFormOpen(false);
    setEditingProduct(null);
    fetchProducts();
  };

  // Delete product
  const handleDeleteProduct = (prod) => {
    if (!window.confirm("Are you sure you want to delete this product permanently?")) return;

    const { userProducts, edited, deleted } = readLocal();
    if (String(prod.id).startsWith("local-")) {
      // delete from user products
      const updatedUsers = userProducts.filter((p) => p.id !== prod.id);
      saveLocal({ userProducts: updatedUsers, edited, deleted });
    } else {
      // add id to deleted list (persist deletion)
      const updatedDeleted = Array.from(new Set([...deleted, String(prod.id)]));
      saveLocal({ userProducts, edited, deleted: updatedDeleted });
    }
    fetchProducts();
  };

  // open form for add
  const openAddForm = () => {
    setEditingProduct(null);
    setFormOpen(true);
  };

  // open form for edit
  const openEditForm = (prod) => {
    setEditingProduct(prod);
    setFormOpen(true);
  };

  // Pagination helper
  const totalPages = Math.ceil(totalResults / pageSize);
  const maxPageButtons = 5;
  const startPage = Math.floor((page - 1) / maxPageButtons) * maxPageButtons + 1;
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

   {/* Add Product button top-right */}
<Box sx={{ display: "flex", justifyContent: "flex-end", marginTop: "20px",marginRight:"20px" }}>
  <Tooltip title="Add Product">
    <Button
      variant="contained"
      startIcon={<AddIcon />}
      onClick={openAddForm}
      sx={{
        borderRadius: 3,
         backgroundColor: "#00ADB5", 
        color: "#fff",  
        paddingY:"10px",         
        '&:hover': {
         backgroundColor: "#00CED1", 
        },
      }}
    >
      Add Product
    </Button>
  </Tooltip>
</Box>


      <Box className="flex flex-col md:flex-row">
        <Box
          sx={{
            width: 250,
            display: { xs: "none", md: "block" },
            borderLeft: "1px solid #ddd",
            position: "sticky",
            overflowY:"auto",
            overflowX:"hidden",
            top: 80,
            alignSelf: "flex-start",
            height: "90vh",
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
        <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
          {CategoryList}
        </Drawer>

        {/* Left: Products */}
        <Box sx={{ flex: 1, p: 2 }}>
           
       <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 p-6">
  {loading ? (
    <div className="col-span-3 flex justify-center items-center h-40">
      <CircularProgress />
    </div>
  ) : (
    data.map((item, index) => (
      <div key={item.id || index} className="flex justify-center">
        <MediaCard
          card_data={item}
          addToCart={addToCart}
          onEdit={openEditForm}
          onDelete={handleDeleteProduct}
        />
      </div>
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

            {Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i).map(
              (pageNum) => (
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
              )
            )}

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

      {/* Product form modal */}
      <ProductForm
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingProduct(null);
        }}
        onSave={(payload) => {
          if (editingProduct) {
            // Save edit
            handleEditProduct(payload);
          } else {
            handleAddProduct(payload);
          }
        }}
        initialData={editingProduct}
        categories={categories}
      />
    </>
  );
}

export default AllCards;
