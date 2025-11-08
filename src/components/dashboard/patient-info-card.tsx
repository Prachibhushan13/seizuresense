import type { Patient } from "@/lib/data";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { User } from "lucide-react";

type PatientInfoCardProps = {
  patient: Patient;
};

export function PatientInfoCard({ patient }: PatientInfoCardProps) {
  return (
    <Card className="lg:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          Patient Information
        </CardTitle>
        <User className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{patient.name}</div>
        <p className="text-xs text-muted-foreground">
          {patient.age} years old, {patient.gender}
        </p>
        <div className="mt-4 flex items-center space-x-2">
            <span className="text-sm font-medium">Last Checkup:</span>
            <span className="text-sm text-muted-foreground">{new Date(patient.lastCheckup).toLocaleDateString()}</span>
        </div>
      </CardContent>
    </Card>
  )
}
