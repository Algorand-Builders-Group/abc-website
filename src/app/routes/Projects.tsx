import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/layout/Container';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input, Select } from '../../components/ui/Forms';
import { projects, Project, ProjectStatus, ProjectCategory } from '../../data/projects';

export function Projects() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | ''>('');
  const [categoryFilter, setCategoryFilter] = useState<ProjectCategory | ''>('');

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = !statusFilter || project.status === statusFilter;
      const matchesCategory = !categoryFilter || project.category === categoryFilter;
      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [searchQuery, statusFilter, categoryFilter]);

  const statusOptions = [
    { value: '', label: 'All Statuses' },
    { value: 'Idea', label: 'Idea' },
    { value: 'Spec', label: 'Spec' },
    { value: 'Building', label: 'Building' },
    { value: 'Shipped', label: 'Shipped' },
  ];

  const categoryOptions = [
    { value: '', label: 'All Categories' },
    { value: 'Open Source', label: 'Open Source' },
    { value: 'Core Protocol', label: 'Core Protocol' },
    { value: 'Content', label: 'Content' },
    { value: 'Education', label: 'Education' },
    { value: 'Tooling', label: 'Tooling' },
    { value: 'Other', label: 'Other' },
  ];

  const getStatusVariant = (status: ProjectStatus): 'default' | 'success' | 'warning' | 'info' => {
    switch (status) {
      case 'Shipped':
        return 'success';
      case 'Building':
        return 'info';
      case 'Spec':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <div className="min-h-screen py-20">
      <Container>
        <SectionHeader
          title="Projects"
          subtitle="Current initiatives and what we're building"
        />

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Card>
            <div className="grid md:grid-cols-3 gap-4">
              <Input
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Select
                options={statusOptions}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as ProjectStatus | '')}
              />
              <Select
                options={categoryOptions}
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as ProjectCategory | '')}
              />
            </div>
          </Card>
        </motion.div>

        {/* Project List */}
        {filteredProjects.length === 0 ? (
          <Card>
            <p className="text-center text-abc-muted py-8">
              No projects found matching your filters.
            </p>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-semibold flex-1">{project.title}</h3>
                    <Badge variant={getStatusVariant(project.status)}>
                      {project.status}
                    </Badge>
                  </div>
                  <p className="text-abc-muted mb-4 flex-1">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="default">{project.category}</Badge>
                    {project.needsHelp && (
                      <Badge variant="warning">Needs Help</Badge>
                    )}
                  </div>

                  {project.howToHelp.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm font-semibold mb-2">How to help:</p>
                      <ul className="text-sm text-abc-muted space-y-1">
                        {project.howToHelp.slice(0, 2).map((help, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-abc-green mr-2">•</span>
                            <span>{help}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-abc-border">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-abc-green hover:text-abc-green-dark"
                      >
                        GitHub →
                      </a>
                    )}
                    {project.links.docs && (
                      <a
                        href={project.links.docs}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-abc-green hover:text-abc-green-dark"
                      >
                        Docs →
                      </a>
                    )}
                    {project.links.discussion && (
                      <a
                        href={project.links.discussion}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-abc-green hover:text-abc-green-dark"
                      >
                        Discussion →
                      </a>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}

