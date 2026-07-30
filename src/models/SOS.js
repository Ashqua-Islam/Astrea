const mongoose = require("mongoose");

const sosSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    emergencyType: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    latitude: {
      type: Number,
      required: true,
    },

    longitude: {
      type: Number,
      required: true,
    },

    priority: {
      type: String,
      default: "Pending",
    },

    summary: {
      type: String,
      default: "",
    },

    resources: [
      {
        type: String,
      },
    ],

    status: {
      type: String,
      default: "Open",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("SOS", sosSchema);