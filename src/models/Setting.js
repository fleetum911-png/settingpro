const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
  {
    keyName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 120,
    },
    value: {
      type: String,
      required: true,
      maxlength: 500,
    },
    group: {
      type: String,
      default: "Application",
      trim: true,
      maxlength: 120,
    },
    owner: {
      type: String,
      default: "System",
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      default: "",
      maxlength: 500,
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Setting", settingSchema);
