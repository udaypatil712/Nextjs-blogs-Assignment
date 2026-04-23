import { getBlogById } from "../../lib/api";
import Header from "@/app/components/Header";

export default async function BlogPage({ params }) {
  const { id } = await params;
  const blog = await getBlogById(id);

  if (!blog) {
    return <h1 className="text-center mt-10 text-xl">Blog not found</h1>;
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />

      <div className="max-w-3xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-4 leading-snug">{blog.title}</h1>

        <div className="overflow-hidden rounded-lg mb-4">
          <img
            src={blog.image_url}
            alt={blog.title}
            className="w-full h-80 object-cover hover:scale-105 transition duration-300"
          />
        </div>

        <p className="text-sm text-gray-500 mb-4">
          Published on: {new Date(blog.published_at).toDateString()}
        </p>

        <p className="text-gray-700 leading-relaxed">{blog.summary}</p>
      </div>
    </div>
  );
}
