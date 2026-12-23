export async function copyText(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
    return successMessage;
  } catch {
    return 'Виділіть текст і скопіюйте його вручну.';
  }
}
