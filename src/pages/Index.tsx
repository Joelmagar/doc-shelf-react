import { useState } from "react";
import { FileUpload } from "@/components/FileUpload";
import { DocumentList } from "@/components/DocumentList";
import { FileText } from "lucide-react";

type Document = {
  id: number;
  filename: string;
  created_date: string;
  modified_date: string;
  ocr_accuracy: number | null;
  refined_data: any | null;
};

const Index = () => {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: 1,
      filename: "test.pdf",
      created_date: "2025-10-13T07:17:22.048151",
      modified_date: "2025-10-13T07:17:22.048157",
      ocr_accuracy: null,
      refined_data: null,
    },
  ]);

  const handleUpload = (file: File) => {
    const newDoc: Document = {
      id: documents.length + 1,
      filename: file.name,
      created_date: new Date().toISOString(),
      modified_date: new Date().toISOString(),
      ocr_accuracy: null,
      refined_data: null,
    };
    setDocuments([newDoc, ...documents]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-gradient-to-br from-primary to-accent mb-6">
            <FileText className="h-12 w-12 text-primary-foreground" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Document Manager
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload, manage, and organize your PDF documents with ease
          </p>
        </header>

        <div className="space-y-12 max-w-6xl mx-auto">
          <section>
            <FileUpload onUpload={handleUpload} />
          </section>

          <section>
            <DocumentList documents={documents} />
          </section>
        </div>
      </div>
    </div>
  );
};

export default Index;
