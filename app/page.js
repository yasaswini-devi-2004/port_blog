import classes from "./page.module.css";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <section className={classes.hero}>
  <div className={`${classes.container} ${classes.heroLayout}`}>

    {/* LEFT */}
    <div className={classes.heroContent}>
      <div className={classes.heroEyebrow}>
        <div className={classes.heroEyebrowLine}></div>
        <div className={classes.heroEyebrowDot}></div>
      </div>

      <h1 className={classes.heroTitle}>
        I Build Efficient <br /> Web Solutions.
      </h1>

      <p className={classes.heroSubtitle}>
        Full stack Developer <span>|</span> Open To Work <span>|</span> Constant Learner
      </p>

      <div className={classes.btnGroup}>
        <Link href="/projects" className={`${classes.btn} ${classes.btnPrimary}`}>
          View My Work
        </Link>

        <Link href="/about" className={`${classes.btn} ${classes.btnGhost}`}>
          Know More about me
        </Link>
      </div>
    </div>

    {/* RIGHT */}
    <div className={classes.heroVisual}>
      <div className={classes.profileWrapper}>
        <div className={classes.profileRing}>
          <Image
            src="/image.png"
            alt="profile"
            width={220}
            height={220}
            className={classes.profileImg}
          />
        </div>
      </div>
    </div>

  </div>
</section>
  );
}