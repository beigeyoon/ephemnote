export function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-gray-600">
          <p className="text-sm">EphemNote - 일회성 마크다운 글 공유 서비스</p>
          <p className="text-xs mt-2 text-gray-500">
            글을 작성하면 짧은 URL이 발급되고, 지정한 유효기간이 지나면 자동으로
            소멸됩니다.
          </p>
        </div>
      </div>
    </footer>
  );
}
