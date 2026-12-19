const { default: mongoose, mongo } = require("mongoose");
const FilterField = require("./FilterField");

class apifeature {
  constructor(q, qstring) {
    this.q = q;
    this.qstring = qstring;
    this.filterQ = {};
    this.searchQ = {};
  }

  filter() {
    let queryObj = { ...this.qstring };

    const excludedFields = ["page", "sort", "limit", "fields", "search"];

    excludedFields.forEach((field) => {
      delete queryObj[field];
    });

    const query = JSON.stringify(queryObj).replace(
      /\b(gt|gte|lt|lte|eq|ne)\b/g,
      (match) => `$${match}`,
    );
    queryObj = JSON.parse(query);
    // { 'price[$gt]': '50' }
    // { price: { '$gt': '50' } }
    this.filterQ = queryObj;
    this.q = this.q.find(queryObj);

    return this;
  }
  sort() {
    if (this.qstring.sort) {
      const extractData = this.qstring.sort.split(",").join(" ");
      this.q = this.q.sort(extractData);
    } else {
      this.q = this.q.sort("-_id");
    }
    return this;
  }
  select() {
    if (this.qstring.fields) {
      // const extractData = this.qstring.fields.split(",").join(" ");
      const extractData = FilterField(this.qstring.fields, ["creatAt"]);
      this.q = this.q.select(extractData);
    } else {
      this.q = this.q.select("-__v");
    }
    return this;
  }

  search() {
    if (this.qstring.search) {
      const keyword = this.qstring.search;
      const Querty_data = {
        $or: [
          {
            name:mongoose.trusted( {
              $regex: `^${keyword}`,
              $options: "i",
            }),
          },
          {
            describtion:mongoose.trusted( {
              $regex: `^${keyword}`,
              $options: "i",
            }),
          },
        ],
      }; 
      this.filterQ = Querty_data;
      this.q = this.q.find(Querty_data);
    }

    return this;
  }
  pagintion() {
    let page = Math.max(1, this.qstring.page);
    let limit = Math.min(100, this.qstring.limit || 100);
    let skip = (page - 1) * limit;
    this.q = this.q.skip(skip).limit(limit);
    return this;
  }
}

module.exports = apifeature;
