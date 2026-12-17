import React, { useState } from 'react';
import { Upload } from 'lucide-react';

export interface PhotoPresetOption {
  label: string;
  url: string;
}

export interface EditorFeedbackProps {
  onSuccess: (msg: string) => void;
  onError: (err: unknown, fallback: string) => void;
  photoPresets?: PhotoPresetOption[];
}

export async function compressAdminPhoto(file: File, maxDim = 1200): Promise<string> {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('Please choose a JPG, PNG, or WebP photo.');
  }

  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected photo file.'));
    reader.onload = () => {
      const rawUrl = reader.result as string;
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawUrl);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        let encoded = canvas.toDataURL('image/jpeg', 0.9);
        if (encoded.length > 720000) {
          encoded = canvas.toDataURL('image/jpeg', 0.8);
        }
        if (encoded.length > 740000) {
          const scale = 0.8;
          canvas.width = Math.max(400, Math.round(width * scale));
          canvas.height = Math.max(240, Math.round(height * scale));
          const ctx2 = canvas.getContext('2d');
          if (ctx2) {
            ctx2.fillStyle = '#ffffff';
            ctx2.fillRect(0, 0, canvas.width, canvas.height);
            ctx2.drawImage(img, 0, 0, canvas.width, canvas.height);
            encoded = canvas.toDataURL('image/jpeg', 0.78);
          }
        }
        if (encoded.length > 790000) {
          reject(new Error('Image is still too large after compression. Please choose a smaller file.'));
          return;
        }
        resolve(encoded);
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

interface AdminPhotoInputProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  presets?: PhotoPresetOption[];
  required?: boolean;
  maxDim?: number;
  previewClassName?: string;
  placeholder?: string;
  onError: (err: unknown, fallback: string) => void;
  onUploaded?: (fileName: string) => void;
}

export const AdminPhotoInput: React.FC<AdminPhotoInputProps> = ({
  label,
  value,
  onChange,
  presets = [],
  required = false,
  maxDim = 1200,
  previewClassName = 'aspect-16/9',
  placeholder = 'Upload above, choose an uploaded photo, or paste public URL (https://...)',
  onError,
  onUploaded,
}) => {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    try {
      const encoded = await compressAdminPhoto(file, maxDim);
      onChange(encoded);
      onUploaded?.(file.name);
    } catch (err) {
      onError(err, 'Failed to process selected photo.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block font-bold text-stone-700">{label}</label>
      <label className="flex items-center justify-center gap-2 w-full px-3 py-2 rounded-lg border border-dashed border-[#255234]/50 bg-[#f8f4eb] hover:bg-emerald-50 text-[#255234] font-bold cursor-pointer transition-colors">
        <Upload className="w-4 h-4 shrink-0" />
        <span>
          {uploading ? 'Processing photo...' : 'Upload Photo from Device (JPG, PNG, WebP)'}
        </span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          disabled={uploading}
          onChange={(e) => void handleFileChange(e)}
          className="sr-only"
        />
      </label>

      {presets.length > 0 && (
        <select
          value={presets.some((p) => p.url === value) ? value : ''}
          onChange={(e) => {
            if (e.target.value) onChange(e.target.value);
          }}
          className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
        >
          <option value="">-- Or Reuse Uploaded Photo --</option>
          {presets.map((p) => (
            <option key={p.url} value={p.url}>
              {p.label}
            </option>
          ))}
        </select>
      )}

      {value.startsWith('data:image/') ? (
        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
          <span className="font-semibold">Uploaded photo attached (cloud-synced)</span>
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-[11px] font-bold text-red-700 hover:underline shrink-0"
          >
            Clear Photo
          </button>
        </div>
      ) : (
        <input
          type="text"
          required={required}
          maxLength={800000}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
        />
      )}

      {value && (
        <div className={`${previewClassName} rounded-lg overflow-hidden border border-stone-200 bg-stone-100`}>
          <img
            src={value}
            alt="Preview"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </div>
  );
};
