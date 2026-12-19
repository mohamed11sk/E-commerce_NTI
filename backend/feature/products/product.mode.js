const mongoose = require("mongoose");
const slugify = require("slugify");
const ScemaProduct = new mongoose.Schema(
  {
    name: {
      type: String,
      require: [true, "name is required"],
      unique: [true, " name  must be unique"],
      minLength: [3, "minlLength char 3 "],
      maxLength: [20, "maxlLength char 3 "],
    },
    price: {
      type: Number,
      required: [true, "price is required"],
      min: [1, "must positive nmber "],
    },
    image: {
      url: {
        type: String,
      },
      public_id: {
        type: String,
        required: [true, "public_id is required"],
      },
    },

    category: {
      type: String,
      required: [true, "category is required"],
      enum: ["Sports", "clothes", "electronic"],
    },
    describtion: {
      type: String,
      required: [true, "describtion is required"],
      minLength: [15, "must gtether than 15 char "],
      maxLength: [100, "must less than 15 char  "],
    },
    slug: {
      type: String,
    },
    isdeleted: {
      type: Boolean,
      default: false,
    },
    deleteAt: {
      type: Date,
    },
  },
  { timestamps: true, versionKey: false, strictRead: true },
);

ScemaProduct.pre(/^find/, function () {
  const filter = this.getFilter();
  if (filter.isdeleted === undefined) {
    filter.isdeleted = false;
  }
});
ScemaProduct.pre("save", function () {
  var name = this.isModified("name");
  if (name) this.slug = slugify(this.name, { lower: true });

});
ScemaProduct.pre("findOneAndUpdate", function () {
  var getUpdate = this.getUpdate();
  var name = getUpdate?.name ?? getUpdate?.$set?.name;
  if (name) this.set({ slug: slugify(name, { lower: true }) });
});

const Products = mongoose.model("products", ScemaProduct);

module.exports = Products;
