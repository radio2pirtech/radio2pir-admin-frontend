"use client";

import { useEffect, useRef, useState } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";

interface QuillEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  height?: string;
}

export default function QuillEditor({
  value,
  onChange,
  placeholder = "Start writing...",
  className = "",
  height = "300px"
}: QuillEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const quillRef = useRef<Quill | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
    return () => {
      setIsMounted(false);
      if (quillRef.current) {
        quillRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!isMounted || !containerRef.current) return;

    // Check if Quill is already initialized
    if (quillRef.current) return;

    // Create a fresh container div
    const editorContainer = document.createElement("div");
    editorContainer.className = "quill-editor";
    containerRef.current.innerHTML = "";
    containerRef.current.appendChild(editorContainer);

    // Initialize Quill
    const quill = new Quill(editorContainer, {
      theme: "snow",
      placeholder,
      modules: {
        toolbar: {
          container: [
            [{ 'header': [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered'}, { 'list': 'bullet' }],
            [{ 'script': 'sub'}, { 'script': 'super' }],
            [{ 'indent': '-1'}, { 'indent': '+1' }],
            [{ 'align': [] }],
            [{ 'color': [] }, { 'background': [] }],
            ['link', 'image'],
            ['clean']
          ]
        }
      },
      formats: [
        'header', 'bold', 'italic', 'underline', 'strike',
        'list', 'bullet', 'indent', 'script',
        'align', 'color', 'background', 'link', 'image'
      ],
    });

    // Set initial content
    if (value) {
      quill.root.innerHTML = value;
    }

    // Listen for changes
    quill.on('text-change', () => {
      const html = quill.root.innerHTML;
      onChange(html);
    });

    quillRef.current = quill;

    // Cleanup function
    return () => {
      if (quillRef.current) {
        quillRef.current.off('text-change');
        quillRef.current = null;
      }
    };
  }, [isMounted, placeholder]);

  // Update content when value prop changes
  useEffect(() => {
    if (quillRef.current && value !== quillRef.current.root.innerHTML) {
      const selection = quillRef.current.getSelection();
      quillRef.current.root.innerHTML = value;
      if (selection) {
        setTimeout(() => {
          quillRef.current?.setSelection(selection);
        }, 0);
      }
    }
  }, [value]);

  if (!isMounted) {
    return (
      <div className={`quill-wrapper ${className}`}>
        <div className="w-full h-[300px] border border-slate-300 rounded-lg bg-white animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className={`quill-wrapper ${className}`}>
      <style jsx global>{`
        .quill-wrapper .ql-toolbar {
          border: 1px solid #d1d5db !important;
          border-bottom: none !important;
          border-top-left-radius: 0.5rem !important;
          border-top-right-radius: 0.5rem !important;
          background: #ffffff !important;
        }

        .quill-wrapper .ql-container {
          border: 1px solid #d1d5db !important;
          border-top: none !important;
          border-bottom-left-radius: 0.5rem !important;
          border-bottom-right-radius: 0.5rem !important;
          min-height: ${height} !important;
        }

        .quill-wrapper .ql-editor {
          min-height: ${height} !important;
          padding: 1rem !important;
          font-size: 16px !important;
          line-height: 1.6 !important;
        }

        .quill-wrapper .ql-editor.ql-blank::before {
          color: #9ca3af !important;
          font-style: normal !important;
          left: 1rem !important;
        }
      `}</style>
      
      <div ref={containerRef} />
    </div>
  );
}