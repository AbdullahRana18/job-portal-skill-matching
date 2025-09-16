export default function Tag({ text, active = false }: { text: string; active?: boolean }) {
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${active ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>{text}</span>
}


