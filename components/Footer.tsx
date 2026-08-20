import React from 'react';
import Link from 'next/link';
import { PenSquare, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-border/60 bg-card/40 text-foreground">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {/* Logo and tagline */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center">
              <PenSquare className="h-5 w-5 text-primary" />
              <span className="ml-2 font-display text-lg font-medium tracking-tight">BestManAI</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">Crafting unforgettable best man speeches with AI.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground">Quick Links</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/#how-it-works" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  How it Works
                </Link>
              </li>
              <li>
                <Link href="/best-man-speech-generator" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Best Man Speech Generator
                </Link>
              </li>
              <li>
                <Link href="/how-to-write-a-speech" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  How to Write a Speech
                </Link>
              </li>
              <li>
                <Link href="/best-man-speech-for-brother" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Speech for Your Brother
                </Link>
              </li>
              <li>
                <Link href="/best-man-speech-for-best-friend" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Speech for Your Best Friend
                </Link>
              </li>
              <li>
                <Link href="/best-man-speech-for-cousin" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Speech for Your Cousin
                </Link>
              </li>
              <li>
                <Link href="/funny-best-man-speech" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Funny Best Man Speech
                </Link>
              </li>
              <li>
                <Link href="/short-best-man-speech" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Short Best Man Speech
                </Link>
              </li>
              <li>
                <Link href="/bachelor-party-speech" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Bachelor Party Speech
                </Link>
              </li>
              <li>
                <Link href="/tips" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Tips
                </Link>
              </li>
              <li>
                <Link href="/twogrooms" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Tips for Two Grooms
                </Link>
              </li>
              <li>
                <Link href="/#testimonials" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/creator" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal and Contact */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground">Legal & Contact</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/terms" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                <a href="mailto:help@bestmanspeechai.com" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  help@bestmanspeechai.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-border/60 pt-8">
          <div className="flex justify-between items-center">
            <div className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} BestManAI. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
