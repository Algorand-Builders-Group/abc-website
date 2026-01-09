import { motion } from 'framer-motion';
import { Container } from '../../components/layout/Container';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { linkSections, LinkIcon } from '../../data/links';

const iconMap: Record<LinkIcon, string> = {
  github: '📦',
  docs: '📚',
  discord: '💬',
  telegram: '✈️',
  twitter: '🐦',
  youtube: '📺',
  website: '🌐',
  book: '📖',
  code: '💻',
};

export function Links() {
  return (
    <div className="min-h-screen py-20">
      <Container>
        <SectionHeader
          title="Resources & Links"
          subtitle="Curated resources for Algorand builders"
        />

        <div className="space-y-16">
          {linkSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sectionIndex * 0.1 }}
            >
              <h2 className="text-2xl font-bold mb-6">{section.title}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.links.map((link, linkIndex) => (
                  <motion.div
                    key={link.url}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (sectionIndex * 0.1) + (linkIndex * 0.05) }}
                  >
                    <Card className="h-full flex flex-col">
                      <div className="flex items-start gap-4 mb-3">
                        <span className="text-3xl">{iconMap[link.iconKey]}</span>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-2">{link.title}</h3>
                          <p className="text-sm text-abc-muted mb-4">{link.description}</p>
                        </div>
                      </div>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto text-sm text-abc-green hover:text-abc-green-dark font-medium inline-flex items-center gap-2"
                      >
                        Visit →
                      </a>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}

