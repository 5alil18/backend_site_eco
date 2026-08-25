const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    wilaya: {
      type: String,
      required: true,
    },

    products: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },

        name: {
          type: String,
          required: true,
        },

        quantity: {
          type: Number,
          required: true,
          min: 1,
        },

        selectedSize: {
          type: String,
          enum: ["s", "m", "l", "xl", null],
          default: null,
        },

        selectedPointure: {
          type: String,
          enum: ["37", "38", "39", "40", "41", "42", "43", "44", "45", null],
          default: null,
        },

        prix: {
          type: Number,
          required: true,
          min: 0,
        },
      },
    ],

    modeLivraison: {
      type: String,
      enum: ["home", "bureau"],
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

    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "delivered"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Order", orderSchema);
