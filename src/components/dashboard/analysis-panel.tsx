"use client"

import * as React from "react"
import { AlertCircle, FileUp, Loader2 } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getAnalysis, type AnalysisResult } from "@/lib/actions"
import { useToast } from "@/hooks/use-toast"

export function AnalysisPanel() {
  const [analysisResult, setAnalysisResult] = React.useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [fileName, setFileName] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setAnalysisResult(null); // Reset previous results
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleAnalysis = async () => {
    if (!fileName) {
        toast({
            title: "No file selected",
            description: "Please upload an EEG data file first.",
            variant: "destructive",
        })
        return;
    }
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await getAnalysis(fileName);
      setAnalysisResult(result);
    } catch (error) {
      console.error("Analysis failed:", error);
      toast({
        title: "Analysis Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Analysis & Detection</CardTitle>
        <CardDescription>Upload EEG data to begin analysis.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border-2 border-dashed border-muted bg-background/50 p-8 text-center">
            <FileUp className="h-12 w-12 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
                {fileName ? `Selected: ${fileName}` : "No file selected"}
            </p>
            <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept=".csv,.edf,.bdf"
            />
          <Button variant="outline" onClick={handleUploadClick}>Upload Dataset</Button>
        </div>

        <Button onClick={handleAnalysis} disabled={isLoading || !fileName}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            "Analyze Data"
          )}
        </Button>

        {analysisResult && (
          <div className="space-y-4">
            {analysisResult.alert && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>High Probability Alert!</AlertTitle>
                    <AlertDescription>{analysisResult.alert}</AlertDescription>
                </Alert>
            )}
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Probability Score</CardDescription>
                <CardTitle className="text-5xl font-bold text-primary">
                  {analysisResult.probability}%
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  Likelihood of an epileptic event in the provided dataset.
                </p>
              </CardContent>
            </Card>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="summary">
                <AccordionTrigger>AI Summary</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {analysisResult.summary}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="reasoning">
                <AccordionTrigger>AI Reasoning</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {analysisResult.reasoning}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
