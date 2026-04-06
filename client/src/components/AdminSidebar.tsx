import React, { useState, useEffect, useRef } from "react";
import { useCMS } from "@/contexts/CMSContext";
import { X, Save, Edit3, Image as ImageIcon, Type, Trash2, RotateCcw, Upload } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { RichTextEditor } from "./ui/RichTextEditor";

export const AdminSidebar: React.FC = () => {
  const { content, updateContent, isAdminMode, setAdminMode, logout, selectedId, selectedType, defaultValue, setSelectedId, saveToLocalStorage, resetContent } = useCMS();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageDimensions, setImageDimensions] = useState<{ width: number; height: number } | null>(null);
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [isRichMode, setIsRichMode] = useState(false);

  const getValueByPath = (obj: any, path: string) => {
    return path.split('.').reduce((acc, part) => acc?.[part], obj);
  };

  const currentVal = selectedId ? getValueByPath(content, selectedId) : "";
  const resolvedVal = currentVal || defaultValue || "";
  const isImage = selectedType === "image" || selectedId?.toLowerCase().includes("image") || selectedId?.toLowerCase().includes(".img") || (typeof resolvedVal === "string" && (resolvedVal.startsWith("data:image") || resolvedVal.includes(".jpg") || resolvedVal.includes(".png")));

  // Detect image dimensions
  useEffect(() => {
    if (isImage && typeof resolvedVal === "string" && resolvedVal) {
      setIsMeasuring(true);
      const img = new Image();
      img.onload = () => {
        setImageDimensions({ width: img.naturalWidth, height: img.naturalHeight });
        setIsMeasuring(false);
      };
      img.onerror = () => {
        setImageDimensions(null);
        setIsMeasuring(false);
      };
      img.src = resolvedVal;
    } else {
      setImageDimensions(null);
    }
  }, [selectedId, resolvedVal, isImage]);

  // Detect rich mode for text fields
  useEffect(() => {
    if (selectedId && !isImage && typeof currentVal === "string") {
      const hasHtml = currentVal.includes("<") || (currentVal.length > 50 && !selectedId.includes("title")) || selectedId?.toLowerCase().includes("description");
      setIsRichMode(hasHtml);
    }
  }, [selectedId, isImage]);

  if (!isAdminMode) return null;

  const handleSave = () => {
    saveToLocalStorage();
    toast.success("Cambios guardados localmente");
  };

  const handleReset = () => {
    if (confirm("¿Estás seguro de que deseas restaurar todo el contenido a los valores predeterminados? Se perderán todos tus cambios no guardados en el archivo.")) {
      resetContent();
      toast.info("Contenido restaurado");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Por favor, sube un archivo de imagen válido.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      if (selectedId) {
        updateContent(selectedId, base64);
        toast.success("Imagen cargada exitosamente.");
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: -400 }}
        animate={{ x: 0 }}
        exit={{ x: -400 }}
        className="fixed top-0 left-0 h-screen w-80 bg-white border-r border-slate-200 shadow-2xl z-[100] flex flex-col font-body"
      >
        {/* HEADER */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-coral rounded flex items-center justify-center">
              <Edit3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-display font-bold text-ocean leading-none">Editor Admin</h2>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Radisson Riviera</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={logout}
              className="text-[10px] text-red-500 hover:text-red-600 hover:bg-red-50 font-bold uppercase tracking-tighter"
            >
              Log Out
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setAdminMode(false)}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {!selectedId ? (
            <div className="text-center py-12">
              <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Edit3 className="w-6 h-6 text-slate-300" />
              </div>
              <p className="text-sm text-slate-500">Haz clic en cualquier elemento de la web para editarlo</p>
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in slide-in-from-left-2 duration-300">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-coral uppercase tracking-wider">
                  {selectedId.includes("image") ? <ImageIcon className="w-3 h-3" /> : <Type className="w-3 h-3" />}
                  Editando: {selectedId.split('.').pop()}
                </div>
                {!isImage && (
                  <button 
                    onClick={() => setIsRichMode(!isRichMode)}
                    className={cn(
                      "text-[10px] px-2 py-1 rounded border transition-colors flex items-center gap-1 font-bold",
                      isRichMode ? "bg-coral/10 border-coral text-coral" : "bg-slate-50 border-slate-200 text-slate-400"
                    )}
                  >
                    <Edit3 className="w-2.5 h-2.5" /> {isRichMode ? "Modo Word" : "Modo Simple"}
                  </button>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="editor-input" className="text-xs text-slate-500">Contenido</Label>
                {isImage ? (
                  <div className="space-y-4">
                    {/* Image Preview in Sidebar */}
                    <div className="relative group rounded-md overflow-hidden bg-slate-100 border border-slate-200 aspect-video flex items-center justify-center">
                      <img 
                        src={resolvedVal as string} 
                        alt="Preview" 
                        className="max-w-full max-h-full object-contain"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                        <p className="text-white text-[10px] font-semibold">Previsualización</p>
                      </div>
                    </div>

                    {/* Image Info & Upload */}
                    <div className="p-4 bg-slate-50 rounded-md border border-slate-200 space-y-4">
                      {imageDimensions && (
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-slate-500">Dimensiones actuales:</span>
                          <span className="font-mono font-bold text-ocean bg-white px-2 py-1 rounded border border-slate-200 shadow-sm">
                            {imageDimensions.width} x {imageDimensions.height} px
                          </span>
                        </div>
                      )}
                      
                      <input 
                        type="file" 
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                        accept="image/*"
                        className="hidden"
                      />
                      
                      <Button 
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full bg-white hover:bg-slate-50 text-ocean border border-slate-300 h-10 text-sm flex items-center gap-2 shadow-sm"
                      >
                        <Upload className="w-4 h-4" /> Subir Imagen desde PC
                      </Button>

                      <p className="text-[11px] leading-relaxed text-slate-500">
                        <span className="font-bold text-coral">💡 Nota Importante:</span> Para un ajuste perfecto, te recomendamos subir una imagen del mismo tamaño que la original ({imageDimensions?.width || "?"}x{imageDimensions?.height || "?"}px).
                      </p>
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="editor-input" className="text-[10px] text-slate-400 uppercase tracking-tighter">URL o Base64</Label>
                      <Input
                        id="editor-input"
                        value={(currentVal as string) || (defaultValue as string) || ""}
                        onChange={(e) => updateContent(selectedId, e.target.value)}
                        className="focus-visible:ring-coral font-body text-[10px] h-8 truncate"
                      />
                    </div>
                  </div>
                ) : isRichMode ? (
                  <div className="space-y-4">
                    <RichTextEditor
                      value={currentVal as string}
                      onChange={(newVal) => updateContent(selectedId, newVal)}
                    />
                    <div className="flex items-start gap-2 p-2 bg-blue-50 border border-blue-100 rounded text-blue-700 text-[10px] leading-relaxed">
                      <div className="mt-0.5 shrink-0 uppercase tracking-tighter font-bold">INFO:</div>
                      <p>Estás usando el editor enriquecido. Puedes usar atajos como <b>Ctrl+B</b> para negrita o <b>Ctrl+I</b> para cursiva.</p>
                    </div>
                  </div>
                ) : (
                  <Input
                    id="editor-input"
                    value={currentVal as string}
                    onChange={(e) => updateContent(selectedId, e.target.value)}
                    className="focus-visible:ring-coral font-body"
                  />
                )}
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedId(null)}
                className="w-full text-slate-400 hover:text-slate-600 hover:bg-slate-50"
              >
                Cerrar edición de este elemento
              </Button>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex flex-col gap-2">
          <Button onClick={handleSave} className="w-full bg-ocean hover:bg-ocean/90 text-white font-display font-semibold flex items-center gap-2">
            <Save className="w-4 h-4" /> Guardar Cambios
          </Button>
          <Button
            variant="ghost"
            onClick={handleReset}
            className="w-full text-slate-400 hover:text-red-500 hover:bg-red-50 text-xs flex items-center gap-2"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Restaurar Predeterminados
          </Button>
          <p className="text-[9px] text-center text-slate-400">Diseño by Pacific Flow v3.0</p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
