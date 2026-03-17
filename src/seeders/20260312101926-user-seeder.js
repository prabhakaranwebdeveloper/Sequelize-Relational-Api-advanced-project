"use strict";

module.exports = {
 async up(queryInterface) {
  await queryInterface.bulkInsert("Users", [
   {
    name: "John",
    email: "john@gmail.com",
    createdAt: new Date(),
    updatedAt: new Date()
   }
  ]);
 },

 async down(queryInterface) {
  await queryInterface.bulkDelete("Users", null, {});
 }
};