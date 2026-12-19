// cspell:ignore microcms
import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format-date";
import type { News } from "@/app/_libs/microcms";
import styles from "./index.module.css";

type NewsListProps = {
  news: News[];
};

export function NewsList({ news }: NewsListProps) {
  return (
    <ul className={styles.list}>
      {news.map((article) => {
        const publishedAt = article.publishedAt ?? article.createdAt;
        const thumbnail = article.thumbnail;
        const image = thumbnail?.width && thumbnail.height
          ? {
              src: thumbnail.url,
              width: thumbnail.width,
              height: thumbnail.height,
            }
          : { src: "/no-image.png", width: 1200, height: 630 };

        return (
          <li className={styles.item} key={article.id}>
            <article>
              <Link className={styles.link} href={`/news/${article.id}`}>
                <Image
                  className={styles.image}
                  src={image.src}
                  alt=""
                  width={image.width}
                  height={image.height}
                />
                <h3>{article.title}</h3>
              </Link>
              <dl className={styles.content}>
                <div>
                  <dt>カテゴリー</dt>
                  <dd>{article.category.name}</dd>
                </div>
                {publishedAt ? (
                  <div>
                    <dt>公開日</dt>
                    <dd>
                      <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
                    </dd>
                  </div>
                ) : null}
              </dl>
              <p className={styles.description}>{article.description}</p>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
