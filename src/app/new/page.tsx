'use client';

import { useState } from 'react';
import { EditorLayout } from '@/components/layout/EditorLayout';
import { NoteForm } from '@/components/editor/NoteForm';
import { type ExpiryOption } from '@/lib/constants';

export default function NewNotePage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: {
    content: string;
    password: string;
    expiry: ExpiryOption;
  }) => {
    setIsLoading(true);

    try {
      // TODO: 노트 생성 API 호출
      console.log('노트 생성:', data);
    } catch (error) {
      console.error('노트 생성 실패:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <EditorLayout
      title="새 노트 작성"
      subtitle="일회성 글을 작성하고 공유하세요"
    >
      <NoteForm
        onSubmit={handleSubmit}
        submitButtonText="노트 생성"
        isLoading={isLoading}
      />
    </EditorLayout>
  );
}
