import { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/layout/Container';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Button } from '../../components/ui/Button';
import { Input, Textarea, Select, RadioGroup } from '../../components/ui/Forms';
import { Modal } from '../../components/ui/Modal';
import { Card } from '../../components/ui/Card';

interface FeedbackFormData {
  name: string;
  contact: string;
  builderLevel: string;
  category: string;
  title: string;
  description: string;
  links: string;
  wouldContribute: string;
  timeAvailability: string;
}

const initialFormData: FeedbackFormData = {
  name: '',
  contact: '',
  builderLevel: '',
  category: '',
  title: '',
  description: '',
  links: '',
  wouldContribute: '',
  timeAvailability: '',
};

export function Feedback() {
  const [formData, setFormData] = useState<FeedbackFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof FeedbackFormData, string>>>({});
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [submissionData, setSubmissionData] = useState<string>('');

  const builderLevels = [
    { value: '', label: 'Select level...' },
    { value: 'New', label: 'New' },
    { value: 'Intermediate', label: 'Intermediate' },
    { value: 'Advanced', label: 'Advanced' },
  ];

  const categories = [
    { value: '', label: 'Select category...' },
    { value: 'Open Source', label: 'Open Source' },
    { value: 'Core Protocol', label: 'Core Protocol' },
    { value: 'Content', label: 'Content' },
    { value: 'Education', label: 'Education' },
    { value: 'Tooling', label: 'Tooling' },
    { value: 'Other', label: 'Other' },
  ];

  const timeOptions = [
    { value: '', label: 'Select availability...' },
    { value: '1-2 hrs/wk', label: '1-2 hrs/wk' },
    { value: '3-5 hrs/wk', label: '3-5 hrs/wk' },
    { value: '5-10 hrs/wk', label: '5-10 hrs/wk' },
    { value: '10+ hrs/wk', label: '10+ hrs/wk' },
  ];

  const contributeOptions = [
    { value: 'Yes', label: 'Yes' },
    { value: 'Maybe', label: 'Maybe' },
    { value: 'No', label: 'No' },
  ];

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FeedbackFormData, string>> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    const submission = {
      ...formData,
      submittedAt: new Date().toISOString(),
    };

    // Save to localStorage
    const existing = localStorage.getItem('abc-feedback-submissions');
    const submissions = existing ? JSON.parse(existing) : [];
    submissions.push(submission);
    localStorage.setItem('abc-feedback-submissions', JSON.stringify(submissions));

    // Set submission data for display
    setSubmissionData(JSON.stringify(submission, null, 2));
    setIsSuccessModalOpen(true);
    
    // Reset form
    setFormData(initialFormData);
    setErrors({});
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(submissionData);
  };

  return (
    <div className="min-h-screen py-20">
      <Container>
        <SectionHeader
          title="What do you want to build?"
          subtitle="Share your ideas and help shape the future of ABC"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <Card>
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Name (optional)"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />

              <Input
                label="Contact (optional)"
                placeholder="Telegram / X / Email"
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              />

              <Select
                label="Builder level"
                options={builderLevels}
                value={formData.builderLevel}
                onChange={(e) => setFormData({ ...formData, builderLevel: e.target.value })}
              />

              <Select
                label="Category"
                options={categories}
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                error={errors.category}
              />

              <Input
                label="What do you want to build? *"
                placeholder="Give it a title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                error={errors.title}
                required
              />

              <Textarea
                label="Describe it *"
                placeholder="Tell us more about your idea..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                error={errors.description}
                required
              />

              <Textarea
                label="Links (optional)"
                placeholder="GitHub, docs, references..."
                value={formData.links}
                onChange={(e) => setFormData({ ...formData, links: e.target.value })}
              />

              <RadioGroup
                label="Would you contribute?"
                name="wouldContribute"
                options={contributeOptions}
                value={formData.wouldContribute}
                onChange={(value) => setFormData({ ...formData, wouldContribute: value })}
              />

              <Select
                label="Time availability"
                options={timeOptions}
                value={formData.timeAvailability}
                onChange={(e) => setFormData({ ...formData, timeAvailability: e.target.value })}
              />

              <div className="pt-4">
                <Button type="submit" variant="primary" className="w-full">
                  Submit Idea
                </Button>
              </div>
            </form>
          </Card>
        </motion.div>
      </Container>

      <Modal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        title="Submission Successful!"
      >
        <div className="space-y-4">
          <p className="text-abc-muted">
            Your idea has been saved! For MVP, we're storing submissions in localStorage.
            You can copy the JSON below to share or use for backend integration later.
          </p>
          <div className="bg-abc-fg/5 rounded-md p-4 max-h-64 overflow-y-auto">
            <pre className="text-xs font-mono text-abc-muted whitespace-pre-wrap">
              {submissionData}
            </pre>
          </div>
          <div className="flex gap-2">
            <Button variant="primary" onClick={copyToClipboard}>
              Copy JSON
            </Button>
            <Button variant="secondary" onClick={() => setIsSuccessModalOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

