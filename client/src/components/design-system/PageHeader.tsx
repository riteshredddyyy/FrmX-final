import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronLeft } from "lucide-react";
import { Button } from "./Button";

export interface PageHeaderProps {
  title: string;
  description?: string;
  backButton?: {
    label?: string;
    onClick: () => void;
  };
  action?: React.ReactNode;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  className?: string;
}

/**
 * PageHeader Component - FrmX Design System
 * 
 * Consistent page header with:
 * - Large title (44px)
 * - Optional description
 * - Back button support
 * - Action buttons
 * - Breadcrumbs
 */
export function PageHeader({
  title,
  description,
  backButton,
  action,
  breadcrumbs,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <div className="flex items-center gap-2 text-sm text-slate-600 mb-4">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              {index > 0 && <span className="text-slate-400">/</span>}
              {crumb.href ? (
                <a href={crumb.href} className="hover:text-slate-900 transition-colors">
                  {crumb.label}
                </a>
              ) : (
                <span className="text-slate-900 font-medium">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {backButton && (
        <Button
          variant="ghost"
          size="sm"
          onClick={backButton.onClick}
          className="mb-4 -ml-2"
        >
          <ChevronLeft className="w-4 h-4" />
          {backButton.label || "Back"}
        </Button>
      )}

      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h1 className="text-4xl md:text-[44px] font-extrabold text-slate-900 tracking-tight mb-2">
            {title}
          </h1>
          {description && (
            <p className="text-lg text-slate-600 max-w-3xl">{description}</p>
          )}
        </div>
        {action && <div className="ml-6">{action}</div>}
      </div>
    </div>
  );
}

export interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

/**
 * SectionHeader Component - For section headings within pages
 */
export function SectionHeader({
  title,
  description,
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex items-start justify-between mb-6", className)}>
      <div className="flex-1">
        <h2 className="text-2xl md:text-[32px] font-bold text-slate-900 tracking-tight mb-1">
          {title}
        </h2>
        {description && (
          <p className="text-base text-slate-600">{description}</p>
        )}
      </div>
      {action && <div className="ml-6">{action}</div>}
    </div>
  );
}
