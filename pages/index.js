import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import Link from 'next/link';
import utilStyles from '../styles/utils.module.css';
import Icons from '../components/icons';
import { Section } from '../components/section';
import styles from '../components/layout.module.css';
import Image from 'next/image';
// import linkedinIcon from '../../public/images/linkedin-outline.svg';

const name = 'Eric Zhan';

export default function Home() {
  return (
    <Layout pageName='home'>
	  <div className='text-gray-900 text-lg space-y-2'>
	  <div>
      <header className={styles.header}>
          <>
            <Image
              priority
              src="/images/eric_cropped.jpg"
              className={utilStyles.borderCircle}
              height={168}
              width={168}
              alt="Hello World!"
            />
            <h1 className={utilStyles.heading2Xl}>{name}</h1>
          </>
      </header>
	  <Icons/>
	  </div>
    <div className='space-y-10 pt-6'>
      <Section header=''>
        <p>
          Hello! I'm Eric, a junior at MIT studying 
          6-3 (Computer Science and Engineering).
          I'm currently interested in 
          studying learning algorithms and building fast robotics software.
          For fun, I like singing, playing piano, and solving puzzles.
        </p>
        <p>
          You can 
          <Link href='/resume.pdf'> <ba>find my resume here</ba></Link>.
        </p>
        <p>
        I also write acapella arrangements, which you 
        can <Link href='/acapella'><ba>find here</ba></Link>.
        </p>
      </Section>

    </div>
    </div>
    </Layout>
  );
}
