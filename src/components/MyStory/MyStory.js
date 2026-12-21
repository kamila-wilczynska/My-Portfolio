import React from "react";
import Navbar from "../../reusableComponents/Navbar/Navbar";
import Hero from "../../reusableComponents/Hero/Hero";
import Footer from "../../reusableComponents/Footer/Footer";
import { Link } from "react-router-dom";
import myStoryBackgroundImage2 from "../../components/assets/images/Bez nazwy-1.jpg";
import styles from "./MyStory.module.css";

function MyStory() {
  return (
    <div>
      <Navbar />
      <Hero heroImage={myStoryBackgroundImage2} />
      <div className={styles.section}>
        <div className={styles.mystory}>
          <h2>My journey into tech</h2>
          <p className={styles.mystoryContentParagraph}>
            My route into web development wasn't exactly conventional. There
            were a few detours, some mountain adventures, a career in emergency
            medicine and a move to another country along the way. Looking back,
            though, it all makes surprisingly good sense.
          </p>
          <p className={styles.mystoryContentParagraph}>
            I believe everyone has a superpower. Mine are curiosity and
            persistence. Curiosity gets me into new situations, and persistence
            helps me figure out what to do once I'm there.
          </p>
          <p className={styles.mystoryContentParagraph}>
            I studied International Security and Paramedicine, volunteered with
            a mountain rescue team, taught first aid in primary schools and took
            part in a volunteering project at an orphanage in the Democratic
            Republic of the Congo. Outside of work, curiosity led me to
            hitchhiking, scuba diving, skiing, paragliding, running a half
            marathon and experimenting with everything from painting to soap
            making.
          </p>
          <p className={styles.mystoryContentParagraph}>
            Ironically, as a child, I wasn't particularly interested in learning
            foreign languages because I never imagined leaving Poland. Life
            clearly had other plans.
          </p>

          <h3 className={styles.paragraph_header}>From saving lives to solving problems</h3>
          <p className={styles.mystoryContentParagraph}>
            After graduating, I worked as a paramedic, including on ski slopes
            during the winter. Emergency medicine taught me how to think clearly
            under pressure, communicate effectively and make decisions when
            things don't go according to plan.
          </p>
          <p className={styles.mystoryContentParagraph}>
            Interestingly, these skills also come in handy when a production
            website decides to misbehave.
          </p>
          <p className={styles.mystoryContentParagraph}>
            Moving to the UK brought a whole new set of challenges. I worked in
            pharmaceutical manufacturing before moving into the bespoke glass
            industry. Each role taught me something different about people,
            processes, responsibility and problem-solving.
          </p>
          <p className={styles.mystoryContentParagraph}>
            Around that time, I discovered an interest in creative software,
            photography and video editing. I also took the Gallup CliftonStrengths
            assessment, which helped me better understand what motivates me:
            learning, connecting ideas, understanding people and finding creative
            solutions.
          </p>
          <p className={styles.mystoryContentParagraph}>
            Technology felt like a natural place to bring all of those interests
            together.
          </p>

          <h3 className={styles.paragraph_header}>The leap into tech</h3>
          <p className={styles.mystoryContentParagraph}>
            I started teaching myself HTML, CSS, JavaScript and WordPress
            alongside a full-time job. Learning after a long working day wasn't
            always easy, and there were plenty of evenings when my code and I
            weren't on speaking terms.
          </p>
          <p className={styles.mystoryContentParagraph}>But I kept going.</p>
          <p className={styles.mystoryContentParagraph}>
            In March 2024, I joined the Full Stack Engineer Bootcamp at TechNative
            Digital in Brighton, where I developed my technical skills, worked on
            collaborative projects and gained a solid foundation in software
            development.
          </p>
          <p className={styles.mystoryContentParagraph}>
            What started as curiosity became a career.
          </p>

          <h3 className={styles.paragraph_header}>From learning to building</h3>
          <p className={styles.mystoryContentParagraph}>
            In January 2025, I joined GB News as a Junior Web Developer and later
            progressed to a Mid-Level Web Developer.
          </p>
          <p className={styles.mystoryContentParagraph}>
            Working in a fast-paced digital media environment gave me the
            opportunity to develop features for a live production website,
            integrate third-party services, build interactive campaign pages and
            work with payment, subscription and content management systems.
          </p>
          <p className={styles.mystoryContentParagraph}>
            It also taught me that writing code is only one part of being a
            developer. Understanding the problem, asking the right questions,
            collaborating with others and making sure the solution works reliably
            are just as important.
          </p>
          <p className={styles.mystoryContentParagraph}>
            One of the most rewarding things about my career change has been
            seeing something I've built being used by real people.
          </p>

          <h2 className={styles.paragraph_header}>What I bring to the team</h2>
          <p className={styles.mystoryContentParagraph}>
            <strong>Curiosity</strong> — I genuinely enjoy understanding how
            things work. Sometimes one technical question turns into five more,
            but that's usually where the interesting discoveries happen.
          </p>
          <p className={styles.mystoryContentParagraph}>
            <strong>Problem-solving</strong> — My experience across healthcare
            and technology has taught me to approach problems logically,
            investigate their causes and remain calm under pressure.
          </p>
          <p className={styles.mystoryContentParagraph}>
            <strong>Empathy and collaboration</strong> — Working with patients,
            customers, developers and cross-functional teams has helped me
            understand different perspectives and communicate effectively.
          </p>
          <p className={styles.mystoryContentParagraph}>
            <strong>Adaptability</strong> — Changing careers, moving abroad and
            working across different industries have made me comfortable
            navigating unfamiliar situations.
          </p>
          <p className={styles.mystoryContentParagraph}>
            <strong>Creativity</strong> — I enjoy connecting ideas, exploring
            alternative approaches and finding practical solutions to complex
            problems.
          </p>
          <p className={styles.mystoryContentParagraph}>
            <strong>Ownership</strong> — I like seeing things through, from
            understanding the initial requirements to implementation, testing
            and troubleshooting.
          </p>
          <p className={styles.mystoryContentParagraph}>
            My career hasn't followed a straight line, and I wouldn't change that.
            Every chapter has contributed something to the developer and person I
            am today.
          </p>
          <p className={styles.mystoryContentParagraph}>
            Now, I'm looking forward to the next challenge, working with curious
            people, building useful things and continuing to learn along the way.
          </p>
          <p className={styles.mystoryContentParagraph}>
            And if there's one thing I've learned from both paramedicine and
            programming, it's that staying calm and knowing which questions to ask
            can make all the difference.
          </p>
          <p className={styles.mystoryContentParagraph}>
            <Link to="/" className={styles.backToHome}>
              ← Back to Home
            </Link>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default MyStory;
