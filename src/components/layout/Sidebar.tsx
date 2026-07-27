import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Dashboard', icon: '📊' },
    { href: '/courses', label: 'Courses', icon: '📚' },
    { href: '/teachers', label: 'Teachers', icon: '👨‍🏫' },
    { href: '/visa-applications', label: 'Visa Applications', icon: '✈️' },
  ];

  return (
    <div className="w-64 bg-white border-r border-[#e2e8f0] flex flex-col h-full shadow-sm">
      <div className="p-6 border-b border-[#e2e8f0]">
        <h1 className="text-xl font-bold text-[#0ea5e9]">ADMIN PORTAL</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                isActive
                  ? 'bg-[#0ea5e9] bg-opacity-10 text-[#0ea5e9] font-medium'
                  : 'text-[#475569] hover:bg-[#f8fafc] hover:text-[#0f172a]'
              }`}
            >
              <span className="text-lg">{link.icon}</span>
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-[#e2e8f0]">
        <Link
          href="/login"
          className="flex items-center gap-3 px-4 py-3 text-[#475569] hover:bg-[#f8fafc] hover:text-[#0f172a] rounded-md transition-colors"
        >
          <span>🚪</span>
          Logout
        </Link>
      </div>
    </div>
  );
}
