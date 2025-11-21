/**
 * Certification Viewer Component
 * Display product certifications with verification
 */

import { useState } from 'react';
import { Shield, CheckCircle2, ExternalLink, Calendar, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface Certification {
  id: string;
  name: string;
  type: 'organic' | 'fair-trade' | 'gmp' | 'haccp' | 'iso' | 'fssai';
  issuer: string;
  issueDate: string;
  expiryDate: string;
  certificateNumber: string;
  verificationUrl?: string;
  status: 'valid' | 'expiring-soon' | 'expired';
}

export interface CertificationViewerProps {
  certifications: Certification[];
  productName: string;
  farmerName?: string;
  className?: string;
}

const certificationIcons: Record<Certification['type'], string> = {
  organic: '🌱',
  'fair-trade': '🤝',
  gmp: '⚗️',
  haccp: '🔬',
  iso: '📋',
  fssai: '🏛️',
};

const certificationColors: Record<Certification['type'], string> = {
  organic: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
  'fair-trade': 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  gmp: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
  haccp: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
  iso: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300',
  fssai: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
};

export function CertificationViewer({
  certifications,
  productName,
  farmerName,
  className,
}: CertificationViewerProps) {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const validCerts = certifications.filter((c) => c.status === 'valid');

  if (certifications.length === 0) return null;

  return (
    <div className={cn('space-y-2', className)}>
      {/* Certification Badges */}
      <div className="flex items-center gap-2 flex-wrap">
        <Shield className="h-4 w-4 text-green-600" />
        <span className="text-sm font-medium text-muted-foreground">
          {validCerts.length} Certifications
        </span>
      </div>

      <div className="flex gap-2 flex-wrap">
        {certifications.map((cert) => (
          <Dialog key={cert.id}>
            <DialogTrigger asChild>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCert(cert)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors',
                  certificationColors[cert.type],
                  cert.status === 'expired' && 'opacity-50 line-through'
                )}
              >
                <span>{certificationIcons[cert.type]}</span>
                <span>{cert.name}</span>
                {cert.status === 'valid' && (
                  <CheckCircle2 className="h-3 w-3" />
                )}
              </motion.button>
            </DialogTrigger>

            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <span className="text-2xl">{certificationIcons[cert.type]}</span>
                  {cert.name}
                </DialogTitle>
                <DialogDescription>
                  Certification details for {productName}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 mt-4">
                {/* Status Badge */}
                <div className="flex items-center gap-2">
                  {cert.status === 'valid' && (
                    <Badge className="bg-green-500 text-white">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                  {cert.status === 'expiring-soon' && (
                    <Badge variant="secondary" className="bg-orange-500 text-white">
                      Expiring Soon
                    </Badge>
                  )}
                  {cert.status === 'expired' && (
                    <Badge variant="destructive">Expired</Badge>
                  )}
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4 p-4 bg-accent/50 rounded-lg">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Issuer</div>
                    <div className="font-medium">{cert.issuer}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Certificate #</div>
                    <div className="font-mono text-sm">{cert.certificateNumber}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      Issue Date
                    </div>
                    <div className="font-medium">
                      {new Date(cert.issueDate).toLocaleDateString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      Expiry Date
                    </div>
                    <div className="font-medium">
                      {new Date(cert.expiryDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                {/* Farmer Info */}
                {farmerName && (
                  <div className="p-4 bg-accent/30 rounded-lg">
                    <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      Certified Producer
                    </div>
                    <div className="font-medium">{farmerName}</div>
                  </div>
                )}

                {/* Verification Link */}
                {cert.verificationUrl && (
                  <Button variant="outline" className="w-full" asChild>
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Verify Certificate Online
                    </a>
                  </Button>
                )}
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  );
}
