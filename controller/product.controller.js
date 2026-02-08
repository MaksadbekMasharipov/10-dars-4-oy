const { read_file, write_file } = require("../api/file-system")
const {v4} = require("uuid")
const jwt = require("jsonwebtoken") 


const getAllProducts = async (req, res) => {
    try {
     const products = read_file("product.json")
     
     res.status(200).json(products)
    }catch(error) {
        res.status(500).json({
            message: error.message
        })
        
    }
}

const getAOneProduct = async (req, res) => {
    try {
        const { id } = req.params
        const products = read_file("product.json")

        const foundedProduct = products.find((item) => item.id === id)

        if (!foundedProduct) {
            return res.json({
                message: "Not found"
            })
        }

        res.status(200).json(foundedProduct)
        
    }catch (error) {
        res.status(500).json({
            message: error.message
        })
        
    }
}

const addProduct = async (req, res) => {
    try {
        const { title, desc} = req.body
        const products = read_file("product.json")

        products.push({
            id: v4(),
            title,
            desc
        })

        write_file("product.json", products)
        res.status(200).json({
            message: "Added new product"
        })
    }catch (error) {
        res.status(500).json({
            message: error.message
        })
        
    }
}

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params
        const products = read_file("product.json")
        const { title, desc } = req.body;

        const foundedProduct = products.find((item) => item.id === id)

        if (!foundedProduct) {
            return res.json({
                message: "Not found"
            })
        }

        products.forEach((item, idx) => {
            if (item.id === id) {
                item.title = title ? title : item.title;
                item.desc = desc ? desc : item.desc;
            }
        })

        write_file("product.json", products)
        res.status(200).json({
            message: "Updated product"
        })
    }catch (error) {
        res.status(500).json({
            message: error.message
        })
        
    }
}

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params
        const products = read_file("product.json")

        const foundedProduct = products.find((item) => item.id === id)

        if (!foundedProduct) {
            return res.json({
                message: "Not found"
            })
        }

        products.forEach((item, idx) => {
            if (item.id === id) {
                products.splice(idx, 1)
            }
        })

        write_file("product.json", products)
        res.status(200).json({
            message: "Deleted product"
        })
    }catch (error) {
        res.status(500).json({
            message: error.message
        })
        
    }
}

// REGISTER
const register = (req, res) => {
  const { name, email, password } = req.body
  const users = read_file("users.json")

  const exists = users.find(u => u.email === email)
  if (exists) {
    return res.status(400).json({ message: "User already exists" })
  }

  const newUser = {
    id: v4(),
    name,
    email,
    password
  }

  users.push(newUser)
  write_file("users.json", users)

  res.status(201).json({ message: "Registered successfully" })
}

// LOGIN
const login = (req, res) => {
  const { email, password } = req.body
  const users = read_file("users.json")

  const user = users.find(
    u => u.email === email && u.password === password
  )

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" })
  }

  const token = jwt.sign(
    { id: user.id, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  )

  res.json({
    token,
    user: {
      id: user.id,
      name: user.name
    }
  })
}


module.exports = {
    getAllProducts,
    getAOneProduct,
    updateProduct,
    addProduct,
    deleteProduct,
    register,
    login
}