import { DUMMY_NEWS } from "@/dummy_news";
import Image from "next/image";

export default async function BlogDetail({ params }) {
  const resolvedParams = await params;
  const post = DUMMY_NEWS.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    return <h2>Post cannot be found!</h2>;
  }

  return (
    <section className="section">
      <div className="container">
        <h1>{post.title}</h1>
        <p>{post.date}</p>
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "400px",
            margin: "1rem 0",
          }}
        >
          <Image
            src={`/${post.image}`}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            style={{ objectFit: "cover", borderRadius: "10px" }}
          />
        </div>
        <p>{post.content}</p>
      </div>
    </section>
  );
}
