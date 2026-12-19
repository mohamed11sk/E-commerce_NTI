const FilterField = (fields, FilterFieldBlock = []) => {
  const excludedFields = ["isdeleted", "__v"];

  const blacklist = [...excludedFields, ...FilterFieldBlock];

  return fields
    .split(",")
    .filter((f) => !blacklist.includes(f))
    .join(" ");
};

module.exports = FilterField;
