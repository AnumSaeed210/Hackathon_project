import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const LearningOutcomesList = [
  {
    title: 'Understand the Fundamentals',
    description: (
      <>
        Explore the core concepts of humanoid robotics and artificial intelligence.
      </>
    ),
  },
  {
    title: 'Master Digital Twin Simulation',
    description: (
      <>
        Learn to create and utilize digital twins for robot simulation and testing.
      </>
    ),
  },
  {
    title: 'Learn NVIDIA Isaac',
    description: (
      <>
        Gain hands-on experience with the NVIDIA Isaac SDK for robotic development.
      </>
    ),
  },
  {
    title: 'Implement Humanoid Robot Control',
    description: (
      <>
        Develop control systems for complex humanoid robots.
      </>
    ),
  },
];

function LearningOutcome({ title, description }) {
  return (
    <div className={clsx('col col--6', styles.learningOutcome)}>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className={clsx('container', styles.heroContainer)}>
        <div className={styles.heroImageContainer}>
          <img src="/img/robot.jpg" alt="Robot" className={styles.heroImage} />
        </div>
        <div className={styles.heroTextContainer}>
          <Heading as="h1" className={styles.heroTitle}>
              COURSE LEARNING OUTCOMES
          </Heading>
          <p className={styles.heroSubhead}>
            FROM THE BOOK <br/><strong>{siteConfig.title.toUpperCase()}</strong>
          </p>
          <div className={styles.buttons}>
            <Link
              className="button button--primary button--lg"
              to="/docs/chapter1_introduction_to_physical_ai">
              START LEARNING
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

function LearningOutcomes() {
  return (
    <section className={styles.learningOutcomesSection}>
      <div className="container">
        <div className="row">
          {LearningOutcomesList.map((props, idx) => (
            <LearningOutcome key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Home`}
      description="Learn Physical AI Humanoid Robotics">
      <HomepageHeader />
      <main>
        <LearningOutcomes />
      </main>
    </Layout>
  );
}