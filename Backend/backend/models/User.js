const mongoose = require("mongoose");
const crypto = require("crypto");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    salt: {
      type: String,
      select: false,
    },

    /* ---------------- EMAIL VERIFICATION ---------------- */
    emailVerificationToken: {
      type: String,
      select: false,
    },

    emailVerificationExpires: {
      type: Date,
      select: false,
    },

    resetPasswordToken: {
      type: String,
      select: false,
    },

    resetPasswordExpires: {
      type: Date,
      select: false,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: false,
    },

    onboarding: {
      type: Boolean,
      default: false,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

/* ---------------- HASH PASSWORD ---------------- */
userSchema.pre("save", function () {
  if (!this.isModified("password")) return;

  this.salt = crypto.randomBytes(16).toString("hex");

  this.password = crypto
    .createHash("sha256")
    .update(this.password + this.salt)
    .digest("hex");
});

/* ---------------- COMPARE PASSWORD ---------------- */
userSchema.methods.comparePassword = function (enteredPassword) {
  const hashed = crypto
    .createHash("sha256")
    .update(enteredPassword + this.salt)
    .digest("hex");

  return hashed === this.password;
};

/* ---------------- GENERATE EMAIL TOKEN ---------------- */
userSchema.methods.generateEmailVerificationToken = function () {
  const token = crypto.randomBytes(32).toString("hex");

  this.emailVerificationToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  this.emailVerificationExpires = Date.now() + 24 * 60 * 60 * 1000;

  return token;
};

/* ---------------- PASSWORD RESET TOKEN ---------------- */
userSchema.methods.generatePasswordResetToken = function () {
  const token = crypto.randomBytes(32).toString("hex");

  this.resetPasswordToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  this.resetPasswordExpires = Date.now() + 60 * 60 * 1000; // 1 hour

  return token;
};


module.exports = mongoose.model("User", userSchema);
