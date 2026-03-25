import * as path from 'path';
import * as crypto from 'crypto';
import * as fs from 'fs';
import {
  Controller,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  BadRequestException,
  Delete,
  Param,
  NotFoundException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { JwtAdminGuard } from '../auth/jwt-admin.guard';

const UPLOADS_DIR = path.join(process.cwd(), 'uploads');
const ALLOWED_EXT = /\.(jpg|jpeg|png|webp|gif)$/i;

@Controller('api/admin/upload')
@UseGuards(JwtAdminGuard)
export class UploadController {
  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (_req, _file, cb) => {
          fs.mkdirSync(UPLOADS_DIR, { recursive: true });
          cb(null, UPLOADS_DIR);
        },
        filename: (_req, file, cb) => {
          const ext = path.extname(file.originalname).toLowerCase();
          cb(null, `${crypto.randomUUID()}${ext}`);
        },
      }),
      limits: { fileSize: 10 * 1024 * 1024 },
      fileFilter: (_req, file, cb) => {
        if (ALLOWED_EXT.test(file.originalname)) {
          cb(null, true);
        } else {
          cb(new BadRequestException('Допустимы только изображения: jpg, jpeg, png, webp, gif'), false);
        }
      },
    }),
  )
  upload(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('Файл не передан');
    return { url: `/uploads/${file.filename}` };
  }

  @Delete(':filename')
  remove(@Param('filename') filename: string) {
    if (filename.includes('/') || filename.includes('\\')) {
      throw new BadRequestException('Недопустимое имя файла');
    }
    const filePath = path.join(UPLOADS_DIR, filename);
    if (!fs.existsSync(filePath)) throw new NotFoundException('Файл не найден');
    fs.unlinkSync(filePath);
    return { deleted: true };
  }
}
