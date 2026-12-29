export const CHARACTER_LIMIT = 25_000;

export enum ResponseFormat {
  MARKDOWN = 'markdown',
  JSON = 'json',
}

export interface ToolTextResult {
  [key: string]: unknown;
  content: Array<{ type: 'text'; text: string }>;
  structuredContent?: Record<string, unknown>;
  isError?: boolean;
}

export function textResult(text: string): ToolTextResult {
  return { content: [{ type: 'text', text }] };
}

export function jsonResult<T extends Record<string, unknown>>(data: T): ToolTextResult {
  return {
    content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
    structuredContent: data,
  };
}

export function errorResult(message: string): ToolTextResult {
  return {
    content: [{ type: 'text', text: message }],
    isError: true,
  };
}

export interface PaginatedResult<T> {
  total: number;
  count: number;
  offset: number;
  has_more: boolean;
  next_offset?: number;
  items: T[];
}

/**
 * Slices `allItems` by offset/limit and shrinks `items` cleanly so the
 * serialized response stays under CHARACTER_LIMIT without truncating mid-item.
 */
export function buildCappedPage<T>(
  allItems: readonly T[],
  offset: number,
  limit: number,
  format: ResponseFormat,
  renderMarkdown: (page: PaginatedResult<T>) => string,
  extraFields: Record<string, unknown> = {},
): ToolTextResult {
  const safeOffset = Math.max(0, offset);
  const initialSlice = allItems.slice(safeOffset, safeOffset + limit);
  let slice = initialSlice;

  const makePage = (items: T[]): PaginatedResult<T> => {
    const nextOffset = safeOffset + items.length;
    const hasMore = allItems.length > nextOffset;
    return {
      total: allItems.length,
      count: items.length,
      offset: safeOffset,
      has_more: hasMore,
      ...(hasMore ? { next_offset: nextOffset } : {}),
      items,
    };
  };

  if (format === ResponseFormat.JSON) {
    let page = { ...extraFields, ...makePage(slice) };
    let serialized = JSON.stringify(page, null, 2);
    while (slice.length > 1 && serialized.length > CHARACTER_LIMIT) {
      slice = slice.slice(0, Math.ceil(slice.length / 2));
      page = { ...extraFields, ...makePage(slice) };
      serialized = JSON.stringify(page, null, 2);
    }
    return {
      content: [{ type: 'text', text: serialized }],
      structuredContent: page,
    };
  }

  let page = makePage(slice);
  let text = renderMarkdown(page);
  while (slice.length > 1 && text.length > CHARACTER_LIMIT) {
    slice = slice.slice(0, Math.ceil(slice.length / 2));
    page = makePage(slice);
    text = renderMarkdown(page);
  }
  return textResult(text);
}
