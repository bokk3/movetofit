import Link from "next/link";
import { Instagram, Facebook, Mail, Phone } from "lucide-react";
import type { SocialLink, ContactInfo } from "@/types/content";

interface FooterProps {
  socialLinks: SocialLink[];
  contactInfo: ContactInfo;
  siteName?: string;
}

export function Footer({
  socialLinks,
  contactInfo,
  siteName = "Dance & Movement",
}: FooterProps) {
  // Sort social links to show Instagram (primary) first
  const sortedSocialLinks = [...socialLinks].sort((a, b) => {
    if (a.isPrimary && !b.isPrimary) return -1;
    if (!a.isPrimary && b.isPrimary) return 1;
    return 0;
  });

  const getSocialIcon = (platform: SocialLink["platform"]) => {
    switch (platform) {
      case "instagram":
        return <Instagram className="h-5 w-5" aria-hidden="true" />;
      case "facebook":
        return <Facebook className="h-5 w-5" aria-hidden="true" />;
      default:
        return null;
    }
  };

  const getSocialLabel = (platform: SocialLink["platform"]) => {
    switch (platform) {
      case "instagram":
        return "Follow us on Instagram (opens in new tab)";
      case "facebook":
        return "Follow us on Facebook (opens in new tab)";
      default:
        return "Social media (opens in new tab)";
    }
  };

  return (
    <footer className="border-t bg-muted/30" role="contentinfo">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{siteName}</h3>
            <p className="text-muted-foreground text-base">
              Dance and movement classes for all ages and abilities. Join us for
              Zumba, chair yoga, and more in a welcoming environment.
            </p>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact</h3>
            <address className="space-y-3 not-italic">
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md p-1 -m-1"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{contactInfo.email}</span>
              </a>
              {contactInfo.phone && (
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md p-1 -m-1"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{contactInfo.phone}</span>
                </a>
              )}
            </address>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Follow Us</h3>
            <div className="flex gap-4">
              {sortedSocialLinks.map((link) => (
                <Link
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={getSocialLabel(link.platform)}
                  className={`flex items-center justify-center w-11 h-11 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                    link.isPrimary
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {getSocialIcon(link.platform)}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t text-center text-base text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
