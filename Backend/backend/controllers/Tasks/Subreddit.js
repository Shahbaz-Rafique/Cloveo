const axios = require("axios");
const Subreddit = require("../../models/Subreddit");

const searchSubreddits = async (req, res) => {
  try {
    const { q, limit = 50 } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: "Search keyword is required",
      });
    }

    const response = await axios.get(
      "https://www.reddit.com/subreddits/search.json",
      {
        params: { q, limit },
        headers: {
          "User-Agent": "Cloveo-Admin-Subreddit-Sync/1.0",
        },
      }
    );

    const subreddits = response.data.data.children.map((item) => ({
      name: item.data.display_name,
      title: item.data.title,
      subscribers: item.data.subscribers,
      description: item.data.public_description,
      nsfw: item.data.over18,
    }));

    res.json({
      success: true,
      count: subreddits.length,
      data: subreddits,
    });
  } catch (error) {
    console.error("Reddit search error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch subreddits from Reddit",
    });
  }
};

const saveSubreddits = async (req, res) => {
  try {
    const {
      mode = "SELECTED",
      subreddits = [],
      minSubscribers = 10000,
      excludeNSFW = true,
    } = req.body.subreddits;

    console.log(req.body);

    if (!Array.isArray(subreddits)) {
      return res.status(400).json({
        success: false,
        message: "Subreddits must be an array",
      });
    }

    let saved = 0;
    let skipped = 0;

    for (const sub of subreddits) {
      if (!sub?.name) {
        skipped++;
        continue;
      }

      if (mode === "FILTERED") {
        if (sub.subscribers < minSubscribers) {
          skipped++;
          continue;
        }

        if (excludeNSFW && sub.nsfw) {
          skipped++;
          continue;
        }
      }

      const exists = await Subreddit.findOne({
        name: sub.name.toLowerCase(),
      });

      if (exists) {
        skipped++;
        continue;
      }

      await Subreddit.create({
        name: sub.name.toLowerCase(),
        title: sub.title || "",
        subscribers: sub.subscribers || 0,
        description: sub.description || "",
        nsfw: Boolean(sub.nsfw),
        source: "reddit",
        lastSyncedAt: new Date(),
      });

      saved++;
    }

    return res.json({
      success: true,
      message: "Subreddit sync completed",
      mode,
      filters: {
        minSubscribers,
        excludeNSFW,
      },
      saved,
      skipped,
    });
  } catch (error) {
    console.error("Save subreddit error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save subreddits",
    });
  }
};

const getSavedSubreddits = async (req, res) => {
  try {
    const { page = 1, limit = 50, minSubscribers, nsfw, search } = req.query;

    const query = {};

    if (minSubscribers) {
      query.subscribers = { $gte: Number(minSubscribers) };
    }

    if (nsfw !== undefined) {
      query.nsfw = nsfw === "true";
    }

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    const data = await Subreddit.find(query)
      .sort({ subscribers: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Subreddit.countDocuments(query);

    res.json({
      success: true,
      data,
      meta: {
        total,
        page: Number(page),
        limit: Number(limit),
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch saved subreddits",
    });
  }
};

const deleteSubreddit = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Subreddit.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Subreddit not found",
      });
    }

    res.json({
      success: true,
      message: "Subreddit deleted",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to delete subreddit",
    });
  }
};

const bulkDeleteSubreddits = async (req, res) => {
  try {
    const { ids } = req.body.ids;

    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: "IDs array required",
      });
    }

    const result = await Subreddit.deleteMany({
      _id: { $in: ids },
    });

    res.json({
      success: true,
      deleted: result.deletedCount,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Bulk delete failed",
    });
  }
};

module.exports = {
  searchSubreddits,
  saveSubreddits,
  getSavedSubreddits,
  deleteSubreddit,
  bulkDeleteSubreddits
};
