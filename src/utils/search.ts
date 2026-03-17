import { Op } from "sequelize";

export const buildSearchQuery = (search?: string) => {
  if (!search) return {};

  return {
    [Op.or]: [
      { name: { [Op.like]: `%${search}%` } },
      { email: { [Op.like]: `%${search}%` } }
    ]
  };
};