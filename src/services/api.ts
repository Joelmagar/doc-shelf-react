const API_BASE_URL = "http://192.168.254.64:8000";

export type Document = {
  id: number;
  filename: string;
  created_date: string;
  modified_date: string;
  ocr_accuracy: number | null;
  refined_data: any | null;
};

export const documentsApi = {
  getDocuments: async (): Promise<Document[]> => {
    const response = await fetch(`${API_BASE_URL}/api/documents`);
    if (!response.ok) {
      throw new Error("Failed to fetch documents");
    }
    return response.json();
  },

  uploadDocument: async (file: File): Promise<Document> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${API_BASE_URL}/api/upload`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Failed to upload document");
    }
    return response.json();
  },
};
