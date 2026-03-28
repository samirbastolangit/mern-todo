const express = require("express");
const app = express();
const router = require("./router/auth-router");
const task_router = require("./router/task-router");
const connectDb = require("./utils/db");
const cors = require("cors");

require("dotenv").config();

const corsOptions = {
        origin:"http://localhost:5173",
        methods:"POST, GET, PUT, PATCH, DELETE",
        Credential:true,
};
app.use(cors(corsOptions));
app.use(express.json());
connectDb();

app.use("/api/auth", router);
app.use("/api", task_router);

app.listen(process.env.PORT,()=>{
        console.log("server started at ",process.env.PORT);
});
