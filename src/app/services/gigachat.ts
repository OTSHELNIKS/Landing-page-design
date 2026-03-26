export async function sendMessage(message: string): Promise<string> {
  await new Promise(r => setTimeout(r, 1500));
  return `AI ответ на: "${message}"`;
}
