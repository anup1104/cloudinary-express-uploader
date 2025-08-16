const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const {upload} = require("./middlewares/multer.middleware");
const { uploadOnCloudinaryController } = require("./controllers/uploadOnCloudinary.controller");


const app = express();
app.use(express.json());

app.post("/api/upload",upload.single("file"), uploadOnCloudinaryController)



app.listen(5000, () => {
    console.log("The server started on 5000 port");
});
