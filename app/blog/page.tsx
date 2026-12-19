import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PostCard } from "@/components/PostCard";
import { getPosts } from "@/lib/posts";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "ブログ",
  description: "授業や自主学習で学んだことを記録します。",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <Container className={styles.page}>
      <header className={styles.header}>
        <h1>ブログ</h1>
        <p>制作や学習の中で得た知識や気づきを記録しています。</p>
      </header>
      <div className={styles.list}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </Container>
  );
}
