const mongoose = require("mongoose");
require("dotenv/config");
mongoose.connect('mongodb://127.0.0.1:27017/ecommerce-mongo');

return mongoose.connect(
  process.env.DB_CONNECTION,
  { useNewUrlParser: true, useUnifiedTopology: true },
  () => console.log("conected to db")
);
