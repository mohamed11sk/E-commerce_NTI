const User = require("./user.mode");
const AppErorr = require("../../utiles/extracterorr");
const apifeature = require("../../utiles/Apifeature");
const { cloudinary } = require("../../cocfig/cloudinary");
const cleanupImage = require("../../utiles/cleanupimages");

class userServices {
  static #destractbody(body, ...keys) {
    if (!body || typeof body !== "object") {
      throw new AppErorr(400, "Request body is required");
    }

    const newobj = {};

    keys.forEach((key) => {
      if (body[key] !== undefined) {
        newobj[key] = body[key];
      }
    });

    return newobj;
  }

  static async getallusers(qstring) {
    const newfeature = new apifeature(User.find({ isdeleted: false }), qstring)
      .filter()
      .sort()
      .select()
      .search()
      .pagintion();

    const user = await newfeature.q;

    const Countuser = await User.countDocuments({
      isdeleted: false,
      ...newfeature.filterQ,
      ...newfeature.searchQ,
    });

    return { user, Countuser };
  }

  static async getdeleteduser() {
    return await User.find({ isdeleted: true });
  }

  static async getoneuser(_id) {
    const user = await User.findById(_id);

    if (!user) {
      throw new AppErorr(404, `User not found ${_id}`);
    }

    return user;
  }

  static async getoneuserbyslug(slug) {
    const user = await User.findOne({ slug });

    if (!user) {
      throw new AppErorr(404, `User not found with slug ${slug}`);
    }

    return user;
  }

  static async updateuser(_id, body, file) {
    const userdata = this.#destractbody(body, "name");

    let oldImagePublicId;

    try {
      if (file) {
        const currentuser = await User.findById(_id).select("image.public_id");

        if (!currentuser) {
          throw new AppErorr(404, `User not found ${_id}`);
        }

        oldImagePublicId = currentuser.image?.public_id;

        userdata.image = {
          url: file.path,
          public_id: file.filename,
        };
      }

      const user = await User.findByIdAndUpdate(_id, userdata, {
        returnDocument: "after",
        runValidators: true,
      });

      if (!user) {
        throw new AppErorr(404, `User not found ${_id}`);
      }

      if (file && oldImagePublicId) {
        try {
          await cloudinary.uploader.destroy(oldImagePublicId);
        } catch (error) {
          console.log("Failed to delete old image:", error.message);
        }
      }

      return user;
    } catch (error) {
      if (file) {
        try {
          await cleanupImage({ file });
        } catch (cleanupError) {
          console.log("Cleanup failed:", cleanupError.message);
        }
      }

      throw error;
    }
  }

  static async softdeletuser(_id) {
    const user = await User.findByIdAndUpdate(
      _id,
      { isdeleted: true },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!user) {
      throw new AppErorr(404, `User not found with ID: ${_id}`);
    }

    return user;
  }

  static async deletuser(_id) {
    const currentuser = await User.findById(_id).select("image.public_id");

    if (!currentuser) {
      throw new AppErorr(404, `User not found ${_id}`);
    }

    const imagePublicId = currentuser.image?.public_id;

    const user = await User.findByIdAndDelete(_id);

    if (!user) {
      throw new AppErorr(404, `User not found ${_id}`);
    }

    if (imagePublicId) {
      try {
        await cloudinary.uploader.destroy(imagePublicId);
      } catch (error) {
        console.log("Deleting Cloudinary image failed:", error.message);
      }
    }

    return user;
  }
}

module.exports = userServices;
