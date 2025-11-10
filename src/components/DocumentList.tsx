import { FileText, Calendar, Clock, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import DynamicForm from "./DynamicForm";

type Document = {
  id: number;
  filename: string;
  created_date: string;
  modified_date: string;
  ocr_accuracy: number | null;
  refined_data: any | null;
};

export const DocumentList = ({ documents }: { documents: Document[] }) => {
  const [previewDoc, setPreviewDoc] = useState<Document | null>(null);
  const [inputFields, setInputField] = useState<Document | null>(null);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getOcrColor = (accuracy: number) => {
    if (accuracy >= 0.95)
      return "bg-green-500/10 text-green-700 border-green-500/20";
    if (accuracy >= 0.85)
      return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
    return "bg-red-500/10 text-red-700 border-red-500/20";
  };

  const parseRefinedData = (refinedData: any) => {
    try {
      const parsed =
        typeof refinedData === "string" ? JSON.parse(refinedData) : refinedData;

      // if (typeof parsed.raw_output !== "string") {
      //   throw new Error("raw_output is missing or not a string");
      // }

      // const cleaned =
      //   typeof parsed.raw_output === "string"
      //     ? parsed.raw_output.replace(/```(?:json)?\s*|\s*```/g, "")
      //     : parsed.raw_output;
      // const rawOutput = JSON.parse(parsed);
      return parsed;
    } catch (error) {
      console.error("Failed to parse refinedData:", error);
      return null;
    }
  };

  if (documents.length === 0) {
    return (
      <div className="text-center py-12">
        <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
        <p className="text-lg text-muted-foreground">
          No documents uploaded yet
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          Upload your first PDF to get started
        </p>
      </div>
    );
  }
  return (
    <>
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground mb-6">
          Your Documents
        </h2>
        <div className="grid gap-4">
          {documents?.map((doc) => (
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
                      {doc?.filename}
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
                    <Badge
                      variant="outline"
                      className={`font-mono ${getOcrColor(doc.ocr_accuracy)}`}
                    >
                      OCR: {(doc.ocr_accuracy * 100).toFixed(1)}%
                    </Badge>
                  )}
                  <div className="flex gap-2">
                    {doc.refined_data && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            Data
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>
                              Refined Data - {doc.filename}
                            </DialogTitle>
                          </DialogHeader>
                          <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                            {JSON.stringify(
                              parseRefinedData(doc?.refined_data),
                              null,
                              2
                            )}
                          </pre>
                        </DialogContent>
                      </Dialog>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPreviewDoc(doc)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      Preview
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setInputField(parseRefinedData(doc?.refined_data))
                      }
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      Input data
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {previewDoc && (
        <Dialog open={!!previewDoc} onOpenChange={() => setPreviewDoc(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh]">
            <DialogHeader>
              <DialogTitle>
                Document Preview - {previewDoc.filename}
              </DialogTitle>
            </DialogHeader>
            <div className="flex items-center justify-center bg-muted rounded-lg p-8">
              <p className="text-muted-foreground">
                Document preview not available - file storage integration needed
              </p>
            </div>
          </DialogContent>{" "}
        </Dialog>
      )}
      {inputFields && (
        <Dialog open={!!inputFields} onOpenChange={() => setInputField(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DynamicForm data={inputFields} />
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};
