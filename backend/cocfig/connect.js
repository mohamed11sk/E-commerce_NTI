const mongosse = require("mongoose");
 mongosse.set("sanitizeFilter" ,true)
const chalk = require("chalk");

const connectionDB = async () => {
  try {
    const conn = await mongosse.connect(process.env.DATABASEURL);
    console.log(
      chalk.bgBlue`Sucessfuly connect with DataBase ==>  ${conn.connection.name}`,
    );
  } catch (error) {
    console.log(chalk.bgBlue("Cant Conect Database "));
  }
};

module.exports = connectionDB;
