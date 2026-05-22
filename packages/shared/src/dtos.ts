export interface CreatePostDto {
  organizationId: string;
  accountId: string;
  content: string;
  mediaUrls?: string[];
  scheduledFor?: Date;
}

export interface UpdatePostDto {
  content?: string;
  mediaUrls?: string[];
  scheduledFor?: Date;
  status?: 'DRAFT' | 'SCHEDULED' | 'PUBLISHED' | 'FAILED';
}
