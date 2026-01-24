const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const internalGuard = require("../middlewares/internalGuard");

router.use(internalGuard);

router.get("/", productController.listProducts);
router.get("/:id", productController.detailProduct);
router.post("/", productController.createProduct);
router.put("/:id", productController.updateProduct);
router.delete("/:id", productController.deleteProduct);

module.exports = router;
