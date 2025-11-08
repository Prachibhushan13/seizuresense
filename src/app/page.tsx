import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { EegChart } from '@/components/dashboard/eeg-chart';
import { PatientInfoCard } from '@/components/dashboard/patient-info-card';
import { AnalysisPanel } from '@/components/dashboard/analysis-panel';
import { eegData, patientData } from '@/lib/data';

export default function Home() {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <Sidebar />
      <div className="flex flex-col">
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
             <PatientInfoCard patient={patientData} />
          </div>
          <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
            <div className="flex flex-col gap-4 xl:col-span-2">
              <EegChart data={eegData} />
            </div>
            <div className="row-start-1 lg:row-start-auto">
              <AnalysisPanel patientId={patientData.id} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
