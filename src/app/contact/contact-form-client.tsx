"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { CheckCircle, Info, Send } from "lucide-react";

const subjectOptions = [
  { value: "content-question", label: "Content Question" },
  { value: "clarification", label: "Clarification Request" },
  { value: "content-suggestion", label: "Content Suggestion" },
  { value: "feedback", label: "Feedback" },
  { value: "technical-issue", label: "Technical Issue" },
  { value: "other", label: "Other" },
];

export default function ContactFormClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission for educational purposes
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="space-y-4">
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-800">Form Submitted (Demo)</AlertTitle>
          <AlertDescription className="text-green-700">
            This is a demonstration form for educational purposes. In a production environment, 
            your message would be sent to our team. Thank you for your interest in FinanceTaxGuru!
          </AlertDescription>
        </Alert>
        
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-medium text-blue-800 mb-2 flex items-center gap-2">
            <Info className="h-4 w-4" />
            What would happen next?
          </h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• You would receive a confirmation email within 24 hours</li>
            <li>• Our team would review your inquiry within 2-3 business days</li>
            <li>• We would respond to educational questions only</li>
            <li>• Personalized advice requests would be redirected to appropriate resources</li>
          </ul>
        </div>

        <Button 
          variant="outline" 
          onClick={() => {
            setIsSubmitted(false);
            setFormData({ name: "", email: "", subject: "", message: "" });
          }}
          className="w-full"
        >
          Submit Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Alert className="border-blue-200 bg-blue-50">
        <Info className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-700 text-sm">
          This form is for demonstration purposes only. We do not store or process any information submitted here.
        </AlertDescription>
      </Alert>

      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          type="text"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={(e) => handleInputChange("name", e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <Input
          id="email"
          type="email"
          placeholder="Enter your email address"
          value={formData.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject">Subject</Label>
        <Select
          value={formData.subject}
          onValueChange={(value) => handleInputChange("subject", value)}
        >
          <SelectTrigger id="subject">
            <SelectValue placeholder="Select a subject" />
          </SelectTrigger>
          <SelectContent>
            {subjectOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          placeholder="Please describe your question or feedback..."
          value={formData.message}
          onChange={(e) => handleInputChange("message", e.target.value)}
          rows={5}
          required
          className="resize-none"
        />
        <p className="text-xs text-muted-foreground">
          Note: We cannot provide personalized financial advice. For such needs, please consult a qualified professional.
        </p>
      </div>

      <Button 
        type="submit" 
        className="w-full cta-button text-white"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <span className="animate-spin mr-2">⏳</span>
            Sending...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Send Message (Demo)
          </>
        )}
      </Button>

      <p className="text-xs text-center text-muted-foreground">
        By submitting this form, you acknowledge this is for educational demonstration purposes only.
      </p>
    </form>
  );
}
