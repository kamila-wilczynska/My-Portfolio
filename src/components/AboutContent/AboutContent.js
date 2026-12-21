import React from "react";
import { Link, useNavigate } from "react-router-dom";
import myPicture from "../assets/images/photoCV-copy.jpg";
import project1 from "../assets/images/chaos.png";
import project2 from "../assets/images/trello.png";
import project3 from "../assets/images/group-project.jpg";
import contact from "../assets/images/contact.jpg";
import hobbies from "../assets/images/hobbies.jpg";
import styles from "./AboutContent.module.css";
import "../../index.css";

function AboutContent() {
  const navigate = useNavigate();

  const handleClick = (path) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <div className={styles.about}>
      <div className={styles.section}>
        <div className={styles.text_left}>
          <h2>Who Am I?</h2>
          <h3>Hello, I'm Kamila!</h3>
          <p className={styles.about_content_paragraph}>
            I'm a Web Developer with a curious mind, a creative streak and a soft
            spot for solving problems that don't come with instructions.
            <br />
            My journey into tech started with a Full Stack Developer Bootcamp and
            quickly took me into the fast-paced world of digital media. At GB
            News, I progressed from Junior to Mid-Level Web Developer, working on
            a live production website, building new features, integrating
            third-party systems and figuring out why things sometimes work
            perfectly in testing but mysteriously break in production.
            <br />
            I particularly enjoy turning complex requirements into simple,
            intuitive digital experiences.
            <br />
            Curious about how I went from paramedicine to programming? There's a{" "}
            <strong
              className={styles.yellow}
              onClick={() => handleClick("/mystory")}
            >
              story
            </strong>
            {" "}behind that, too.
          </p>
        </div>
        <div className={styles.image_right}>
          <img src={myPicture} alt="Kamila" className={styles.img} />
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.image_left}>
          <div className={styles.img_container}>
            <img
              src={project3}
              alt="Project Experience"
              className={`${styles.img} ${styles.img1}`}
            />
            <img
              src={project2}
              alt="Agile Practices"
              className={`${styles.img} ${styles.img2}`}
            />
            <img
              src={project1}
              alt="Project Experience"
              className={`${styles.img} ${styles.img3}`}
            />
          </div>
        </div>
        <div className={styles.text_right}>
          <h2>About me</h2>
          <p className={styles.about_content_paragraph}>
            <span>Building things that people actually use</span>
            <br />
            My commercial experience includes developing interactive web
            features, campaign pages, booking experiences and personalised user
            journeys. I enjoy taking an idea from an initial concept to a working
            solution that real people can use.
            <br />
            <span>Making systems talk to each other</span>
            <br />
            I've worked with REST APIs, CMS platforms, payment systems,
            subscription services and third-party integrations. Making different
            systems work together is sometimes like organising a group holiday 
            everyone has different requirements, but somehow they all need to
            arrive at the same destination.
            <br />
            <span>The detective side of development</span>
            <br />
            Debugging is one of my favourite parts of development. I enjoy
            investigating technical issues, finding their root causes and
            understanding not just how to fix something, but why it stopped
            working in the first place.
            <br />
            <span>Beyond the code</span>
            <br />
            Working in a commercial environment has taught me that development is
            about much more than writing code. It involves understanding business
            needs, communicating with different teams, testing solutions and
            balancing technical decisions with the experience of the end user.
            <br />
            <span>Always learning</span>
            <br />
            My technical toolkit includes HTML, CSS, JavaScript, Jinja, REST APIs
            and Git, alongside a foundation in React, Node.js and PostgreSQL. I'm
            currently exploring Python and AI-assisted development. There's always
            something new to discover which is probably why my list of things to
            learn never gets any shorter.
          </p>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.text_left}>
          <h2>Outside of coding</h2>
          <p className={styles.about_content_paragraph}>
            When I'm not staring at a screen trying to figure out why something
            isn't working, you'll probably find me outdoors, travelling or doing
            something creative.
            <br />
            I love photography, video editing and painting, especially when
            travelling somewhere new. I'm also happiest when staying active,
            whether that's cycling, skiing, scuba diving or exploring the
            mountains.
            <br />
            I enjoy reading biographies and popular science books, mostly because
            I'm fascinated by how people think, what drives them and how much
            there is still to discover.
            <br />
            I'm equally happy exploring somewhere halfway across the world or
            spending an afternoon getting lost in a good book.
          </p>
        </div>
        <div className={styles.image_right}>
          <img src={hobbies} alt="Hobbies" className={styles.img} />
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.image_left}>
          <img src={contact} alt="Contact" className={styles.img} />
        </div>
        <div className={styles.text_right}>
          <h2>Let's Connect!</h2>
          <p>
            I'm looking for my next opportunity to build meaningful digital
            experiences, solve interesting technical challenges and work with
            people who enjoy what they do.
            <br />
            I bring hands-on commercial experience, curiosity, creativity and a
            background that has taught me to stay calm when things don't quite go
            according to plan.
            <br />
            If you're looking for someone who enjoys solving problems, takes
            ownership and isn't afraid to ask questions, I'd love to hear from
            you.
            <br />
            Bonus points if your team appreciates a good sense of humour —
            especially when the code refuses to cooperate.
            <br />
            <strong>Let's build something good together!</strong>
          </p>
          <Link to="/contact">
            <button className="btn btn-primary">CONTACT</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AboutContent;
