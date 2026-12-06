const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(express.json());

// Load the product dataset once at startup
const dataPath = path.join(__dirname, "data", "product.json");
let products = [];

try {
  const raw = fs.readFileSync(dataPath, "utf-8");
  const parsed = JSON.parse(raw);
  products = Array.isArray(parsed) ? parsed : [];
  console.log(`Loaded ${products.length} products from product.json`);
} catch (err) {
  console.error("Failed to load product.json:", err.message);
  process.exit(1);
}

/**
 * GET /products
 * Supports query parameters:
 * - category (case-insensitive)
 * - subCategory (case-insensitive, matched against product.subcategory)
 * - page (default: 1, minimum: 1)
 * - limit (default: 12, clamped: 1..50)
 */
app.get("/products", (req, res, next) => {
  try {
    const categoryQuery =
      typeof req.query.category === "string"
        ? req.query.category.trim().toLowerCase()
        : "";

    const rawSubCategory =
      typeof req.query.subCategory === "string"
        ? req.query.subCategory
        : typeof req.query.subcategory === "string"
          ? req.query.subcategory
          : "";
    const subCategoryQuery = rawSubCategory.trim().toLowerCase();

    // 1. Apply filtering before pagination
    const filteredProducts = products.filter((product) => {
      if (categoryQuery) {
        const productCategory = String(product.category || "").toLowerCase();
        if (productCategory !== categoryQuery) {
          return false;
        }
      }

      if (subCategoryQuery) {
        const productSubCategory = String(
          product.subcategory || ""
        ).toLowerCase();
        if (productSubCategory !== subCategoryQuery) {
          return false;
        }
      }

      return true;
    });

    // 2. Parse and validate pagination parameters
    const parsedLimit = Number.parseInt(String(req.query.limit || "12"), 10);
    const pageSize =
      Number.isFinite(parsedLimit) && parsedLimit >= 1
        ? Math.min(parsedLimit, 50)
        : 12;

    const totalProducts = filteredProducts.length;
    const totalPages =
      totalProducts === 0 ? 0 : Math.ceil(totalProducts / pageSize);

    const parsedPage = Number.parseInt(String(req.query.page || "1"), 10);
    let currentPage =
      Number.isFinite(parsedPage) && parsedPage >= 1 ? parsedPage : 1;

    if (totalPages > 0 && currentPage > totalPages) {
      currentPage = totalPages;
    }

    // 3. Slice only the products for the requested page
    const startIndex = (currentPage - 1) * pageSize;
    const paginatedProducts = filteredProducts.slice(
      startIndex,
      startIndex + pageSize
    );

    res.status(200).json({
      success: true,
      data: paginatedProducts,
      pagination: {
        currentPage,
        pageSize,
        totalProducts,
        totalPages,
        hasNextPage: totalPages > 0 && currentPage < totalPages,
        hasPreviousPage: currentPage > 1,
      },
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /products/:id
 * Returns a single product matching the given ID or HTTP 404.
 */
app.get("/products/:id", (req, res, next) => {
  try {
    const requestedId = String(req.params.id).trim();
    const product = products.find((item) => String(item.id) === requestedId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (err) {
    next(err);
  }
});

// Unexpected error handler
app.use((err, req, res, _next) => {
  console.error("Express API error:", err);
  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(`Express API server running on http://localhost:${PORT}`);
});
