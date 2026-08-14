export const log = {
  info(message: string): void {
    console.log(`[${stamp()}] INFO  ${message}`);
  },
  warn(message: string): void {
    console.warn(`[${stamp()}] WARN  ${message}`);
  },
  error(message: string): void {
    console.error(`[${stamp()}] ERROR ${message}`);
  },
};

function stamp(): string {
  return new Date().toISOString().slice(11, 23);
}
