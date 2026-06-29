import "dotenv/config";
import express from "express";
import propertyRoutes from "./routes/propertyRoutes.js";
const app = express();
const port = Number(process.env.PORT) || 3000;
app.use(express.json());
app.use("/api/properties", propertyRoutes);
app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
