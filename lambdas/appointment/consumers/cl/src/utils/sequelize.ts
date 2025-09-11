import { Sequelize, QueryTypes } from "sequelize";

export class SequelizeService {
  public sequelize: Sequelize;
  public queryTypes = QueryTypes;

  constructor() {
    this.sequelize = new Sequelize(
      process.env.DB_NAME as string,
      process.env.DB_USER as string,
      process.env.DB_PASSWORD as string,
      {
        host: process.env.DB_HOST,
        port: parseInt(process.env.DB_PORT || "3306", 10),
        dialect: "mysql",
        logging: false,
        dialectOptions: {
          dateStrings: true,
          typeCast: true,
        },
        define: {
          timestamps: false,
        },
      }
    );
  }

  async testConnection(): Promise<void> {
    try {
      await this.sequelize.authenticate();
      console.log("Connection has been established successfully.");
    } catch (error) {
      console.error("Unable to connect to the database:", error);
      throw error;
    }
  }

  getInstance(): Sequelize {
    return this.sequelize;
  }
}
