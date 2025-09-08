import Url from "../model/Url.js";
import { generateCode } from "../utils/generateCode.js";

export const shortenUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;
    const shortCode = generateCode();

    const url = new Url({ originalUrl, shortCode });
    await url.save();

    res.json({
      _id: url._id,
      originalUrl: url.originalUrl,
      shortUrl: `${process.env.BASE_URL}/${shortCode}`,
      createdAt: url.createdAt,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const getAllUrls = async (req, res) => {
  try {
    const urls = await Url.find();
    const result = urls.map(u => ({
      _id: u._id,
      originalUrl: u.originalUrl,
      shortUrl: `${process.env.BASE_URL}/${u.shortCode}`,
      createdAt: u.createdAt,
    }));
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const deleteUrl = async (req, res) => {
  try {
    const { id } = req.params;
    const url = await Url.findByIdAndDelete(id);
    if (!url) return res.status(404).json({ message: "URL not found" });

    res.json({ message: "URL deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const redirectUrl = async (req, res) => {
  try {
    const { code } = req.params;
    const url = await Url.findOne({ shortCode: code });
    if (!url) return res.status(404).send("URL not found");

    res.redirect(url.originalUrl);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};
