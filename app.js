import express from "express";
// const cors = require("cors");
import cors from "cors";

import complaintRoutes from "./routes/complaint.routes.js";
import logger from "./middleware/logger.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);
app.use(express.static("public"));

app.use("/complaints", complaintRoutes);

export default app;





