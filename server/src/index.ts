import "dotenv/config";
import express from "express";
import cors from "cors";
import propertyRoutes from "./routes/propertyRoutes.js";

const app = express();
app.use(cors({ origin: "http://localhost:5005" }));
const port = Number(process.env.PORT) || 3001;

app.use(express.json());
app.use("/api/properties", propertyRoutes);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
