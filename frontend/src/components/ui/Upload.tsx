"use client";

import React, { useState, useRef, useCallback } from "react";
import { FileText, Trash2, AlertTriangle, Check, UploadCloud } from "lucide-react";
import "./Upload.css";

export interface UploadProps {
  speed?: number;
  bounce?: number;
  corner?: number;
  onFileAccepted?: (file: File) => void;
  maxSizeMB?: number;
  acceptedExtensions?: string[];
  className?: string;
  currentFile?: { name: string; size: number } | null;
  onClear?: () => void;
}

export function Upload({
  speed = 50,
  bounce = 40,
  corner = 20,
  onFileAccepted,
  maxSizeMB = 10,
  acceptedExtensions = [".pdf", ".docx", ".txt"],
  className = "",
  currentFile = null,
  onClear,
}: UploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isIngesting, setIsIngesting] = useState(false);
  const [snarkError, setSnarkError] = useState<string | null>(null);
  const [localFile, setLocalFile] = useState<{ name: string; size: number } | null>(
    currentFile
  );

  const activeFile = currentFile || localFile;

  const validateAndProcess = useCallback(
    (file: File) => {
      setSnarkError(null);
      const ext = "." + file.name.split(".").pop()?.toLowerCase();
      if (!acceptedExtensions.includes(ext)) {
        setSnarkError(
          `Format refused (${ext}). NextRole's career parser only accepts PDF, DOCX, or TXT documents.`
        );
        return;
      }
      const maxBytes = maxSizeMB * 1024 * 1024;
      if (file.size > maxBytes) {
        const actualMB = (file.size / (1024 * 1024)).toFixed(1);
        setSnarkError(
          `Whoa there, ${actualMB} MB?! Max limit is ${maxSizeMB} MB. We're parsing candidate achievements, not downloading an entire LLM weights checkpoint.`
        );
        return;
      }
      setIsIngesting(true);
      setTimeout(() => {
        setIsIngesting(false);
        setLocalFile({ name: file.name, size: file.size });
        onFileAccepted?.(file);
      }, (100 - speed) * 8 + 300);
    },
    [acceptedExtensions, maxSizeMB, onFileAccepted, speed]
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcess(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndProcess(e.target.files[0]);
    }
  };

  const handleRemove = () => {
    setLocalFile(null);
    setSnarkError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    onClear?.();
  };

  return (
    <div className={`upl ${className}`}>
      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedExtensions.join(",")}
        onChange={handleFileChange}
        className="hidden"
      />
      {!activeFile ? (
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload resume dropzone"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          className={`upl-zone ${isDragOver ? "upl-dragover" : ""} ${
            isIngesting ? "upl-ingesting" : ""
          }`}
          style={{ borderRadius: `${corner}px` }}
        >
          <div className="upl-roll" />
          <div className="upl-page">
            <div className="upl-page-corner" />
            <div className="upl-page-lines">
              <div className="upl-page-line" />
              <div className="upl-page-line" />
              <div className="upl-page-line" />
            </div>
          </div>

          <div className="flex flex-col items-center gap-1 text-center">
            <div className="text-xs font-semibold text-[#F1F5F9] flex items-center gap-1.5">
              <UploadCloud size={14} className="text-[#8299FF]" />
              <span>Drop resume to ingest</span>
            </div>
            <div className="text-[11px] text-[#748197]">
              PDF or DOCX • Max {maxSizeMB} MB
            </div>
          </div>
        </div>
      ) : (
        <div className="upl-tray" style={{ borderRadius: `${corner}px` }}>
          <div className="upl-file-info">
            <div className="upl-file-icon">
              <FileText size={20} />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#F1F5F9] truncate">
                {activeFile.name}
              </div>
              <div className="text-[11px] font-mono text-[#748197] flex items-center gap-1.5">
                <span>{(activeFile.size / 1024).toFixed(1)} KB</span>
                <span>•</span>
                <span className="text-[#45B889] flex items-center gap-1">
                  <Check size={11} /> Suction verified
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="p-1.5 rounded-lg text-[#748197] hover:text-[#E77983] hover:bg-[#1B2637] transition-colors cursor-pointer"
            title="Eject file"
          >
            <Trash2 size={15} />
          </button>
        </div>
      )}
      {snarkError && (
        <div className="upl-snark" role="alert">
          <AlertTriangle size={15} className="shrink-0 mt-0.5" />
          <span>{snarkError}</span>
        </div>
      )}
    </div>
  );
}

export default Upload;