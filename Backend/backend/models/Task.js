const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      enum: [
        "post_creation",
        "commenting",
        "upvoting",
        "voting",
        "moderation",
      ],
      required: true,
    },

    template: {
      type: String,
      required: true,
    },

    moderationTarget: {
      type: String,
      enum: [
        "post_creation",
        "commenting",
        "upvoting",
        "voting",
      ],
      default: null,
    },

    reward: {
      type: Number,
      required: true,
      min: 0,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    status: {
      type: String,
      enum: ["draft", "active", "paused", "completed"],
      default: "active",
    },

    // Viral control
    topics: [
      {
        name: String,
        requiredCount: Number,
      },
    ],

    votingRules: {
      totalVotesRequired: { type: Number, default: 10 },
      minEngagingVotes: { type: Number, default: 5 },
      minVeryEngagingVotes: { type: Number, default: 5 },
      rejectIfNotEngagingVotes: { type: Number, default: 3 },
    },

    examples: [String],

    minSubredditMembers: {
      type: Number,
      default: 10000,
    },

    autoPipeline: {
      type: Boolean,
      default: false,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", TaskSchema);
