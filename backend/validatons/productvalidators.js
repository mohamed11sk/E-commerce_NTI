const yup = require("yup");

const productFields = {
  name: yup
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters")
    .max(20, "Name must be at most 20 characters"),
  price: yup
    .number()
    .typeError("Price must be a number")
    .positive("Price must be positive"),
  image: yup.string().trim(),
  category: yup
    .string()
    .trim()
    .oneOf(["Sports", "clothes", "electronic"], "Category is not valid"),
  describtion: yup
    .string()
    .trim()
    .min(15, "Describtion must be at least 15 characters")
    .max(100, "Describtion must be at most 100 characters"),
};

const creatproductvalidate = yup.object({
  name: productFields.name.required("Name is required"),
  price: productFields.price.required("Price is required"),
  image: productFields.image,
  category: productFields.category.required("Category is required"),
  describtion: productFields.describtion.required("Describtion is required"),
});

const editproductvalidate = yup.object({
  name: productFields.name,
  price: productFields.price,
  category: productFields.category,
  describtion: productFields.describtion,
});

module.exports = { creatproductvalidate, editproductvalidate };
