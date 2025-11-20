import { Link } from 'wouter';
import { useAuth } from '@/hooks/useAuth';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  clickable?: boolean;
  href?: string;
  variant?: 'default' | 'hero';
}

/**
 * BrandLogo - Text-based logo matching FrmX hero title styling
 * "Frm" in slate-950 (dark navy/black) + "X" in green-600
 * Pure text, no SVG icons or image files
 */
export function BrandLogo({ 
  size = 'md', 
  clickable = true,
  href,
  variant = 'default'
}: BrandLogoProps) {
  // Try to get user but handle cases where auth context might not be available
  let user = null;
  try {
    const auth = useAuth();
    user = auth.user;
  } catch (error) {
    // Auth context not available (e.g., on public pages)
    user = null;
  }

  // Determine size classes
  const sizeClasses = {
    sm: 'text-lg', // 18px
    md: 'text-xl', // 20-22px
    lg: 'text-2xl', // 24px
    xl: 'text-4xl', // 36px - navbar/footer size
    hero: 'text-6xl sm:text-7xl md:text-8xl lg:text-9xl', // hero size
  };

  // Determine default link based on auth and role
  const getDefaultLink = () => {
    if (!user) return '/';
    switch (user.role) {
      case 'admin':
        return '/admin/dashboard';
      case 'farmer':
        return '/farmer/dashboard';
      case 'buyer':
        return '/user/dashboard';
      default:
        return '/';
    }
  };

  const linkHref = href || getDefaultLink();

  // Font weight and styling based on variant
  const fontWeight = variant === 'hero' ? 'font-black' : 'font-extrabold';
  const tracking = variant === 'hero' ? 'tracking-tight' : 'tracking-tight';
  const leading = variant === 'hero' ? 'leading-none' : '';

  const logoContent = (
    <span className={`flex items-center gap-0 ${fontWeight} ${tracking} ${leading} ${sizeClasses[size]}`}>
      <span className="logo-frm text-slate-950">Frm</span>
      <span className={variant === 'hero' ? 'hero-x-wrapper' : 'logo-x-wrapper'}>
        <span className={variant === 'hero' ? 'hero-x' : 'logo-x'} style={{ color: '#4CAF50' }}>X</span>
      </span>
    </span>
  );

  if (!clickable) {
    return logoContent;
  }

  return (
    <Link href={linkHref}>
      <a className="inline-flex items-center hover:opacity-80 transition-opacity duration-200 cursor-pointer">
        {logoContent}
      </a>
    </Link>
  );
}

export default BrandLogo;
