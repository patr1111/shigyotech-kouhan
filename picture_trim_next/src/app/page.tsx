'use client';

import { PDFUploader } from '@/components/pdf-uploader';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export default function Home() {
  return (
    <QueryClientProvider client={queryClient}>
      <main className="min-h-screen p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8">
            PDF to PNG Converter
          </h1>
          <PDFUploader />
        </div>
      </main>
    </QueryClientProvider>
  );
} 