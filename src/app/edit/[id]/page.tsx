'use client';

import { useState, useEffect } from 'react';
import { EditorLayout } from '@/components/layout/EditorLayout';
import { NoteForm } from '@/components/editor/NoteForm';
import { type ExpiryOption } from '@/lib/constants';

interface EditNotePageProps {
  params: {
    id: string;
  };
}

export default function EditNotePage({ params }: EditNotePageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [initialData, setInitialData] = useState({
    content: '',
    password: '',
    expiry: '24h' as ExpiryOption,
  });

  useEffect(() => {
    // TODO: 노트 데이터 로드
    // const loadNote = async () => { ... }
  }, [params.id]);

  const handleSubmit = async (data: {
    content: string;
    password: string;
    expiry: ExpiryOption;
  }) => {
    setIsLoading(true);

    try {
      // TODO: 노트 수정 API 호출
      console.log('노트 수정:', { id: params.id, ...data });
    } catch (error) {
      console.error('노트 수정 실패:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    // TODO: 이전 페이지로 이동 또는 노트 상세 페이지로 이동
    window.history.back();
  };

  return (
    <EditorLayout title="노트 수정" subtitle="노트 내용을 수정하고 저장하세요">
      <NoteForm
        initialContent={initialData.content}
        initialPassword={initialData.password}
        initialExpiry={initialData.expiry}
        onSubmit={handleSubmit}
        submitButtonText="노트 수정"
        isLoading={isLoading}
        showCancelButton={true}
        onCancel={handleCancel}
      />
    </EditorLayout>
  );
}
