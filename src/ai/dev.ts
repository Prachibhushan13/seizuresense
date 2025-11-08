import { config } from 'dotenv';
config();

import '@/ai/flows/reasoning-for-anomaly-recognition.ts';
import '@/ai/flows/summarize-eeg-data.ts';
import '@/ai/flows/generate-alert-message.ts';