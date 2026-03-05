import express from "express";
import cors from "cors"
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "",
    methods: ["GET", "POST"],
  }),
);
let products = [
  {
    name: "MzunayWasif",
    id: 1,
    desc: "dhjscj",
    price: 7000,
    imgUrl: "",
  },
  {
    name: "MzunayWasif",
    id: 2,
    desc: "dhjscj",
    price: 6000,
    imgUrl: "",
  },
];

app.get("/products", (req, res) => {
  res.json(products);
});
app.get("/products", (req, res) => {
  res.json(products);
});
app.post("/products", (req, res) => {
  const newProduct = req.body;
  products.push(newProduct);
  res.status(201).json(newProduct);
});
app.listen(8000, () => {
  console.log("Server is Running");
});

