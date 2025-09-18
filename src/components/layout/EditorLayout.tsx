import { ReactNode } from 'react';

interface EditorLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export function EditorLayout({ children, title, subtitle }: EditorLayoutProps) {
  return (
    <div className="mx-auto p-8 min-w-[780px]">
      <div className="max-w-4xl mx-auto">
        {/* 헤더 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          {subtitle && <p className="text-lg text-gray-600">{subtitle}</p>}
        </div>

        {/* 메인 콘텐츠 */}
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
}
