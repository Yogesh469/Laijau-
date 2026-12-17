import express from "express"
import connectDB from "./config/Db.js"
import dotenv from "dotenv"
import authrouter from "./routes/AuthRoute.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import ProductRoutes from "./routes/ProductRoutes.js"
import CartRouter from "./routes/CartRoutes.js"
import OrderRouter from "./routes/OderRoutes.js"
import AddressRouter from "./routes/AddressRoutes.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Swift API!"
    });
});

app.use("/api/v1/auth", authrouter)
app.use("/api/v1/products", ProductRoutes)
app.use("/api/v1/cart", CartRouter)
app.use("/api/v1/orders", OrderRouter)
app.use("/api/v1/addresses", AddressRouter)


const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`The server is running on port ${PORT}`);
    });
};

startServer();