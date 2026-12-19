const Products = require("./product.mode");
const AppErorr = require("../../utiles/extracterorr");
const apifeature = require("../../utiles/Apifeature");
const { cloudinary } = require("../../cocfig/cloudinary");
// const AppErorr = require(".../utiles/extracterorr");

class productServices {
  static #destractbody(body, ...keys) {
    if (!body || typeof body !== "object") {
      throw new AppErorr(400, "Request body is required");
    }
    const newobj = {};
    keys.forEach((key) => {
      newobj[key] = body[key];
    });
    return newobj;
  }

  static async getallproduct(qstring) {
    const newfeature = new apifeature(Products.find(), qstring)
      .filter()
      .sort()
      .select()
      .search()
      .pagintion();

    // const product = await Products.find();
    const product = await newfeature.q;
    const Countproduct = await Products.countDocuments({
      isdeleted: false,
      ...newfeature.filterQ,
      ...newfeature.searchQ,
    });
    return { product, Countproduct };
  }
  static async getdeletedprodeducts() {
    const product = await Products.find({ isdeleted: true });
    return product;
  }
  static async getstates() {
    const product = await Products.aggregate([
      { $match: { isdeleted: false } },
      { $sort: { price: -1 } },
      {
        $group: {
          _id: "$category",
          productcount: { $sum: 1 },
          minprice: { $min: "$price" },
          maxprice: { $max: "$price" },
          avagprice: { $avg: "$price" },
          mostexpensiceproduct: { $first: "$$ROOT" },
        },
      },
      {
        $project: {
          category: "$_id",
          productcount: 1,
          minprice: 1,
          maxprice: 1,
          avagprice: 1,
          mostexpensiceproduct: 1,
        },
      },
    ]);
    return product;
  }
  static async getoneproduct(_id) {
    const product = await Products.findById(_id);
    if (!product) {
      throw new AppErorr(404, `product not defined ${_id}`);
    }
    return product;
  }
  static async getoneproductbyslug(slug) {
    const product = await Products.findOne({ slug });
    if (!product) {
      throw new AppErorr(404, `product not found with slug ${slug}`);
    }
    return product;
  }
  static async creatproduct(body, file) {
    console.log(file);
    var prodctdata = this.#destractbody(
      body,
      "name",
      "price",
      "image",
      "category",
      "describtion",
    );
    prodctdata.image = { url: file.path, public_id: file.filename };
    const product = await Products.create(prodctdata);
    return product;
  }

  static async updateproduct(_id, body, file) {
    var prodctdata = this.#destractbody(
      body,
      "name",
      "price",
      "category",
      "describtion",
    );

    let oldImagePublicId;
    if (file) {
      const currentProduct =
        await Products.findById(_id).select("image.public_id");
      if (!currentProduct) {
        throw new AppErorr(404, `is producrt not fount ${_id}`);
      }

      oldImagePublicId = currentProduct.image?.public_id;
      prodctdata.image = { url: file.path, public_id: file.filename };
    }

    const product = await Products.findByIdAndUpdate(_id, prodctdata, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!product) throw new AppErorr(404, `is producrt not fount ${_id}`);

    if (oldImagePublicId) {
      try {
        await cloudinary.uploader.destroy(oldImagePublicId);
      } catch (error) {
        console.log("faild to clrean image in cloudinary ");
      }
    }

    return product;
  }

  static async softdeletproduct(_id) {
    const product = await Products.findByIdAndUpdate(
      _id,
      { isdeleted: true },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!product) {
      throw new AppErorr(404, `Product not found with ID: ${_id}`);
    }

    return product;
  }
  static async deletproduct(_id) {
    const currentProduct =
      await Products.findById(_id).select("image.public_id");
    if (!currentProduct) {
      throw new AppErorr(404, `is producrt not fount ${_id}`);
    }

    const imagePublicId = currentProduct.image?.public_id;
    const product = await Products.findByIdAndDelete(_id);
    if (!product) throw new AppErorr(404, `is producrt not fount ${_id}`);

    if (imagePublicId) {
      try {
        await cloudinary.uploader.destroy(imagePublicId);
      } catch (error) {
        console.log(" deleting Cloudinary image failed:");
      }
    }

    return product;
  }
}
module.exports = productServices;
