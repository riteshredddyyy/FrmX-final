import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Award, ExternalLink } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface CertificationViewerProps {
  farmId: string | undefined;
}

// Mock certifications - in production, fetch from API
const mockCertifications = [
  { 
    id: "1", 
    name: "Organic India", 
    verified: true, 
    expires: "Dec 2025",
    issuer: "Organic Certification Agency of India",
    details: "Certified organic farming practices without synthetic pesticides"
  },
  { 
    id: "2", 
    name: "FSSAI", 
    verified: true, 
    expires: "Jun 2026",
    issuer: "Food Safety and Standards Authority of India",
    details: "Meets all food safety and hygiene standards"
  },
  { 
    id: "3", 
    name: "ISO 22000", 
    verified: true, 
    expires: "Mar 2025",
    issuer: "International Organization for Standardization",
    details: "Food safety management system certification"
  },
  { 
    id: "4", 
    name: "Green Certified", 
    verified: false, 
    expires: "Pending",
    issuer: "Green Farming Initiative",
    details: "Environmental sustainability certification pending review"
  },
];

export function CertificationViewer({ farmId }: CertificationViewerProps) {
  const [selectedCert, setSelectedCert] = useState<typeof mockCertifications[0] | null>(null);

  return (
    <>
      <Card className="bg-white border-slate-200 p-6 shadow-sm">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-neutral-900">
          <Award className="h-5 w-5 text-emerald-600" />
          Certifications
        </h3>
        <div className="space-y-2.5">
          {mockCertifications.map((cert) => (
            <div
              key={cert.id}
              className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors border border-slate-200"
              onClick={() => setSelectedCert(cert)}
            >
              <div className="flex items-center gap-2">
                {cert.verified ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                ) : (
                  <Clock className="h-5 w-5 text-neutral-500 flex-shrink-0" />
                )}
                <div>
                  <span className="text-sm font-medium text-neutral-900">{cert.name}</span>
                  <p className="text-xs text-neutral-600">{cert.issuer}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-600">{cert.expires}</span>
                <ExternalLink className="h-3.5 w-3.5 text-neutral-500" />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Dialog open={!!selectedCert} onOpenChange={() => setSelectedCert(null)}>
        <DialogContent className="bg-white border-slate-200 text-slate-900">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-neutral-900">
              {selectedCert?.verified ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              ) : (
                <Clock className="h-5 w-5 text-neutral-500" />
              )}
              {selectedCert?.name}
            </DialogTitle>
            <DialogDescription className="text-neutral-600">
              {selectedCert?.issuer}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-neutral-700 mb-1">Status</h4>
              <Badge 
                variant={selectedCert?.verified ? "default" : "outline"}
                className={selectedCert?.verified ? "bg-emerald-600" : "border-neutral-400 text-neutral-600"}
              >
                {selectedCert?.verified ? "Verified" : "Pending"}
              </Badge>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-neutral-700 mb-1">Expiry Date</h4>
              <p className="text-neutral-900">{selectedCert?.expires}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-neutral-700 mb-1">Details</h4>
              <p className="text-neutral-600 text-sm">{selectedCert?.details}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function Clock({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
