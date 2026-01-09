import { Container } from './Container';

export function Footer() {
  return (
    <footer className="border-t border-abc-border mt-20 py-12">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm text-abc-muted">
              © {new Date().getFullYear()} Algorand Builder's Community (ABC)
            </p>
          </div>
          <div className="flex space-x-6">
            <a
              href="#"
              className="text-sm text-abc-muted hover:text-abc-green transition-colors"
            >
              Telegram
            </a>
            <a
              href="#"
              className="text-sm text-abc-muted hover:text-abc-green transition-colors"
            >
              GitHub
            </a>
            <a
              href="#"
              className="text-sm text-abc-muted hover:text-abc-green transition-colors"
            >
              Twitter
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

