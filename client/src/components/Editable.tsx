import React from "react";
import { useCMS } from "@/contexts/CMSContext";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Pencil } from "lucide-react";

interface EditableProps {
  id: string;
  type: "text" | "textarea" | "image" | "richtext";
  children?: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  src?: string;
  alt?: string;
}

export const Editable: React.FC<EditableProps> = ({
  id,
  type,
  children,
  className,
  as: Component = "div",
  src,
  alt,
}) => {
  const { isAdminMode, selectedId, setSelectedId } = useCMS();
  const isSelected = selectedId === id;

  const handleClick = (e: React.MouseEvent) => {
    if (!isAdminMode) return;
    e.preventDefault();
    e.stopPropagation();
    setSelectedId(id, type, type === "image" ? src : undefined);
  };

  // Helper to render the actual content (image + overlays or text)
  const renderContent = (isInsideAdmin: boolean) => {
    if (type === "image") {
      return (
        <div className={cn(
          "relative w-full h-full overflow-hidden", 
          !isInsideAdmin && className // Only apply className here if not wrapped by admin UI
        )}>
          <img 
            src={src} 
            alt={alt} 
            className="w-full h-full object-cover block transition-transform duration-500" 
          />
          {children}
        </div>
      );
    }
    if (typeof children === "string" && (type === "textarea" || type === "richtext" || children.includes("<"))) {
      return (
        <Component 
          className={cn(!isInsideAdmin ? className : "w-full h-full")}
          dangerouslySetInnerHTML={{ __html: children }}
        />
      );
    }

    return (
      <Component className={cn(!isInsideAdmin ? className : "w-full h-full")}>
        {children}
      </Component>
    );
  };

  if (!isAdminMode) {
    return renderContent(false);
  }

  return (
    <div
      onClick={handleClick}
      className={cn(
        "relative group transition-all duration-200",
        "cursor-pointer hover:ring-2 hover:ring-coral hover:ring-offset-2 rounded-sm",
        isSelected && "ring-2 ring-coral ring-offset-2 shadow-lg z-10",
        className // Apply layout classes (w-full, h-screen, etc) to the admin wrapper
      )}
    >
      <AnimatePresence>
        {isAdminMode && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute -top-3 -right-3 bg-coral text-white p-1 rounded-full shadow-lg z-[50] pointer-events-auto opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Pencil className="w-3 h-3" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full h-full">
        {renderContent(true)}
      </div>
    </div>
  );
};
