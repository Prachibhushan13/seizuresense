"use client"

import * as React from "react"
import { AlertCircle, FileUp, Loader2, History } from "lucide-react"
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
import { getAnalysis, type AnalysisResult, getHistory, type HistoryEntry } from "@/lib/actions"
import { useToast } from "@/hooks/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"

export function AnalysisPanel({ patientId }: { patientId: string }) {
  const [analysisResult, setAnalysisResult] = React.useState<AnalysisResult | null>(null);
  const [history, setHistory] = React.useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = React.useState(false);
  const [fileName, setFileName] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setAnalysisResult(null); 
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
      const result = await getAnalysis(patientId, fileName);
      setAnalysisResult(result);
      fetchHistory();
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
  
  const fetchHistory = async () => {
    setIsHistoryLoading(true);
    try {
      const historyData = await getHistory(patientId);
      setHistory(historyData);
    } catch (error) {
      console.error("Failed to fetch history:", error);
      toast({
        title: "Failed to load history",
        description: "Could not retrieve past analysis results.",
        variant: "destructive",
      });
    } finally {
      setIsHistoryLoading(false);
    }
  };
  
  React.useEffect(() => {
    fetchHistory();
  }, [patientId]);


  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Analysis & Detection</CardTitle>
        <CardDescription>Upload EEG data to begin analysis.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <Tabs defaultValue="analysis">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
            <TabsTrigger value="history">
              <History className="mr-2" /> History
            </TabsTrigger>
          </TabsList>
          <TabsContent value="analysis" className="mt-6">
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

            <Button onClick={handleAnalysis} disabled={isLoading || !fileName} className="w-full mt-4">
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
              <div className="space-y-4 mt-6">
                {analysisResult.alert && (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>High Probability Alert!</AlertTitle>
                        <AlertDescription>{analysisResult.alert}</AlertDescription>
                    </Alert>
                )}
                <div className="grid grid-cols-3 gap-4 text-center">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardDescription>Epilepsy</CardDescription>
                      <CardTitle className="text-4xl font-bold text-primary">{analysisResult.probabilities.epilepsy}%</CardTitle>
                    </CardHeader>
                  </Card>
                   <Card>
                    <CardHeader className="pb-2">
                      <CardDescription>Parkinson's</CardDescription>
                      <CardTitle className="text-4xl font-bold text-primary">{analysisResult.probabilities.parkinsons}%</CardTitle>
                    </CardHeader>
                  </Card>
                   <Card>
                    <CardHeader className="pb-2">
                      <CardDescription>Alzheimer's</CardDescription>
                      <CardTitle className="text-4xl font-bold text-primary">{analysisResult.probabilities.alzheimers}%</CardTitle>
                    </CardHeader>
                  </Card>
                </div>
                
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
          </TabsContent>
          <TabsContent value="history">
            <ScrollArea className="h-[500px]">
              {isHistoryLoading ? (
                 <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                 </div>
              ) : history.length > 0 ? (
                <div className="space-y-4">
                  {history.map((entry) => (
                    <Card key={entry.id}>
                      <CardHeader>
                        <CardTitle className="text-base flex justify-between items-center">
                          <span>{entry.fileName}</span>
                           <Badge variant="outline"> {new Date(entry.timestamp).toLocaleDateString()}</Badge>
                        </CardTitle>
                         <CardDescription>{new Date(entry.timestamp).toLocaleTimeString()}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-3 gap-2 text-center text-sm mb-4">
                          <div><span className="font-semibold">Epilepsy:</span> {entry.probabilities.epilepsy}%</div>
                          <div><span className="font-semibold">Parkinson's:</span> {entry.probabilities.parkinsons}%</div>
                          <div><span className="font-semibold">Alzheimer's:</span> {entry.probabilities.alzheimers}%</div>
                        </div>
                        <Accordion type="single" collapsible className="w-full">
                          <AccordionItem value={`summary-${entry.id}`}>
                            <AccordionTrigger className="text-sm">Summary</AccordionTrigger>
                            <AccordionContent className="text-xs text-muted-foreground">
                              {entry.summary}
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No analysis history found.
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
