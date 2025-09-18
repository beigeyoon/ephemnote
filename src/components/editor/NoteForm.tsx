'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TiptapEditor } from '@/components/editor/TiptapEditor';
import { EXPIRY_OPTIONS, type ExpiryOption } from '@/lib/constants';

interface NoteFormProps {
  initialContent?: string;
  initialPassword?: string;
  initialExpiry?: ExpiryOption;
  onSubmit: (data: {
    content: string;
    password: string;
    expiry: ExpiryOption;
  }) => Promise<void>;
  submitButtonText: string;
  isLoading: boolean;
  showCancelButton?: boolean;
  onCancel?: () => void;
}

export function NoteForm({
  initialContent = '',
  initialPassword = '',
  initialExpiry = '24h',
  onSubmit,
  submitButtonText,
  isLoading,
  showCancelButton = false,
  onCancel,
}: NoteFormProps) {
  const [content, setContent] = useState(initialContent);
  const [password, setPassword] = useState(initialPassword);
  const [expiry, setExpiry] = useState<ExpiryOption>(initialExpiry);
  const [isPasswordEnabled, setIsPasswordEnabled] = useState(!!initialPassword);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      content,
      password: isPasswordEnabled ? password : '',
      expiry,
    });
  };

  const handlePasswordToggle = (checked: boolean) => {
    setIsPasswordEnabled(checked);
    if (!checked) {
      setPassword(''); // 체크박스 해제 시 비밀번호 초기화
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-7 gap-6">
      {/* 에디터 */}
      <div className="col-span-5">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          내용
        </label>
        <TiptapEditor
          content={content}
          onChange={setContent}
          placeholder="노트 내용을 입력하세요..."
        />
      </div>

      <div className="space-y-6 col-span-2">
        {/* 유효기간 설정 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            유효기간
          </label>
          <Select
            value={expiry}
            onValueChange={(value: ExpiryOption) => setExpiry(value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {EXPIRY_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-gray-500 mt-1">
            설정한 시간이 지나면 노트가 자동으로 삭제됩니다.
          </p>
        </div>
        {/* 비밀번호 설정 */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Checkbox
              id="password-enabled"
              checked={isPasswordEnabled}
              onCheckedChange={handlePasswordToggle}
            />
            <label
              htmlFor="password-enabled"
              className="text-sm font-medium text-gray-700 cursor-pointer"
            >
              비밀번호로 보호하기
            </label>
          </div>

          {isPasswordEnabled && (
            <div className="space-y-2">
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="비밀번호를 입력하세요"
              />
              <p className="text-xs text-gray-500">
                비밀번호를 설정하면 노트 열람 시 입력이 필요합니다.
              </p>
            </div>
          )}
        </div>

        {/* 제출 버튼 */}
        <div className="flex justify-end space-x-2">
          {showCancelButton && (
            <Button type="button" variant="outline" onClick={onCancel}>
              취소
            </Button>
          )}
          <Button type="submit" disabled={isLoading || !content.trim()}>
            {isLoading ? '처리 중...' : submitButtonText}
          </Button>
        </div>
      </div>
    </form>
  );
}
