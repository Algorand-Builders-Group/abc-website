export type LinkIcon = 'github' | 'docs' | 'discord' | 'telegram' | 'twitter' | 'youtube' | 'website' | 'book' | 'code';

export interface Link {
  title: string;
  description: string;
  url: string;
  iconKey: LinkIcon;
}

export interface LinkSection {
  title: string;
  links: Link[];
}

export const linkSections: LinkSection[] = [
  {
    title: 'Official Algorand',
    links: [
      {
        title: 'Algorand Foundation',
        description: 'Official website of the Algorand Foundation',
        url: 'https://algorand.foundation',
        iconKey: 'website',
      },
      {
        title: 'Algorand Developer Portal',
        description: 'Comprehensive developer resources and documentation',
        url: 'https://developer.algorand.org',
        iconKey: 'docs',
      },
      {
        title: 'Algorand GitHub',
        description: 'Official Algorand repositories and source code',
        url: 'https://github.com/algorand',
        iconKey: 'github',
      },
    ],
  },
  {
    title: 'Dev Tooling',
    links: [
      {
        title: 'AlgoKit',
        description: 'Official Algorand development toolkit',
        url: 'https://github.com/algorandfoundation/algokit-cli',
        iconKey: 'code',
      },
      {
        title: 'Algorand Sandbox',
        description: 'Local development environment for Algorand',
        url: 'https://github.com/algorand/sandbox',
        iconKey: 'code',
      },
      {
        title: 'AlgoSDK',
        description: 'JavaScript SDK for Algorand',
        url: 'https://github.com/algorand/js-algorand-sdk',
        iconKey: 'github',
      },
    ],
  },
  {
    title: 'Learning',
    links: [
      {
        title: 'Algorand Developer Docs',
        description: 'Official documentation and guides',
        url: 'https://developer.algorand.org/docs',
        iconKey: 'book',
      },
      {
        title: 'Algorand University',
        description: 'Free courses on Algorand development',
        url: 'https://www.algorand.com/resources/education',
        iconKey: 'book',
      },
      {
        title: 'Algorand Cookbook',
        description: 'Code examples and recipes',
        url: 'https://developer.algorand.org/docs/get-details/dapps/smart-contracts/frontend/sdks/',
        iconKey: 'book',
      },
    ],
  },
  {
    title: 'Community',
    links: [
      {
        title: 'Algorand Discord',
        description: 'Join the official Algorand Discord server',
        url: 'https://discord.gg/algorand',
        iconKey: 'discord',
      },
      {
        title: 'Algorand Forum',
        description: 'Community discussions and Q&A',
        url: 'https://forum.algorand.org',
        iconKey: 'website',
      },
      {
        title: 'Algorand Reddit',
        description: 'r/algorand community',
        url: 'https://reddit.com/r/algorand',
        iconKey: 'website',
      },
    ],
  },
  {
    title: 'Repos',
    links: [
      {
        title: 'go-algorand',
        description: 'Algorand protocol implementation in Go',
        url: 'https://github.com/algorand/go-algorand',
        iconKey: 'github',
      },
      {
        title: 'py-algorand-sdk',
        description: 'Python SDK for Algorand',
        url: 'https://github.com/algorand/py-algorand-sdk',
        iconKey: 'github',
      },
      {
        title: 'algorand-smart-contracts',
        description: 'Smart contract examples and templates',
        url: 'https://github.com/algorandfoundation/smart-contracts',
        iconKey: 'github',
      },
    ],
  },
  {
    title: 'ABC Socials',
    links: [
      {
        title: 'ABC Telegram',
        description: 'Join the ABC Telegram community',
        url: '#',
        iconKey: 'telegram',
      },
      {
        title: 'ABC GitHub',
        description: 'ABC organization repositories',
        url: '#',
        iconKey: 'github',
      },
      {
        title: 'ABC Twitter',
        description: 'Follow ABC on Twitter',
        url: '#',
        iconKey: 'twitter',
      },
    ],
  },
];

