import Image from 'next/image';
import Link from 'next/link';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { profileData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';

export const Hero = () => {
  return (
    <section id="home" className="flex flex-col-reverse items-center gap-12 md:flex-row md:gap-16">
      <div className="flex flex-1 flex-col items-center gap-4 text-center md:items-start md:text-left">
        <h1 className="font-headline text-4xl font-bold tracking-tight lg:text-5xl">
          {profileData.name}
        </h1>
        <p className="text-xl text-primary">{profileData.title}</p>
        <p className="max-w-xl text-muted-foreground">{profileData.bio}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
          <Button variant="ghost" size="sm" asChild>
            <Link href={`mailto:${profileData.email}`}>
              <Mail className="mr-2 h-4 w-4" />
              {profileData.email}
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href={`tel:${profileData.phone}`}>
              <Phone className="mr-2 h-4 w-4" />
              {profileData.phone}
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href={profileData.githubUrl} target="_blank">
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href={profileData.linkedinUrl} target="_blank">
              <Linkedin className="mr-2 h-4 w-4" />
              LinkedIn
            </Link>
          </Button>
        </div>
      </div>
      <div className="relative">
        <Avatar className="h-48 w-48 lg:h-64 lg:w-64">
           <Image
            src={profileData.profilePicture.imageUrl}
            alt={profileData.profilePicture.description}
            width={400}
            height={400}
            priority
            data-ai-hint={profileData.profilePicture.imageHint}
            className="object-cover"
          />
          <AvatarFallback>{profileData.name.charAt(0)}</AvatarFallback>
        </Avatar>
         <div className="absolute -bottom-2 -right-2 h-16 w-16 rounded-full bg-primary/80" />
         <div className="absolute -top-2 -left-2 h-16 w-16 rounded-full bg-primary/80" />
      </div>
    </section>
  );
};
