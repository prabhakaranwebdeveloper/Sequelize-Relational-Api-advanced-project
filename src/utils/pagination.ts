export const getPagination = (page?: number, limit?: number) => {
  const pageNumber = page && page > 0 ? page : 1;
  const pageSize = limit && limit > 0 ? limit : 10;

  const offset = (pageNumber - 1) * pageSize;

  return {
    limit: pageSize,
    offset
  };
};

export const getPagingData = (data: any, page: number, limit: number) => {
  const { count: totalItems, rows } = data;

  const currentPage = page ? page : 1;
  const totalPages = Math.ceil(totalItems / limit);

  return {
    totalItems,
    totalPages,
    currentPage,
    data: rows
  };
};