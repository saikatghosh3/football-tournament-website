'use client';

import Link from 'next/link';
import { contactInfo } from '@/lib/mock-data';
import { CircleDot, Globe, Camera } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/50 mt-16 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-2 flex items-center gap-2">
              <CircleDot className="w-6 h-6 text-accent" /> Community Football
            </h3>
            <p className="text-muted-foreground text-sm">
              Where Passion Meets Victory. Join the ultimate community football tournament.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/teams" className="text-muted-foreground hover:text-accent transition-colors">
                  Teams
                </Link>
              </li>
              <li>
                <Link href="/fixtures" className="text-muted-foreground hover:text-accent transition-colors">
                  Fixtures
                </Link>
              </li>
              <li>
                <Link href="/standings" className="text-muted-foreground hover:text-accent transition-colors">
                  Standings
                </Link>
              </li>
              <li>
                <Link href="/rankings" className="text-muted-foreground hover:text-accent transition-colors">
                  Rankings
                </Link>
              </li>
            </ul>
          </div>

          {/* Info Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">More</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/awards" className="text-muted-foreground hover:text-accent transition-colors">
                  Awards
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-muted-foreground hover:text-accent transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/history" className="text-muted-foreground hover:text-accent transition-colors">
                  History
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Contact</h4>
            <p className="text-muted-foreground text-sm mb-2">
              <a href={`tel:${contactInfo.phone}`} className="hover:text-accent transition-colors">
                {contactInfo.phone}
              </a>
            </p>
            <p className="text-muted-foreground text-sm mb-4">
              <a href={`mailto:${contactInfo.email}`} className="hover:text-accent transition-colors">
                {contactInfo.email}
              </a>
            </p>
            <div className="flex gap-3">
              <a
                href={contactInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-accent/20 border border-accent/50 flex items-center justify-center text-accent hover:bg-accent/40 transition-colors"
                aria-label="Facebook"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href={contactInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-accent/20 border border-accent/50 flex items-center justify-center text-accent hover:bg-accent/40 transition-colors"
                aria-label="Instagram"
              >
                <Camera className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>
            &copy; {currentYear} Community Football Championship. All rights reserved. | Designed with passion for the beautiful game.
          </p>
        </div>
      </div>
    </footer>
  );
}
