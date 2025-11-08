"use client"

import * as React from "react"
import { Loader2 } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { getHistory, type HistoryEntry } from "@/lib/actions"
import type { Patient } from "@/lib/data"
import { useToast } from "@/hooks/use-toast"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion"
import { Badge } from "../ui/badge"

export function PatientHistory({ patient }: { patient: Patient }) {
  const [history, setHistory] = React.useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const { toast } = useToast();

  React.useEffect(() => {
    async function loadHistory() {
      setIsLoading(true);
      try {
        const historyData = await getHistory(patient.id);
        setHistory(historyData);
      } catch (error) {
        console.error("Failed to fetch history:", error);
        toast({
          title: "Failed to load history",
          description: "Could not retrieve past analysis results.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    }
    loadHistory();
  }, [patient.id, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Patient Analysis History</CardTitle>
        <CardDescription>
          Viewing history for {patient.name}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px]">
          {isLoading ? (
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
                      <Badge variant="outline">
                        {new Date(entry.timestamp).toLocaleDateString()}
                      </Badge>
                    </CardTitle>
                    <CardDescription>
                      {new Date(entry.timestamp).toLocaleTimeString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-2 text-center text-sm mb-4">
                      <div>
                        <span className="font-semibold">Epilepsy:</span> {entry.probabilities.epilepsy}%
                      </div>
                      <div>
                        <span className="font-semibold">Parkinson's:</span> {entry.probabilities.parkinsons}%
                      </div>
                      <div>
                        <span className="font-semibold">Alzheimer's:</span> {entry.probabilities.alzheimers}%
                      </div>
                    </div>
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value={`summary-${entry.id}`}>
                        <AccordionTrigger className="text-sm">
                          Summary
                        </AccordionTrigger>
                        <AccordionContent className="text-xs text-muted-foreground">
                          {entry.summary}
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value={`reasoning-${entry.id}`}>
                         <AccordionTrigger className="text-sm">Reasoning</AccordionTrigger>
                         <AccordionContent className="text-xs text-muted-foreground">
                           {entry.reasoning}
                         </AccordionContent>
                       </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No analysis history found for this patient.
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
