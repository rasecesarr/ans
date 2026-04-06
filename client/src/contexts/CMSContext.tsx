import React, { createContext, useContext, useState, useEffect } from "react";
import initialContent from "@/lib/cms-content.json";

type Content = typeof initialContent;

interface CMSContextType {
  content: Content;
  updateContent: (path: string, value: any) => void;
  isAdminMode: boolean;
  isAuthenticated: boolean;
  login: (password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  setAdminMode: (mode: boolean) => void;
  selectedId: string | null;
  selectedType: string | null;
  defaultValue: any;
  setSelectedId: (id: string | null, type?: string, defaultValue?: any) => void;
  saveToLocalStorage: () => void;
  resetContent: () => void;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<Content>(initialContent);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem("ans_admin_auth") === "true";
  });
  const [isAdminMode, setIsAdminMode] = useState(() => {
    return sessionStorage.getItem("ans_admin_mode") === "true";
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [defaultValue, setDefaultValue] = useState<any>(null);

  // Load from LocalStorage if available
  useEffect(() => {
    const saved = localStorage.getItem("ans_cms_content");
    if (saved) {
      try {
        setContent(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse CMS content from LocalStorage", e);
      }
    }
  }, []);

  const login = async (password: string) => {
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setIsAuthenticated(true);
        sessionStorage.setItem("ans_admin_auth", "true");
        // Auto-open admin mode on login
        setIsAdminMode(true);
        sessionStorage.setItem("ans_admin_mode", "true");
        return { success: true, message: data.message };
      } else {
        return { success: false, message: data.message || "Error de autenticación" };
      }
    } catch (error) {
      return { success: false, message: "Error al conectar con el servidor" };
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setIsAdminMode(false);
    sessionStorage.removeItem("ans_admin_auth");
    sessionStorage.removeItem("ans_admin_mode");
    setSelectedId(null);
  };

  const updateContent = (path: string, value: any) => {
    setContent((prev) => {
      const newContent = JSON.parse(JSON.stringify(prev));
      const keys = path.split(".");
      let current: any = newContent;
      
      for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        if (!current[key] || typeof current[key] !== "object") {
          current[key] = {};
        }
        current = current[key];
      }
      
      current[keys[keys.length - 1]] = value;
      return newContent;
    });
  };

  const saveToLocalStorage = () => {
    localStorage.setItem("ans_cms_content", JSON.stringify(content));
  };

  const resetContent = () => {
    localStorage.removeItem("ans_cms_content");
    setContent(initialContent);
    setSelectedId(null);
  };

  const setAdminMode = (mode: boolean) => {
    if (!isAuthenticated && mode) return;
    setIsAdminMode(mode);
    sessionStorage.setItem("ans_admin_mode", mode ? "true" : "false");
    if (!mode) {
      setSelectedId(null);
      setSelectedType(null);
      setDefaultValue(null);
    }
  };

  const handleSetSelectedId = (id: string | null, type?: string, defVal?: any) => {
    if (!isAuthenticated) return;
    setSelectedId(id);
    setSelectedType(type || null);
    setDefaultValue(defVal || null);
  };

  return (
    <CMSContext.Provider
      value={{
        content,
        updateContent,
        isAdminMode: isAdminMode && isAuthenticated,
        isAuthenticated,
        login,
        logout,
        setAdminMode,
        selectedId,
        selectedType,
        defaultValue,
        setSelectedId: handleSetSelectedId,
        saveToLocalStorage,
        resetContent,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (context === undefined) {
    throw new Error("useCMS must be used within a CMSProvider");
  }
  return context;
};
