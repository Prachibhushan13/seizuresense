export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  lastCheckup: string;
};

export const patientData: Patient = {
  id: 'PAT-001',
  name: 'John Doe',
  age: 42,
  gender: 'Male',
  lastCheckup: '2024-05-15',
};

export type EegReading = {
  time: number;
  voltage: number;
};

const generateNormalWave = (time: number, amplitude: number, frequency: number) => {
  return amplitude * Math.sin(2 * Math.PI * frequency * time);
};

const generateSpike = (time: number, spikeTime: number, duration: number, amplitude: number) => {
  if (time > spikeTime && time < spikeTime + duration) {
    const t = (time - spikeTime) / duration;
    return amplitude * (1 - Math.abs(2 * t - 1)) * Math.sin(30 * Math.PI * t);
  }
  return 0;
};

export const eegData: EegReading[] = Array.from({ length: 500 }, (_, i) => {
  const time = i / 100;
  
  // Normal background brainwave (alpha/beta mix)
  let voltage = generateNormalWave(time, 15, 10) + generateNormalWave(time, 10, 20);
  
  // Add some random noise
  voltage += (Math.random() - 0.5) * 5;
  
  // Introduce a seizure-like spike pattern
  const spikeTime1 = 2.0;
  const spikeDuration1 = 0.5;
  voltage += generateSpike(time, spikeTime1, spikeDuration1, 50);

  const spikeTime2 = 2.7;
  const spikeDuration2 = 0.4;
  voltage += generateSpike(time, spikeTime2, spikeDuration2, 40);

  return {
    time: time,
    voltage: parseFloat(voltage.toFixed(2)),
  };
});
