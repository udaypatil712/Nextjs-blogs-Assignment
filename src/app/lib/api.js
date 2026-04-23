export async function getBlogs(page = 1) {
  const limit = 9;
  const offset = (page - 1) * limit;

  const res = await fetch(
    `https://api.spaceflightnewsapi.net/v4/blogs/?limit=${limit}&offset=${offset}`,
    { cache: "no-store" }
  );

  return res.json();
}

export async function getBlogById(id) {
  const res = await fetch(
    `https://api.spaceflightnewsapi.net/v4/blogs/${id}`,
    { cache: "no-store" }
  );

  return res.json();
}