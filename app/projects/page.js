import classes from "./page.module.css";
import Link from "next/link";
import {projects} from "@/projects.js";

export default function Projects() {
  return (
    <section className={classes.section}>
      <div className={classes.container}>

        {/* List */}
        <div className={classes.blogList}>
          {projects.map((project) => (
            <div key={project.id} className={classes.blogItem}>

              {/* Title */}
              <Link href={project.url} target="_blank">
                <h2 className={classes.blogItemTitle}>
                  {project.title}
                </h2>
              </Link>

              {/* Description */}
              <p className={classes.blogItemExcerpt}>
                {project.content.substring(0, 120)}...
              </p>

              {/* Tags */}
              <div className={classes.tagList}>
                <span className={classes.tag}>Next.js</span>
                <span className={classes.tag}>React.js</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}