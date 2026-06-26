import { DUMMY_NEWS } from "@/dummy_news";
import classes from "./page.module.css";
import Link from "next/link";
import Image from "next/image";

export default function Blog(){
    return(
        <section className={classes.section}>
            <div className={classes.container}>
                <div className={classes.projectsHeader}>
                    <h2>Blog Posts</h2>
                </div>
                <div className={classes.projectsGrid}>
                    {DUMMY_NEWS.map((post)=>(
                        <Link key={post.id} href={`/blog/${post.slug}`}>
                        <div className={classes.card}>
                            <div className={classes.cardImage}>
                                <Image
                                src={`/${post.image}`}
                                alt={post.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                />
                            </div>
                            <div className={classes.cardBody}>
                                <h3 className={classes.cardTitle}>{post.title}</h3>
                                <p className={classes.cardDesc}>
                                    {post.content.substring(0,51)}....
                                </p>
                                <small>{post.date}</small>
                            </div>
                        </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}