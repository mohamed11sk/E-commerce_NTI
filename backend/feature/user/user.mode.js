const mongoose = require("mongoose");
const slugify = require("slugify");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { promisify } = require("util");
const jwtSign = promisify(jwt.sign);
const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "name is required"],
      unique: [true, " name  must be unique"],
      minLength: [3, "minlLength char 3 "],
      maxLength: [20, "maxlLength char 3 "],
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: [true, " email  must be unique"],
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "password is required"],
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    image: {
      url: {
        type: String,
      },
      public_id: {
        type: String,
      },
    },

    slug: {
      type: String,
      lowercase: true,
    },
    isdeleted: {
      type: Boolean,
      default: false,
    },
    deleteAt: {
      type: Date,
    },

    confimOTP: {
      type: String,
    },
    confimOTPexpired: {
      type: Date,
    },
    isconfirm: {
      type: Boolean,
      default: false,
    },
    resetToken: {
      type: String,
    },
    resetTokenexpired: {
      type: Date,
    },
    versionKey: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    strict: true,
    toJSON: {
      transform: (doc, ret) => {
        delete ret.isdeleted;
        delete ret.password;
        delete ret.isconfirm;
        delete ret.confimOTP;
        delete ret.confimOTPexpired;
        delete ret.resetToken;
        delete ret.resetTokenexpired;
        return ret;
      },
    },
  },
);
UserSchema.pre(/^find/, function () {
  const filter = this.getFilter();
  if (filter.isdeleted === undefined) {
    filter.isdeleted = false;
  }
});
UserSchema.pre("save", async function () {
  var name = this.isModified("name");
  if (name) this.slug = slugify(this.name, { lower: true });
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(
      this.password,
      Number(process.env.sold_hash_passwoed),
    );
  }
});
UserSchema.pre("findOneAndUpdate", function () {
  var getUpdate = this.getUpdate();
  var name = getUpdate?.name ?? getUpdate?.$set?.name;
  if (name) this.set({ slug: slugify(name, { lower: true }) });
});
UserSchema.methods.comparehpassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};
UserSchema.methods.generateToken = async function () {
  return await jwtSign(
    { id: this._id, role: this.role , versionKey:this.versionKey },
    process.env.KEYTOKEN,
    { expiresIn: "5d" },
  );
};
const User = mongoose.model("User", UserSchema);

module.exports = User;
