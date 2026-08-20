const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    wilaya: {
      type: String,
      required: true,
    },
    products: [
      {
        product: {
          type: Object.Schema.Type.ObjectId,
          ref: "product",
        },
        name: {
          type: String,
          required: true,
        },
        quantity: {
          type: String,
          required: true,
          default: 1,
        },
        selectedSize: {
          type: String,
          required: true,
          enum: ["s", "m", "l", "xl"],
        },

        prix: {
          type: Number,
          required: true,
        },
      },
    ],
    modeLivraison: {
      type: String,
      enum: ["home", "bureux"],
      required: true,
    },

    prixLivraison: {
      type: Number,
      required: true,
      min: 0,
    },

    total: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Order", orderSchema);
