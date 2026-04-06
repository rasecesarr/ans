import React, { useRef, useEffect, useState } from "react";
import { 
  Bold, Italic, Underline, List, ListOrdered, 
  Type, Eraser, AlignLeft, AlignCenter, AlignRight 
} from "lucide-react";
import { cn } from "@/lib/utils";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({ 
  value, 
  onChange,
  className 
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  // Sync value to editor if it changes from outside
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || "";
    }
  }, [value]);

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const execCommand = (command: string, arg?: string) => {
    document.execCommand(command, false, arg);
    handleInput();
    editorRef.current?.focus();
  };

  const ToolbarButton = ({ 
    onClick, 
    icon: Icon, 
    label 
  }: { 
    onClick: () => void, 
    icon: any, 
    label: string 
  }) => (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
      className="p-1.5 hover:bg-slate-100 rounded text-slate-600 transition-colors"
      title={label}
    >
      <Icon className="w-4 h-4" />
    </button>
  );

  return (
    <div className={cn(
      "border rounded-md overflow-hidden bg-white shadow-sm transition-all duration-200",
      isFocused ? "ring-2 ring-coral/20 border-coral" : "border-slate-200",
      className
    )}>
      {/* TOOLBAR */}
      <div className="flex flex-wrap gap-0.5 p-1 bg-slate-50 border-b border-slate-100 items-center">
        <ToolbarButton onClick={() => execCommand("bold")} icon={Bold} label="Negrita" />
        <ToolbarButton onClick={() => execCommand("italic")} icon={Italic} label="Cursiva" />
        <ToolbarButton onClick={() => execCommand("underline")} icon={Underline} label="Subrayado" />
        
        <div className="w-px h-4 bg-slate-200 mx-1" />
        
        <ToolbarButton onClick={() => execCommand("insertUnorderedList")} icon={List} label="Lista de Viñetas" />
        <ToolbarButton onClick={() => execCommand("insertOrderedList")} icon={ListOrdered} label="Lista Numerada" />
        
        <div className="w-px h-4 bg-slate-200 mx-1" />
        
        <ToolbarButton onClick={() => execCommand("justifyLeft")} icon={AlignLeft} label="Alinear Izquierda" />
        <ToolbarButton onClick={() => execCommand("justifyCenter")} icon={AlignCenter} label="Centrar" />
        <ToolbarButton onClick={() => execCommand("justifyRight")} icon={AlignRight} label="Alinear Derecha" />
        
        <div className="w-px h-4 bg-slate-200 mx-1" />
        
        <ToolbarButton onClick={() => execCommand("removeFormat")} icon={Eraser} label="Limpiar Formato" />
      </div>

      {/* EDITOR */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={cn(
          "min-h-[150px] p-3 focus:outline-none font-body text-sm text-slate-700 leading-relaxed",
          "prose prose-sm max-w-none prose-slate"
        )}
        style={{ wordBreak: "break-word" }}
      />
      
      {/* STATUS BAR */}
      <div className="px-2 py-1 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
        <span className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold flex items-center gap-1">
          <Type className="w-2.5 h-2.5" /> Modo Editor Word
        </span>
        <span className="text-[9px] text-slate-300">HTML Sincronizado</span>
      </div>
    </div>
  );
};
