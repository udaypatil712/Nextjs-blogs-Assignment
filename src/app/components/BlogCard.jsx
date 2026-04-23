import Link from "next/link";

export default function BlogCard({ blog }) {
  return (
    <Link href={`/blog/${blog.id}`}>
      <div className="group border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer">
        <div className="overflow-hidden">
          <img
            src={blog.image_url}
            alt={blog.title}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>

        <div className="p-4">
          <h2 className="font-semibold text-lg mb-2 text-gray-800 group-hover:text-blue-600 transition">
            {blog.title}
          </h2>

          <p className="text-sm text-gray-500">
            {blog.summary.slice(0, 100)}...
          </p>

          <span className="inline-block mt-3 text-blue-500 text-sm font-medium group-hover:underline">
            Read More
          </span>
        </div>
      </div>
    </Link>
  );
}
