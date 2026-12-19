const app = require("./index");
const chalk = require("chalk");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(chalk.bgBlue(`Server is Connected at port ${PORT}`));
});
