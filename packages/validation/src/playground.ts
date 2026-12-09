import { z } from 'zod';
import { LOCALES } from '@inverdocs/i18n';

const SHORT_TEXT_MAX = 150;

export const PLAYGROUND_TEMPLATES = ['rental', 'sale', 'mortgage', 'management'] as const;
export type PlaygroundTemplateId = (typeof PLAYGROUND_TEMPLATES)[number];

export const PLAYGROUND_DOCUMENT_REVIEW_STATUSES = ['approved', 'rejected'] as const;

export const createPlaygroundCaseSchema = z.object({
  template: z.enum(PLAYGROUND_TEMPLATES),
  title: z.string().trim().min(1).max(SHORT_TEXT_MAX),
  locale: z.enum(LOCALES),
});

export type CreatePlaygroundCaseInput = z.infer<typeof createPlaygroundCaseSchema>;

export const reviewPlaygroundDocumentSchema = z.object({
  status: z.enum(PLAYGROUND_DOCUMENT_REVIEW_STATUSES),
  rejectionReason: z.string().trim().max(1000).optional(),
});

export type ReviewPlaygroundDocumentInput = z.infer<typeof reviewPlaygroundDocumentSchema>;

export const attachPlaygroundDocumentSchema = z.object({
  sampleFileId: z.string().trim().min(1).max(SHORT_TEXT_MAX),
});

export type AttachPlaygroundDocumentInput = z.infer<typeof attachPlaygroundDocumentSchema>;
