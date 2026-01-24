const ProductModel = require("../models/productModels");
const { v4: uuidv4 } = require("uuid");

const ProductController = {
  listProducts: async (req, res) => {
    try {
      const products = await ProductModel.getAll();

      res.status(200).json(products);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  detailProduct: async (req, res) => {
    const { id } = req.params;

    try {
      const product = await ProductModel.getById(id);
      if (!product) {
        return res.status(404).json({ message: "Produk tidak ditemukan" });
      }

      res.status(200).json(product);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  createProduct: async (req, res) => {
    const { name, price, harga } = req.body;

    try {
      const finalHarga = harga || price;

      if (!name || !finalHarga) {
        return res.status(400).json({ message: "Nama dan harga wajib diisi" });
      }

      const newProduct = {
        id: uuidv4(),
        name,
        harga: finalHarga,
      };

      await ProductModel.create(newProduct);

      res.status(201).json({
        message: "Produk berhasil ditambahkan",
        data: newProduct,
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  updateProduct: async (req, res) => {
    const { id } = req.params;
    const { name, price, harga } = req.body;

    try {
      const finalHarga = harga || price;

      const result = await ProductModel.update(id, { name, harga: finalHarga });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Produk tidak ditemukan" });
      }

      res.status(200).json({ message: "Produk berhasil diperbarui" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  deleteProduct: async (req, res) => {
    const { id } = req.params;

    try {
      const result = await ProductModel.delete(id);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Produk tidak ditemukan" });
      }

      res.status(200).json({ message: "Produk berhasil dihapus" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

module.exports = ProductController;
