import { useState, useEffect } from "react";
import axios from "axios";
import URLCart from "../components/URLCart";
import { Link } from "lucide-react";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const Dashboard = () => {
  const [urls, setUrls] = useState([]);
  const [newUrl, setNewUrl] = useState("");

  // Fetch all URLs on mount
  useEffect(() => {
    axios
      .get(`${BASE_URL}/api/url`)
      .then((res) => setUrls(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Shorten URL
  const handleShorten = async () => {
    if (!newUrl.trim()) return;
    try {
      const res = await axios.post(`${BASE_URL}/api/url/shorten`, {
        originalUrl: newUrl, 
      });
      setUrls([...urls, res.data]);
      setNewUrl("");
    } catch (error) {
      console.error("Error shortening URL:", error);
    }
  };

  // Delete URL
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/api/url/${id}`);
      setUrls(urls.filter((url) => url._id !== id));
    } catch (error) {
      console.error("Error deleting URL:", error);
    }
  };

  // Copy short URL
  const handleCopy = (shortUrl) => {
    navigator.clipboard.writeText(shortUrl);
    alert("Copied to clipboard!");
  };

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <div className="max-w-xl mx-auto bg-gray-800 rounded-2xl p-6 shadow-lg">
        <h1 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          <Link className="w-6 h-6 text-blue-400" />
          URL Shortener
        </h1>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Paste your long URL..."
            className="flex-1 p-3 rounded-xl bg-gray-700 text-white outline-none"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
          />
          <button
            onClick={handleShorten}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-xl font-medium"
          >
            Shorten
          </button>
        </div>
      </div>

      <div className="max-w-xl mx-auto mt-8 space-y-4">
        {urls.map((url) => (
          <URLCart
            key={url._id}
            url={url}
            onDelete={handleDelete}
            onCopy={handleCopy}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
