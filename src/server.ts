import app from "./app";
import sequelize from "./config/database";

sequelize.authenticate().then(() => {
 console.log("Database connected");
});

app.listen(5000, () => {
 console.log("Server running on port 5000");
});