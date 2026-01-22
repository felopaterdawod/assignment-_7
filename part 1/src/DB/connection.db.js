import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
  "bsswsol9vorm0ftip2ll",
  "uk9c0wvqdgkxiwwo",
  "FQFU5T6uCRj2NFoBYTiq",
  {
    host: "bsswsol9vorm0ftip2ll-mysql.services.clever-cloud.com",
    port: "3306",
    dialect: "mysql",
  }
);

export const checkDBConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};


export const syncDBConnection = async () => {
  try {
    const result = await sequelize.sync({alter:false , force:false});
    console.log("Connection has been established successfully.");
    // console.log(result);
    

  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};
