const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    details: {
      type: String,
      required: true,
    },
    prix: {
      type: Number,
      required: true,
      min: 0,
    },

    image: {
      type: String,
      required: true,
    },

    size: {
      type: [String],
      enum: ["s", "m", "l", "xl"],
      required: true,
    },
    category:{
        type:Object.Schema.Type.ObjectId,
        ref:"category",
        required:true
    }
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Product", productSchema);
