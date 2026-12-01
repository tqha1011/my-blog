import { slugifyTag } from './posts.ts';

export interface Command {
  id: string;
  label: string;
  /** Từ khoá phụ để tìm, không hiển thị. */
  keywords?: string;
}

/** Giữ lại lệnh chứa mọi từ đã gõ, không phân biệt dấu và thứ tự. */
export function filterCommands<T extends Command>(commands: T[], query: string): T[] {
  const words = slugifyTag(query).split('-').filter(Boolean);
  return commands.filter((command) => {
    const text = slugifyTag(`${command.label} ${command.keywords ?? ''}`);
    return words.every((word) => text.includes(word));
  });
}
