import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container } from '../../components/layout/Container';
import { BackgroundGrid } from '../../components/layout/BackgroundGrid';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { projects } from '../../data/projects';
import { Badge } from '../../components/ui/Badge';

const tagline = "Build, learn, and ship together on Algorand.";

const tenets = [
  'Open Source First',
  'Learn in Public',
  'Ship Small, Often',
  'Support Builders',
  'Contribute to Core',
];

const whatWeDo = [
  {
    title: 'Open Source Builds',
    description: 'Creating and maintaining open source tools and libraries for the Algorand ecosystem.',
  },
  {
    title: 'Protocol Contributions',
    description: 'Contributing to core Algorand protocol improvements and specifications.',
  },
  {
    title: 'Education + Content',
    description: 'Producing tutorials, guides, and educational content to help builders learn.',
  },
];

const howItWorks = [
  { step: 'Idea', icon: '💡' },
  { step: 'Spec', icon: '📋' },
  { step: 'Build', icon: '🔨' },
  { step: 'Share', icon: '🚀' },
];

export function Home() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <BackgroundGrid />
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Algorand Builder's Community
              </h1>
              <p className="text-xl md:text-2xl text-abc-muted mb-8">
                {tagline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/join">
                  <Button variant="primary">Join in</Button>
                </Link>
                <Link to="/feedback">
                  <Button variant="secondary">Share an idea</Button>
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    className="aspect-square bg-abc-green rounded-lg"
                    style={{ opacity: 0.3 + (i % 3) * 0.2 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* What is ABC? */}
      <section className="py-20">
        <Container>
          <SectionHeader
            title="What is ABC?"
            subtitle="ABC is a small working community focused on:"
          />
          <div className="max-w-3xl mx-auto mb-12">
            <ul className="space-y-3 text-lg">
              <li className="flex items-start">
                <span className="text-abc-green mr-3">•</span>
                <span><strong>Open source software</strong></span>
              </li>
              <li className="flex items-start">
                <span className="text-abc-green mr-3">•</span>
                <span><strong>Core protocol contributions</strong></span>
              </li>
              <li className="flex items-start">
                <span className="text-abc-green mr-3">•</span>
                <span><strong>Algorand content and education</strong></span>
              </li>
              <li className="flex items-start">
                <span className="text-abc-green mr-3">•</span>
                <span><strong>Support for builders (new and experienced)</strong></span>
              </li>
            </ul>
            <p className="mt-6 text-abc-muted">
              We're here to learn in public, help each other ship, and grow the ecosystem through practical work.
            </p>
          </div>
          <div className="grid md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {tenets.map((tenet, index) => (
              <motion.div
                key={tenet}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center">
                  <p className="font-semibold">{tenet}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* What we do */}
      <section className="py-20 bg-abc-border/20">
        <Container>
          <SectionHeader title="What we do" />
          <div className="grid md:grid-cols-3 gap-8">
            {whatWeDo.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-abc-muted">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="py-20">
        <Container>
          <SectionHeader title="How it works" />
          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {howItWorks.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{item.step}</h3>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-abc-border/20">
        <Container>
          <SectionHeader
            title="Featured Projects"
            subtitle="See what we're building"
          />
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-semibold">{project.title}</h3>
                    <Badge variant={project.status === 'Shipped' ? 'success' : 'default'}>
                      {project.status}
                    </Badge>
                  </div>
                  <p className="text-abc-muted mb-4">{project.description}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant="info">{project.category}</Badge>
                    {project.needsHelp && (
                      <Badge variant="warning">Needs Help</Badge>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/projects">
              <Button variant="secondary">View all projects</Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Callout */}
      <section className="py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="bg-abc-green/10 border-abc-green/30">
              <h2 className="text-2xl font-semibold mb-4">
                Have an idea? Tell us what you want to build.
              </h2>
              <Link to="/feedback">
                <Button variant="primary">Share your idea</Button>
              </Link>
            </Card>
          </motion.div>
        </Container>
      </section>
    </div>
  );
}

