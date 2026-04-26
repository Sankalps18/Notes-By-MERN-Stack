import express from "express";
import cors from "cors"
import dotenv from "dotenv";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

app.use(
  cors({
    origin:"http://localhost:5173",
  })
);
app.use(express.json()); //Middleware
app.use(rateLimiter);


app.use((req,res,next)=>{
  console.log("We just got a new req");
  next();
});

app.use("/api/notes", notesRoutes);

connectDB().then(()=>{
  const server = app.listen(PORT, () => {
    console.log("Server started on PORT:", PORT);
  });
});




// server.on("error", (error) => {
//   if (error.code === "EADDRINUSE") {
//     console.error(`Port ${PORT} is already in use. Stop the other server or set a different PORT in .env.`);
//     process.exit(1);
//   }

//   throw error;
// });
