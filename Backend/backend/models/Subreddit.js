const mongoose = require("mongoose");

const SubredditSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    title: String,
    subscribers: Number,
    description: String,
    nsfw: Boolean,
    isActive: {
      type: Boolean,
      default: true,
    },
    lastSyncedAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Subreddit", SubredditSchema);