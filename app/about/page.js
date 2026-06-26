import classes from "./page.module.css";

export default function About() {
  return (
    <section className={classes.section}>
      <div className={classes.container}>
        
        <h2 className={classes.sectionTitle}>About Me</h2>

        <div className={classes.aboutLayout}>

          {/* Avatar */}
          <div className={classes.aboutAvatarWrap}>
            <div className={classes.aboutAvatar}>
              <img src="/profile.jpg" alt="profile pic" />
            </div>
          </div>

          {/* Bio */}
          <div className={classes.aboutBio}>
            
            <p> I’m a Full-Stack Developer with a passion for creating high-performance, accessible, and visually striking web applications. My journey started with a curiosity for how things work under the hood, which evolved into a career dedicated to building tools that solve real-world problems. <br /><br /> Currently, I specialize in the Next.js and React ecosystem, focusing on delivering seamless user experiences through clean code and modern design patterns. I believe that a great website isn’t just about the stack—it’s about the intersection of utility, performance, and empathy for the user. </p> <p><strong>Hire me for developing such websites!</strong></p>
            {/* Skills */}
            <div className={classes.aboutSkillsHeading}><h2>Skills</h2></div>

            <div className={classes.techStack}>

              <div className={classes.techPill}>
                <span className={`${classes.techPillIcon} ${classes.techPillIconNextjs}`}>N</span>
                Next.js
              </div>

              <div className={classes.techPill}>
                <span className={`${classes.techPillIcon} ${classes.techPillIconReact}`}>⚛</span>
                React
              </div>

              <div className={classes.techPill}>
                <span className={`${classes.techPillIcon} ${classes.techPillIconNodejs}`}>⬢</span>
                Node.js
              </div>

              <div className={classes.techPill}>
                <span className={`${classes.techPillIcon} ${classes.techPillIconTs}`}>TS</span>
                TypeScript
              </div>

              <div className={classes.techPill}>
                <span className={`${classes.techPillIcon} ${classes.techPillIconPg}`}>🐘</span>
                PostgreSQL
              </div>

            </div>

            {/* Hobbies */}
            <div className={classes.aboutSkillsHeading}><h2>Hobbies</h2></div>

            <ul className={classes.aboutSkillsList}>
              <li>Singing and listening to music</li>
              <li>Exploring places and learning life lessons</li>
              <li>Enjoying nature and spending time with myself</li>
            </ul>

            <div className={classes.aboutSkillsHeading}><h2>Social Media</h2></div>
            <div className={classes.techStack}>
            <div className={classes.techPill}>
              <a href="https://www.linkedin.com/in/yasaswini-devi-nimmagadda-ba475b2a6/"
                 target="_blank"
                 rel="noopener noreferrer"
              >
              Linkedin
              </a>
            </div>
            <div className={classes.techPill}>
            <a href="https://github.com/yasaswini-devi-2004"
                 target="_blank"
                 rel="noopener noreferrer"
              >
              Github
              </a>
              </div>
          </div>
          </div>
        </div>

      </div>
    </section>
  );
}