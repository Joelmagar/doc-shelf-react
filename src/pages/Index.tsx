import { FileUpload } from "@/components/FileUpload";
import { DocumentList } from "@/components/DocumentList";
import { FileText } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { documentsApi } from "@/services/api";
import DynamicForm from "@/components/DynamicForm";

const Index = () => {
  const {
    data: documents = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["documents"],
    queryFn: documentsApi.getDocuments,
  });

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
            <FileUpload onUploadSuccess={refetch} />
          </section>

          <section>
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading documents...</p>
              </div>
            ) : (
              <DocumentList documents={documents} />
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default Index;
