import { FileText, Calendar, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Document = {
  id: number;
  filename: string;
  created_date: string;
  modified_date: string;
  ocr_accuracy: number | null;
  refined_data: any | null;
};

export const DocumentList = ({ documents }: { documents: Document[] }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (documents.length === 0) {
    return (
      <div className="text-center py-12">
        <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
        <p className="text-lg text-muted-foreground">No documents uploaded yet</p>
        <p className="text-sm text-muted-foreground mt-2">Upload your first PDF to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground mb-6">Your Documents</h2>
      <div className="grid gap-4">
        {documents.map((doc) => (
          <Card 
            key={doc.id} 
            className="p-6 hover:shadow-lg transition-all duration-300 border-border hover:border-primary/50"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 flex-1">
                <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-accent">
                  <FileText className="h-6 w-6 text-primary-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg text-foreground mb-2 truncate">
                    {doc.filename}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      <span>Created: {formatDate(doc.created_date)}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      <span>Modified: {formatDate(doc.modified_date)}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                {doc.ocr_accuracy !== null && (
                  <Badge variant="secondary" className="font-mono">
                    OCR: {doc.ocr_accuracy}%
                  </Badge>
                )}
                {doc.refined_data && (
                  <Badge variant="outline">Processed</Badge>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
