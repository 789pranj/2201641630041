import { Copy, Trash2 } from "lucide-react";

const URLCart = ({ url, onDelete, onCopy }) => {
  return (
    <div className="flex items-center justify-between bg-gray-800 p-4 rounded-xl shadow-md">
      <div className="flex flex-col">
        <span className="text-gray-300 text-sm truncate">{url.originalUrl}</span>
        <a
          href={url.shortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 font-medium"
        >
          {url.shortUrl}
        </a>
      </div>
      <div className="flex gap-3">
        <button onClick={() => onCopy(url.shortUrl)} className="hover:text-green-400">
          <Copy className="w-5 h-5" />
        </button>
        <button onClick={() => onDelete(url._id)} className="hover:text-red-400">
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default URLCart;
