export const modelOptions = [
  { value: 'gemini-3-pro-preview', label: 'Gemini 3 Pro' },
  { value: 'gemini-3-flash-preview', label: 'Gemini 3 Flash' },
  { value: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash' },
  { value: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash Lite' },
  { value: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro' },
  { value: 'gemini-2.0-flash', label: 'Gemini 2 Flash' },
  { value: 'gemini-2.0-flash-lite', label: 'Gemini 2 Flash Lite' },
];

export function getModelLabel(value: string | null): string {
  if (!value) return '';
  return modelOptions.find(m => m.value === value)?.label || value;
}
