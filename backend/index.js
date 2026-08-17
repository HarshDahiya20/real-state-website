
const mongoose = require('mongoose');

let express = require("express")
require("dotenv").config()
let cors = require("cors")

const { kasturiRouter } = require('./App/routes/kasturiRoutes');

let App = express()

App.use(cors())
App.use(express.json())

// -------------------------------- Admin Routes ------------------------------

// Kasturi Properties static folders
App.use("/uploads/properties", express.static("uploads/properties"))
App.use("/uploads/kasturi-testimonials", express.static("uploads/kasturi-testimonials"))

// ------------------------------Web Routes------------------------------

App.use("/kasturi-api", kasturiRouter)

mongoose.connect(`mongodb://127.0.0.1:27017/${process.env.DBNAME}`)
  .then((res) => {
    App.listen(process.env.PORT, async () => {
      console.log("Server running on port", process.env.PORT);
    })
  })


