import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { PatientHistory } from '@/components/patients/patient-history';
import { patientData } from '@/lib/data';

export default function PatientsPage() {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <Sidebar />
      <div className="flex flex-col">
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <PatientHistory patient={patientData} />
        </main>
      </div>
    </div>
  );
}
