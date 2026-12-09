import { describe, expect, it } from 'vitest';
import {
  attachPlaygroundDocumentSchema,
  createPlaygroundCaseSchema,
  reviewPlaygroundDocumentSchema,
} from './playground';

describe('createPlaygroundCaseSchema', () => {
  it('accepts a valid template, title and locale', () => {
    const result = createPlaygroundCaseSchema.safeParse({ template: 'rental', title: 'Pis a l\'Eixample', locale: 'ca' });
    expect(result.success).toBe(true);
  });

  it('rejects an unknown template', () => {
    const result = createPlaygroundCaseSchema.safeParse({ template: 'other', title: 'x', locale: 'ca' });
    expect(result.success).toBe(false);
  });

  it('rejects an unknown locale', () => {
    const result = createPlaygroundCaseSchema.safeParse({ template: 'rental', title: 'x', locale: 'xx' });
    expect(result.success).toBe(false);
  });

  it('rejects an empty title', () => {
    const result = createPlaygroundCaseSchema.safeParse({ template: 'rental', title: '', locale: 'ca' });
    expect(result.success).toBe(false);
  });

  it('rejects a title over 150 characters', () => {
    const result = createPlaygroundCaseSchema.safeParse({ template: 'rental', title: 'a'.repeat(151), locale: 'ca' });
    expect(result.success).toBe(false);
  });

  it('accepts valid customDocuments', () => {
    const result = createPlaygroundCaseSchema.safeParse({
      template: 'rental',
      title: 'x',
      locale: 'ca',
      customDocuments: [{ label: 'Última nómina', quantity: 3 }],
    });
    expect(result.success).toBe(true);
  });

  it('rejects an empty customDocuments array', () => {
    const result = createPlaygroundCaseSchema.safeParse({
      template: 'rental',
      title: 'x',
      locale: 'ca',
      customDocuments: [],
    });
    expect(result.success).toBe(false);
  });

  it('rejects a customDocuments item with quantity 0', () => {
    const result = createPlaygroundCaseSchema.safeParse({
      template: 'rental',
      title: 'x',
      locale: 'ca',
      customDocuments: [{ label: 'x', quantity: 0 }],
    });
    expect(result.success).toBe(false);
  });

  it('rejects a customDocuments item with quantity over 10', () => {
    const result = createPlaygroundCaseSchema.safeParse({
      template: 'rental',
      title: 'x',
      locale: 'ca',
      customDocuments: [{ label: 'x', quantity: 11 }],
    });
    expect(result.success).toBe(false);
  });

  it('rejects a customDocuments item with an empty label', () => {
    const result = createPlaygroundCaseSchema.safeParse({
      template: 'rental',
      title: 'x',
      locale: 'ca',
      customDocuments: [{ label: '', quantity: 1 }],
    });
    expect(result.success).toBe(false);
  });
});

describe('reviewPlaygroundDocumentSchema', () => {
  it('accepts approved without a reason', () => {
    expect(reviewPlaygroundDocumentSchema.safeParse({ status: 'approved' }).success).toBe(true);
  });

  it('accepts rejected with a reason', () => {
    expect(reviewPlaygroundDocumentSchema.safeParse({ status: 'rejected', rejectionReason: 'Illegible' }).success).toBe(true);
  });

  it('rejects an unknown status', () => {
    expect(reviewPlaygroundDocumentSchema.safeParse({ status: 'pending' }).success).toBe(false);
  });
});

describe('attachPlaygroundDocumentSchema', () => {
  it('accepts a non-empty sampleFileId', () => {
    expect(attachPlaygroundDocumentSchema.safeParse({ sampleFileId: 'sample-1' }).success).toBe(true);
  });

  it('rejects an empty sampleFileId', () => {
    expect(attachPlaygroundDocumentSchema.safeParse({ sampleFileId: '' }).success).toBe(false);
  });
});
