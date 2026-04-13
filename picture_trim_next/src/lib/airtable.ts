import Airtable from 'airtable';

if (!process.env.AIRTABLE_API_KEY) {
  throw new Error('AIRTABLE_API_KEY is not set');
}

if (!process.env.AIRTABLE_BASE_ID) {
  throw new Error('AIRTABLE_BASE_ID is not set');
}

const base = new Airtable({
  apiKey: process.env.AIRTABLE_API_KEY
}).base(process.env.AIRTABLE_BASE_ID);

export const jobsTable = base('PDF Jobs');
export const imagesTable = base('PDF Images');

export interface PDFJob {
  id: string;
  fields: {
    originalFilename: string;
    status: 'pending' | 'processing' | 'completed' | 'error';
    totalPages: number;
    errorMessage?: string;
    createdAt: string;
  };
}

export interface PDFImage {
  id: string;
  fields: {
    jobId: string;
    pageNumber: number;
    imageData: string;
    imageSizeBytes: number;
  };
}

export async function createJob(filename: string): Promise<PDFJob> {
  const record = await jobsTable.create({
    originalFilename: filename,
    status: 'pending',
    totalPages: 0,
    createdAt: new Date().toISOString()
  });
  return record as unknown as PDFJob;
}

export async function updateJobStatus(jobId: string, status: PDFJob['fields']['status'], totalPages?: number, errorMessage?: string) {
  const updateData: any = { status };
  if (totalPages !== undefined) updateData.totalPages = totalPages;
  if (errorMessage) updateData.errorMessage = errorMessage;

  await jobsTable.update(jobId, updateData);
}

export async function saveImage(jobId: string, pageNumber: number, imageData: string, imageSizeBytes: number): Promise<PDFImage> {
  const record = await imagesTable.create({
    jobId,
    pageNumber,
    imageData,
    imageSizeBytes
  });
  return record as unknown as PDFImage;
}

export async function getJob(jobId: string): Promise<PDFJob> {
  const record = await jobsTable.find(jobId);
  return record as unknown as PDFJob;
}

export async function getJobImages(jobId: string): Promise<PDFImage[]> {
  const records = await imagesTable.select({
    filterByFormula: `{jobId} = '${jobId}'`,
    sort: [{ field: 'pageNumber', direction: 'asc' }]
  }).all();
  return records as unknown as PDFImage[];
} 