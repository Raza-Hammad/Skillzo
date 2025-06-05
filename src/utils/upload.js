import axios from "axios";

/**
 * Uploads a file to Cloudinary and returns the file URL.
 * Throws an error if upload fails.
 * @param {File} file - The file to upload
 * @returns {Promise<string>} - The uploaded file URL
 */
const upload = async (file) => {
  if (!file) throw new Error("No file provided for upload.");

  const data = new FormData();
  data.append("file", file);
  data.append("upload_preset", "gigexx");

  try {
    const res = await axios.post(
      "https://api.cloudinary.com/v1_1/jyotiraditya/image/upload",
      data
    );
    // Prefer secure_url if available
    const url = res.data.secure_url || res.data.url;
    if (!url) throw new Error("No URL returned from Cloudinary.");
    return url;
  } catch (err) {
    console.error("File upload failed:", err);
    throw err;
  }
};

export default upload;
