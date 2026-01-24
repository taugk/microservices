const express = require("express");
const router = express.Router();
const cart = require("../controllers/cartController");
const trans = require("../controllers/transactionController");
const internalGuard = require("../middlewares/internalGuard");

router.use(internalGuard);

router.post("/cart/add", cart.addToCart);
router.get("/cart/:PEMBELI_id", cart.getCart);
router.post("/checkout", trans.checkout);
router.get("/transactions/:PEMBELI_id", trans.getHistory);
router.put("/transactions/:id/pay", trans.updatePayment);

module.exports = router;
