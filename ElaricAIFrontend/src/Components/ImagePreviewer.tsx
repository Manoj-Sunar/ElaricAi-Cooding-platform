import React, {
  useState,
  useRef,
  useImperativeHandle,
  forwardRef,
  type ChangeEvent,
 
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export interface ImagePreviewerRef {
  triggerFileDialog: () => void;
}

export interface ImagePreviewerProps {
  onImageChange?: (images: string[]) => void;
}

const MAX_VISIBLE = 4;

const ImagePreviewer = forwardRef<ImagePreviewerRef, ImagePreviewerProps>(
  ({ onImageChange }, ref) => {
    const [images, setImages] = useState<string[]>([]);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    // ✅ Allow external trigger for file dialog
    useImperativeHandle(ref, () => ({
      triggerFileDialog: () => fileInputRef.current?.click(),
    }));

    // ✅ Handle file upload
    const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files?.length) return;

      const readers = Array.from(files).map(
        (file) =>
          new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = (ev) => resolve(ev.target?.result as string);
            reader.readAsDataURL(file);
          })
      );

      Promise.all(readers).then((newImages) => {
        const updated = [...images, ...newImages];
        setImages(updated);
        onImageChange?.(updated);
      });
    };

    // ✅ Remove image
    const handleRemoveImage = (index: number) => {
      const updated = images.filter((_, i) => i !== index);
      setImages(updated);
      onImageChange?.(updated);
    };

    return (
      <>
        {/* Hidden File Input */}
        <input
          type="file"
          accept="image/*"
          multiple
          ref={fileInputRef}
          onChange={handleFileUpload}
          className="hidden"
        />

        {/* Preview Section */}
        <AnimatePresence initial={false}>
          {images.length > 0 && (
            <motion.div
              key="image-previewer"
              layout
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: "auto", marginTop: 12 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <motion.div layout className="flex flex-wrap gap-2">
                {images.slice(0, MAX_VISIBLE).map((src, i) => (
                  <motion.div
                    key={i}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.25 }}
                    className="relative group rounded-md overflow-hidden w-[70px] h-[70px] sm:w-[90px] sm:h-[90px] md:w-[100px] md:h-[100px]"
                  >
                    <img
                      src={src}
                      alt={`Uploaded ${i + 1}`}
                      className="w-full h-full object-cover rounded-md"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://via.placeholder.com/100/202020/FFFFFF?text=Invalid";
                      }}
                    />
                    <button
                      onClick={() => handleRemoveImage(i)}
                      className="absolute top-1 right-1 bg-black/70 p-1.5 rounded-full opacity-0 group-hover:opacity-100 hover:bg-black/90 transition-all"
                      aria-label="Remove image"
                      type="button"
                    >
                      <X className="w-3 h-3 text-white" />
                    </button>

                    {i === MAX_VISIBLE - 1 && images.length > MAX_VISIBLE && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-sm font-semibold backdrop-blur-sm">
                        +{images.length - MAX_VISIBLE}
                      </div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  }
);

ImagePreviewer.displayName = "ImagePreviewer";
export default ImagePreviewer;
