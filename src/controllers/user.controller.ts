import { Request, Response } from "express";
import { User } from "../models";
import { getPagination, getPagingData } from "../utils/pagination";
import { buildSearchQuery } from "../utils/search";
import { withTransaction } from "../utils/transaction";
import { Transaction } from "sequelize";

export const createUser = async (req: Request, res: Response) => {

  const user = await withTransaction(async (t: Transaction) => {
    return await User.create(req.body, { transaction: t });
  });

  res.json(user);   
};


export const getUsers = async (req: Request, res: Response) => {

  const page = Number(req.query.page as string);
  const limit = Number(req.query.limit as string);
  const search = req.query.search as string;

  const { offset, limit: pageLimit } = getPagination(page, limit);

  const where = buildSearchQuery(search);

  const data = await User.findAndCountAll({
        where,
    limit: pageLimit,
    offset
  });

  const response = getPagingData(data, page, pageLimit);

  res.json(response);
};

export const updateUser = async (req: Request, res: Response) => {
 await User.update(req.body, {
  where: { id: req.params.id }
 });

 res.json({ message: "User updated" });
};

export const deleteUser = async (req: Request, res: Response) => {
 await User.destroy({
  where: { id: req.params.id }
 });

 res.json({ message: "User deleted" });
};