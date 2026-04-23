import { getBlogs } from "./lib/api";
import BlogCard from "./components/BlogCard";
import Header from "./components/Header";
import Pagination from "./components/Pagination";

export default async function Home({ searchParams }) {
  const params = await searchParams;
  // console.log(params.page);
  const page = Number(params.page) || 1;
  const data = await getBlogs(page);

  return (
    <div className="min-h-screen">
      <Header />

      <div className="max-w-6xl mx-auto px-4 pt-6">
        <h2 className="text-2xl font-bold mb-2 text-gray-800">Latest Blogs</h2>
        <p className="text-gray-500 text-sm">
          Explore recent articles and updates
        </p>
      </div>

      <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.results.map((blog) => (
          <div key={blog.id} className="animate-fadeIn">
            <BlogCard blog={blog} />
          </div>
        ))}
      </div>

      <Pagination page={page} />
    </div>
  );
}
