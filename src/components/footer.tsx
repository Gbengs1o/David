import { profileData } from '@/lib/data';
import { Github, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40">
      <div className="container mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row md:px-8">
        <p className="text-sm text-muted-foreground">
          &copy; {year} Ogunkoya David. All rights reserved.
        </p>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href={profileData.githubUrl} target="_blank" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href={profileData.linkedinUrl} target="_blank" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </footer>
  );
};
