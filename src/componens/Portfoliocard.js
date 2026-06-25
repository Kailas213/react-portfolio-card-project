import { useState } from 'react';
import ProfileHeader from './ProfileHeader';
import Bio from './Bio';
import Skills from './Skills';
import CardFooter from './CardFooter';
import './PortfolioCard.css';

const profiles = [
  {
    id: 1,
    name: 'TuteDude',
    title: 'Product Designer & Frontend Engineer',
    bio: 'I design and build calm, focused product experiences for fast-moving teams. Currently exploring AI-assisted interfaces, design systems, and high-performance UI engineering.',
    photo: 'https://i.pravatar.cc/150?img=12',
    email: 'tes1@gmail.com'
  },
  {
    id: 2,
    name: 'Kailas Kupate',
    title: 'Full Stack Developer',
    bio: 'Passionate about building scalable web applications and clean code. Currently contributing to open-source projects and exploring cloud-native architectures.',
    photo: 'https://i.pravatar.cc/150?img=33',
    email: 'tes2@gmail.com'
  },
  {
    id: 3,
    name: 'Rahul Bhole',
    title: 'UI/UX Designer',
    bio: 'Creating intuitive and beautiful user experiences. Bridging the gap between design and engineering, with a strong focus on accessibility and inclusive design.',
    photo: 'https://i.pravatar.cc/150?img=47',
    email: 'tes3@gmail.com'
  },
  {
    id: 4,
    name: 'Sagar Shinde',
    title: 'DevOps & Cloud Engineer',
    bio: 'Automating everything that can be automated. Building resilient infrastructure and CI/CD pipelines with Kubernetes, Terraform, and cloud-native tools.',
    photo: 'https://i.pravatar.cc/150?img=8',
    email: 'tes4@gmail.com'
  },
];

const skills = ['Design Systems', 'React', 'TypeScript', 'Figma', 'Prototyping', 'Accessibility'];

function PortfolioCard({ theme, onToggleTheme }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likes, setLikes] = useState(128);
  const [liked, setLiked] = useState(false);

  const profile = profiles[currentIndex];

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + profiles.length) % profiles.length);
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % profiles.length);
  };

  const handleLike = () => {
    if (liked) {
      setLikes(prev => prev - 1);
    } else {
      setLikes(prev => prev + 1);
    }
    setLiked(prev => !prev);
  };

  const handleContact = () => {
    alert(`Contacting ${profile.name}!\nEmail: ${profile.email.toLowerCase()}`);
  };

  return (
    <div className={`portfolio-card ${theme}`}>
      <ProfileHeader name={profile.name} title={profile.title} photo={profile.photo} />
      <Bio bio={profile.bio} />
      <Skills skills={skills} />
      <CardFooter
        theme={theme}
        onToggleTheme={onToggleTheme}
        currentIndex={currentIndex}
        total={profiles.length}
        onPrev={handlePrev}
        onNext={handleNext}
        likes={likes}
        liked={liked}
        onLike={handleLike}
        onContact={handleContact}
      />
    </div>
  );
}

export default PortfolioCard;
