const { uploadOnCloudinary } = require("../utils/cloudinary");

exports.uploadOnCloudinaryController = async (req, res) => {
	try {
		const localFilePath = req.file.path;
		console.log(localFilePath);

		const response = await uploadOnCloudinary(req.file.path);
        console.log(response)
		if (!response) {
			return res.status(500).json({ error: "Cloudinary upload failed" });
		}

		res.status(200).json({
			message: "File uploaded successfully",
			url: response.secure_url,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: "Something went wrong" });
	}
};
