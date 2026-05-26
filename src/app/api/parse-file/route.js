import { NextResponse } from 'next/server';
import * as cheerio from 'cheerio';
import { promises as fs } from 'fs';
import os from 'os';
import path from 'path';

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Check size limit: 5MB on backend (UI enforces 4MB)
    if (buffer.length > 5 * 1024 * 1024) {
      return NextResponse.json({ error: '文件大小超过限制 (最大 4MB)' }, { status: 400 });
    }

    let extractedText = '';
    const ext = file.name.split('.').pop().toLowerCase();

    if (['txt', 'md', 'csv'].includes(ext)) {
      extractedText = buffer.toString('utf-8');
    }
    else if (ext === 'epub') {
      try {
        const epub2 = await import('epub2');
        const EPub = epub2.EPub || epub2.default?.EPub;

        const tmpPath = path.join(os.tmpdir(), `nuwa-${Date.now()}.epub`);
        await fs.writeFile(tmpPath, buffer);

        const epub = await EPub.createAsync(tmpPath);
        const allText = [];

        for (const chapter of epub.flow) {
          if (chapter.id) {
            try {
              const html = await epub.getChapterAsync(chapter.id);
              if (html) {
                const $ = cheerio.load(html);
                allText.push($('body').text().replace(/\s+/g, ' '));
              }
            } catch (_) {
              // Skip unreadable chapters
            }
          }
        }

        extractedText = allText.join('\n\n');
        await fs.unlink(tmpPath).catch(() => {});
      } catch (err) {
        console.error('EPUB parse error:', err);
        throw new Error('EPUB 解析失败: ' + err.message);
      }
    }
    else if (['doc', 'docx'].includes(ext)) {
      try {
        const mammoth = await import('mammoth');
        const extract = mammoth.extractRawText || mammoth.default?.extractRawText;
        const result = await extract({ buffer });
        extractedText = result.value;
      } catch (err) {
        console.error('Word parse error:', err);
        throw new Error('Word 文档解析失败: ' + err.message);
      }
    }
    else {
      return NextResponse.json({ error: '不支持的文件格式。支持: TXT, MD, EPUB, DOCX' }, { status: 400 });
    }

    // Clean up excessive whitespace
    extractedText = extractedText.replace(/\n{3,}/g, '\n\n').trim();

    return NextResponse.json({ success: true, text: extractedText });

  } catch (error) {
    console.error('File Parse Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
