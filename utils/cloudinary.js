const { v2 } = require("cloudinary");
const fs = require("fs");

const cloudinary = v2;
// require("dotenv").config();

cloudinary.config({
	cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
	api_key: process.env.CLOUDINARY_API_KEY,
	api_secret: process.env.CLOUDINARY_API_SECRET,
});

exports.uploadOnCloudinary = async (localFilePath) => {
	try {
		if (!localFilePath) return null;
		const response = await cloudinary.uploader.upload(localFilePath, {
			resource_type: "auto",
		});
        console.log(response.url);
        return response;

	} catch (error) {
        fs.unlinkSync(localFilePath);
        return null;
    }
};
