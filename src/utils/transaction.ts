import sequelize from "../config/database";

export const withTransaction = async (callback: any) => {
  const transaction = await sequelize.transaction();

  try {
    const result = await callback(transaction);
    await transaction.commit();
     console.log("Transaction COMMITTED");
    return result;
  } catch (error) {
    await transaction.rollback();
     console.log("Transaction ROLLED BACK");
    throw error;
  }
};