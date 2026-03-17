"use strict";

module.exports = {
 async up(queryInterface, Sequelize) {
  await queryInterface.createTable("Posts", {
   id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
   },
   title: Sequelize.STRING,
   content: Sequelize.TEXT,
   userId: {
    type: Sequelize.INTEGER,
    references: {
     model: "Users",
     key: "id"
    },
    onDelete: "CASCADE"
   },
   createdAt: Sequelize.DATE,
   updatedAt: Sequelize.DATE
  });
 },

 async down(queryInterface) {
  await queryInterface.dropTable("Posts");
 }
};