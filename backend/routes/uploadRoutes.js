// const express = require("express");
// const multer= require("multer");
// const cloudinary= require("cloudinary").v2;
// const streamifier= require("streamifier");

// require("dotenv").config();

// //Cloudinary Configration
// cloudinary.config({
//     cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
//     api_key:process.env.CLOUDINARY_API_KEY,
//     api_secret: process.env.CLOUDINARY_API_SECRET
// })

// //Multer setup using memory storage
// // memoryStorage() means Multer stores the uploaded file in RAM instead of the disk.
// const storage= multer.memoryStorage();
// // The uploaded file will be available in req.file.buffer
// const upload= multer({ storage });

// const router= express.Router();

// // upload.single("image") — Multer middleware that expects one file with the form field name "image"
// router.post("/", upload.single("image"), async(req,res)=>{
//     try{
//         if(!req.file){
//             return res.status(400).json({ message: "No file Uploaded"})
//         }
        
//         //Function to handle the stream upload to cloudinary
//         const streamUpload = (fileBuffer)=>{
//             return new Promise((resolve, reject)=>{
//                 const stream = cloudinary.uploader.upload_stream((error, result)=>{
//                     if(result){
//                         resolve(result);
//                     }
//                     else{
//                         reject(error);
//                     }
//                 });

//                 // Use streamifier to convert file buffer to a stream

//                 streamifier.createReadStream(fileBuffer).pipe(stream);
//             });
//         };
//         //Call the streamUpload function 
//         const result = await streamUpload(req.file.buffer)
//         // Respond with the uploaded image URL
//         res.json({ imageUrl: result.secure_url});
//     }catch(error){
//             console.error(error);
//             res.status(500).json({ message: "Server Error"});
//     }
// })

// module.exports = router;





// routes/uploadRoutes.js
const express = require("express");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const streamifier = require("streamifier");
const router = express.Router();
require("dotenv").config();

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Multer setup: memory storage so file is available in req.file.buffer
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Helper: upload buffer to cloudinary using upload_stream
const streamUpload = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: process.env.CLOUDINARY_FOLDER || "luxovia" },
      (error, result) => {
        if (result) resolve(result);
        else reject(error);
      }
    );
    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
};

// POST /api/upload
router.post("/", upload.single("image"), async (req, res) => {
  try {
    console.log("Upload route hit");
    if (!req.file) {
      console.log("No file in request");
      return res.status(400).json({ message: "No file uploaded" });
    }

    console.log("File received:", {
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
    });

    const result = await streamUpload(req.file.buffer);

    // Respond with consistent JSON
    return res.json({ imageUrl: result.secure_url });
  } catch (error) {
    console.error("Upload error:", error);
    return res.status(500).json({ message: "Server error during image upload", error: error?.message });
  }
});

module.exports = router;
