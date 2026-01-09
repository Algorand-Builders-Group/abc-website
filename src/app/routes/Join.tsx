import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container } from '../../components/layout/Container';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

const waysToContribute = [
  {
    title: 'Code Contributions',
    description: 'Write code, fix bugs, and add features to ABC projects.',
  },
  {
    title: 'Documentation',
    description: 'Improve docs, write guides, and make resources more accessible.',
  },
  {
    title: 'Tutorials / Walkthroughs',
    description: 'Create educational content and step-by-step guides.',
  },
  {
    title: 'Testing / Reviews',
    description: 'Test projects, review code, and provide feedback.',
  },
  {
    title: 'Idea Triage',
    description: 'Help evaluate, prioritize, and refine community ideas.',
  },
];

const coordinationChannels = [
  {
    name: 'Telegram',
    description: 'Join our Telegram group for real-time discussions',
    link: '#',
    icon: '✈️',
  },
  {
    name: 'GitHub',
    description: 'Contribute code and track issues',
    link: '#',
    icon: '📦',
  },
];

export function Join() {
  return (
    <div className="min-h-screen py-20">
      <Container>
        <SectionHeader
          title="Join ABC"
          subtitle="A home for Algorand builders"
        />

        {/* Who is this for? */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto mb-20"
        >
          <Card>
            <h2 className="text-2xl font-bold mb-4">Who is this for?</h2>
            <p className="text-abc-muted mb-4">
              ABC is for anyone interested in building on Algorand, regardless of experience level.
              Whether you're:
            </p>
            <ul className="space-y-2 text-abc-muted">
              <li className="flex items-start">
                <span className="text-abc-green mr-3">•</span>
                <span>A developer looking to contribute to open source projects</span>
              </li>
              <li className="flex items-start">
                <span className="text-abc-green mr-3">•</span>
                <span>Someone new to Algorand wanting to learn</span>
              </li>
              <li className="flex items-start">
                <span className="text-abc-green mr-3">•</span>
                <span>An experienced builder ready to share knowledge</span>
              </li>
              <li className="flex items-start">
                <span className="text-abc-green mr-3">•</span>
                <span>Interested in protocol-level contributions</span>
              </li>
            </ul>
            <p className="mt-4 text-abc-muted">
              You're welcome here. We believe in learning in public and supporting each other.
            </p>
          </Card>
        </motion.section>

        {/* Ways to contribute */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Ways to contribute</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {waysToContribute.map((way, index) => (
              <motion.div
                key={way.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <h3 className="text-xl font-semibold mb-3">{way.title}</h3>
                  <p className="text-abc-muted">{way.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Where we coordinate */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Where we coordinate</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {coordinationChannels.map((channel, index) => (
              <motion.div
                key={channel.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <div className="text-4xl mb-4">{channel.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{channel.name}</h3>
                  <p className="text-abc-muted mb-4">{channel.description}</p>
                  <a
                    href={channel.link}
                    className="text-abc-green hover:text-abc-green-dark font-medium inline-flex items-center gap-2"
                  >
                    Join →
                  </a>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Panel */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <Card className="bg-abc-green/10 border-abc-green/30 text-center">
            <h2 className="text-2xl font-semibold mb-4">Ready to get started?</h2>
            <p className="text-abc-muted mb-6">
              Join our Telegram community or explore our projects to find where you can contribute.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary">Join Telegram</Button>
              <Link to="/projects">
                <Button variant="secondary">View Projects</Button>
              </Link>
            </div>
          </Card>
        </motion.section>
      </Container>
    </div>
  );
}

