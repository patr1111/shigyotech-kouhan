import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { PDF2Pic } from 'pdf2pic';
import sharp from 'sharp';
import { nanoid } from 'nanoid';
import { createJob, updateJobStatus, saveImage } from '@/lib/airtable';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json(
        { error: 'ファイルが見つかりません' },
        { status: 400 }
      );
    }

    // Airtableにジョブを作成
    const job = await createJob(file.name);
    const jobId = job.id;

    try {
      // 一時ファイルとして保存
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const tempDir = join(process.cwd(), 'temp');
      const tempFilePath = join(tempDir, `${jobId}.pdf`);
      
      await writeFile(tempFilePath, buffer);

      // 処理中状態に更新
      await updateJobStatus(jobId, 'processing');

      // PDFを画像に変換
      const convert = new PDF2Pic({
        density: 300,
        savename: jobId,
        savedir: tempDir,
        format: 'png',
        size: '400x'
      });

      const result = await convert.convert(tempFilePath);
      
      // 画像を最適化してAirtableに保存
      const optimizedImages = await Promise.all(
        result.map(async (image, index) => {
          const imagePath = join(tempDir, `${jobId}_${index + 1}.png`);
          const optimizedBuffer = await sharp(imagePath)
            .resize(400)
            .png({ quality: 60 })
            .toBuffer();
          
          const imageData = optimizedBuffer.toString('base64');
          await saveImage(jobId, index + 1, imageData, optimizedBuffer.length);
          
          return {
            pageNumber: index + 1,
            imageSizeBytes: optimizedBuffer.length
          };
        })
      );

      // 完了状態に更新
      await updateJobStatus(jobId, 'completed', result.length);

      return NextResponse.json({
        jobId,
        status: 'completed',
        totalPages: result.length,
        images: optimizedImages
      });

    } catch (error) {
      // エラー状態に更新
      await updateJobStatus(jobId, 'error', undefined, error instanceof Error ? error.message : '予期せぬエラーが発生しました');
      throw error;
    }

  } catch (error) {
    console.error('PDF変換エラー:', error);
    return NextResponse.json(
      { error: 'PDFの変換に失敗しました' },
      { status: 500 }
    );
  }
} 