'use client';

import { createContext, useContext } from 'react';

type EditorContextValue = {
  editorMode: boolean;
  onTextEdit: (key: string, value: string) => void;
  onImageRightClick: (e: React.MouseEvent, imageKey: string, currentSrc: string) => void;
};

const EditorContext = createContext<EditorContextValue>({
  editorMode: false,
  onTextEdit: () => {},
  onImageRightClick: () => {},
});

export const EditorProvider = EditorContext.Provider;
export const useEditor = () => useContext(EditorContext);
