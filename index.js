const express = require('express');
const cors = require("cors")
const bodyparser = require("body-parser");
const productRouter = require('./router/product.router');
require("dotenv").config()

const app = express()
app.use(cors())
app.use(express.json())
app.use(bodyparser.urlencoded({extended: true}))
app.set("view engine", "ejs")
app.use(express.static("public"))
const PORT = process.env.PORT || 3000


// router
app.use(productRouter)

app.listen(PORT, () =>{
    console.log(`Server is running at : http://localhost:3000/get_all_products`);
    
})