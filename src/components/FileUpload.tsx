import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Upload, File, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { documentsApi } from "@/services/api";

const FILE_SIZE = 10485760; // 10MB
const SUPPORTED_FORMATS = ["application/pdf", "image/png", "image/jpeg"];

const schema = yup.object().shape({
  file: yup
    .mixed<FileList>()
    .required("Please select a file")
    .test("fileSize", "File size must be less than 10MB", (value) => {
      if (!value || value.length === 0) return false;
      return value[0].size <= FILE_SIZE;
    })
    .test("fileType", "Only PDF, PNG, and JPG files are allowed", (value) => {
      if (!value || value.length === 0) return false;
      return SUPPORTED_FORMATS.includes(value[0].type);
    }),
});

type UploadFormData = yup.InferType<typeof schema>;

export const FileUpload = ({ onUploadSuccess }: { onUploadSuccess: () => void }) => {
  const { toast } = useToast();
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<UploadFormData>({
    resolver: yupResolver(schema),
  });

  const fileList = watch("file");

  const uploadMutation = useMutation({
    mutationFn: documentsApi.uploadDocument,
    onSuccess: (data) => {
      toast({
        title: "File uploaded successfully",
        description: `${data.filename} has been processed.`,
      });
      reset();
      setSelectedFileName(null);
      onUploadSuccess();
    },
    onError: (error: Error) => {
      toast({
        title: "Upload failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: UploadFormData) => {
    if (data.file && data.file.length > 0) {
      const file = data.file[0];
      uploadMutation.mutate(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(files[0]);
      setValue("file", dataTransfer.files, { shouldValidate: true });
      setSelectedFileName(files[0].name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFileName(e.target.files[0].name);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            relative border-2 border-dashed rounded-lg p-12 text-center
            transition-all duration-300
            ${isDragging 
              ? "border-primary bg-primary/5 scale-[1.02]" 
              : "border-border hover:border-primary/50 hover:bg-accent/30"
            }
          `}
        >
          <div className="flex flex-col items-center gap-4">
            <div className="p-4 rounded-full bg-gradient-to-br from-primary to-accent">
              <Upload className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground mb-1">
                {selectedFileName || (fileList && fileList.length > 0 ? fileList[0].name : "Drop your file here")}
              </p>
              <p className="text-sm text-muted-foreground">
                {selectedFileName || (fileList && fileList.length > 0) 
                  ? "File selected - click upload to proceed" 
                  : "PDF, PNG, or JPG (max 10MB)"}
              </p>
            </div>
            <input
              type="file"
              {...register("file")}
              onChange={(e) => {
                register("file").onChange(e);
                handleFileChange(e);
              }}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              accept=".pdf,.png,.jpg,.jpeg"
            />
          </div>
        </div>
        
        {errors.file && (
          <p className="text-sm text-destructive flex items-center gap-2">
            <File className="h-4 w-4" />
            {errors.file.message}
          </p>
        )}

        <Button 
          type="submit" 
          className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
          size="lg"
          disabled={uploadMutation.isPending}
        >
          {uploadMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload className="mr-2 h-5 w-5" />
              Upload Document
            </>
          )}
        </Button>
      </form>
    </div>
  );
};
