import { useRef, useState } from 'react';
import { ImageIcon, Link2, Loader2, Trash2, UploadCloud } from 'lucide-react';
import { toast } from 'sonner';
import { compressImage } from '../../lib/imageTools';

/**
 * Cover photo picker: drop or choose a file, paste a link, or pick from the media library.
 * Shows a live preview and lets the admin remove the photo again.
 */
export default function CoverImageField({
  label,
  value,
  onChange,
  onOpenLibrary,
  hint,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  onOpenLibrary?: () => void;
  hint?: string;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [showUrl, setShowUrl] = useState(false);

  const handleFile = async (file?: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please choose an image file (JPG, PNG or WebP).');
      return;
    }
    setBusy(true);
    try {
      onChange(await compressImage(file));
    } catch {
      toast.error('Could not read that image. Try another file.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-[13px] font-bold text-neutral-700">{label}</label>
        <div className="flex items-center gap-3">
          {onOpenLibrary && (
            <button type="button" onClick={onOpenLibrary} className="text-[13px] text-black hover:text-black font-bold flex items-center gap-1 cursor-pointer">
              <ImageIcon size={12} /> Media library
            </button>
          )}
          <button type="button" onClick={() => setShowUrl((v) => !v)} className="text-[13px] text-neutral-700 hover:underline font-bold flex items-center gap-1 cursor-pointer">
            <Link2 size={12} /> Paste link
          </button>
        </div>
      </div>

      {value ? (
        <div className="relative aspect-[16/9] overflow-hidden border border-neutral-500 bg-neutral-200 group">
          <img src={value} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
            <button type="button" onClick={() => fileRef.current?.click()} className="px-3 py-2 bg-white text-black text-sm font-bold flex items-center gap-1.5 cursor-pointer">
              <UploadCloud size={14} /> Replace
            </button>
            <button type="button" onClick={() => onChange('')} className="px-3 py-2 bg-white text-red-700 text-sm font-bold flex items-center gap-1.5 cursor-pointer">
              <Trash2 size={14} /> Remove
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            handleFile(e.dataTransfer.files?.[0]);
          }}
          className={`w-full aspect-[16/9] border-2 border-dashed flex flex-col items-center justify-center gap-2 text-neutral-700 transition-colors cursor-pointer ${
            over ? 'border-black bg-neutral-200 text-black' : 'border-neutral-500 bg-white hover:border-black hover:text-black'
          }`}
        >
          {busy ? <Loader2 className="animate-spin" size={28} /> : <UploadCloud size={28} />}
          <span className="text-base font-semibold">{busy ? 'Preparing photo…' : 'Drop a photo here or click to upload'}</span>
          <span className="text-sm">{hint || 'JPG, PNG or WebP. It is resized automatically.'}</span>
        </button>
      )}

      {showUrl && (
        <input
          autoFocus
          placeholder="https://… (press Enter)"
          className="mt-2 w-full bg-white border border-neutral-500 px-4 py-2.5 text-sm text-black focus:ring-2 focus:ring-black/40"
          onKeyDown={(e) => {
            if (e.key !== 'Enter') return;
            e.preventDefault();
            const v = (e.currentTarget.value || '').trim().replace(/^["']|["']$/g, '');
            if (!/^(https?:\/\/|\/|data:image\/)/.test(v)) {
              toast.error('The link must start with https://');
              return;
            }
            onChange(v);
            e.currentTarget.value = '';
            setShowUrl(false);
          }}
        />
      )}

      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { handleFile(e.target.files?.[0]); e.target.value = ''; }} />
    </div>
  );
}
