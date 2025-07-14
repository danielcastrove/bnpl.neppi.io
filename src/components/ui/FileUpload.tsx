"use client";

import { useState } from "react";
import { Input } from "./input";
import { Button } from "./button";
import { Label } from "./label";
import { supabase } from "@/lib/supabase";

interface FileUploadProps {
  label: string;
  bucket: string; // Nombre del bucket de Supabase Storage
  onUploadSuccess: (url: string) => void;
  initialValue?: string; // Para precargar una URL si ya existe un archivo
}

export function FileUpload({ label, bucket, onUploadSuccess, initialValue }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileUrl, setFileUrl] = useState<string>(initialValue || "");

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFile(event.target.files[0]);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Por favor, selecciona un archivo para subir.");
      return;
    }

    setUploading(true);
    setError(null);

    const filePath = `${bucket}/${Date.now()}-${file.name}`;

    const { data, error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(filePath, file, { cacheControl: '3600', upsert: false });

    if (uploadError) {
      console.error("Error al subir archivo:", uploadError);
      setError(`Error al subir archivo: ${uploadError.message}`);
      setUploading(false);
      return;
    }

    // Obtener la URL pública del archivo
    const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(filePath);

    if (publicUrlData) {
      setFileUrl(publicUrlData.publicUrl);
      onUploadSuccess(publicUrlData.publicUrl);
    }

    setUploading(false);
  };

  return (
    <div className="flex flex-col space-y-1.5">
      <Label htmlFor={label}>{label}</Label>
      <div className="flex items-center space-x-2">
        <Input id={label} type="file" onChange={handleFileChange} disabled={uploading} />
        <Button onClick={handleUpload} disabled={uploading || !file}>
          {uploading ? "Subiendo..." : "Subir"}
        </Button>
      </div>
      {fileUrl && !uploading && (
        <p className="text-sm text-green-600">Archivo subido: <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="underline">Ver archivo</a></p>
      )}
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}
