export function newerIso(a?: string | Date, b?: string | Date): string | undefined;
export function gitCommitDates(repoRoot?: string): Map<string, string>;
export function sourceLastmodMap(repoRoot?: string): Map<string, string>;
export function candidateSourceFiles(pathname: string): string[];
export function lastmodForPath(
  pathname: string,
  options?: {
    repoRoot?: string;
    knownDate?: string | Date;
    gitDates?: Map<string, string>;
    sourceDates?: Map<string, string>;
  },
): string | undefined;
export function blockLastmod(
  id: string,
  timestamp: string | Date,
  options?: {
    repoRoot?: string;
    gitDates?: Map<string, string>;
  },
): string | undefined;
