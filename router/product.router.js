const {Router} = require("express")
const { getAllProducts, getAOneProduct, addProduct, updateProduct, deleteProduct, register, login } = require("../controller/product.controller")

const productRouter = Router()

productRouter.get("/get_all_products", getAllProducts)
productRouter.get("/get_one_product/:id", getAOneProduct)
productRouter.post("/add_product", addProduct)
productRouter.put("/update_product/:id", updateProduct)
productRouter.delete("/delete_product/:id", deleteProduct)
productRouter.post("/register", register)
productRouter.post("/login", login)

module.exports = productRouter