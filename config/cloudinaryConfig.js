const cloudinary = require("cloudinary").v2;
require('dotenv').config()


cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  // console.log('Cloudinary config:', cloudinary);

  if (!cloudinary) {
    console.error("Cloudinary is not initialized properly!");
    throw new Error("Cloudinary configuration error.");
  }

module.exports =cloudinary;

// Cloudinary config