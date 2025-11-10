import { Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";

export interface FormField {
  id: string;
  name: string;
  type: "text" | "email" | "number" | "textarea" | "select";
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: string[];
}

interface DynamicFormProps {
  data?: any;
}

const DynamicForm = ({ data }: DynamicFormProps) => {
  const [fields, setFields] = useState(data?.fields);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  console.log(fields);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    const missingFields = fields
      .filter((field) => field.required && !formData[field.name])
      .map((field) => field.label);

    if (missingFields.length > 0) {
      toast.error(`Please fill in: ${missingFields.join(", ")}`);
      return;
    }

    setSubmitting(true);
    try {
      // Simulate API submission
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success("Form submitted successfully!");
      setFormData({});
    } catch (error) {
      toast.error("Failed to submit form");
      console.error("Error submitting form:", error);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (
      data?.fields &&
      typeof data.fields === "object" &&
      !Array.isArray(data.fields)
    ) {
      const mappedFields = Object.entries(data.fields).map(([key, value]) => ({
        id: key,
        name: key,
        label: key
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (str) => str.toUpperCase()), // e.g. issueDate → Issue Date
        type: key.toLowerCase().includes("date") ? "date" : "text", // auto-detect type if it’s a date
        placeholder: `Enter ${key}`,
        required: true,
      }));

      setFields(mappedFields);
      setFormData(data.fields); // prefill values
    }
    setLoading(false);
  }, [data]);

  const renderField = (field: FormField) => {
    const value = formData[field.name] || "";

    switch (field.type) {
      case "textarea":
        return (
          <Textarea
            id={field.id}
            name={field.name}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            required={field.required}
            className="min-h-[100px] resize-none"
          />
        );

      case "select":
        return (
          <Select
            value={value}
            onValueChange={(val) => handleInputChange(field.name, val)}
            required={field.required}
          >
            <SelectTrigger id={field.id}>
              <SelectValue
                placeholder={field.placeholder || "Select an option"}
              />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      default:
        return (
          <Input
            id={field.id}
            name={field.name}
            type={field.type}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            required={field.required}
          />
        );
    }
  };
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }
  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 animate-in  rounded-lg fade-in-50 duration-500"
    >
      {fields?.length > 0 &&
        fields?.map((field, index) => (
          <div
            key={index}
            className="space-y-2 animate-in slide-in-from-bottom-4 duration-500"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <Label htmlFor={field.id} className="text-base">
              {field.label}
            </Label>
            {renderField(field)}
          </div>
        ))}

      <Button type="submit" disabled={submitting} className="w-full" size="lg">
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Form"
        )}
      </Button>
    </form>
  );
};

export default DynamicForm;
