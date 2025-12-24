import express from "express";
import productRoute from "./routes/productRoute";

const app = express();

app.use(express.json());

// Stock route
app.use("/api", productRoute);

export default app;
const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
    console.log(`Sunucu http://172.20.10.6:${PORT} adresinde dinleniyor...`);
});


