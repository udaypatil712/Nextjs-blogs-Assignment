import Link from "next/link";

export default function Pagination({ page }) {
    // console.log(page);
  return (
    <div className="flex justify-center gap-4 mt-6">
      {page > 1 && (
        <Link href={`/?page=${page - 1}`} className="px-4 py-2 border rounded-lg">
          Prev
        </Link>
      )}

      <Link href={`/?page=${page + 1}`} className="px-4 py-2 border rounded-lg">
        Next
      </Link>
    </div>
  );
}