import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">EphemNote</h1>
        <p className="text-xl text-gray-600 mb-8">
          마크다운 기반 일회성 글 공유 서비스
        </p>
        <p className="text-lg text-gray-500 mb-12">
          글을 작성하면 짧은 URL이 발급되고, 지정한 유효기간이 지나면 자동으로
          소멸됩니다.
        </p>

        <div className="space-y-4">
          <Button size="lg" asChild>
            <Link href="/new">새 노트 작성하기</Link>
          </Button>

          <div className="text-sm text-gray-400">
            로그인 없이 바로 시작하세요
          </div>
        </div>
      </div>
    </div>
  );
}
