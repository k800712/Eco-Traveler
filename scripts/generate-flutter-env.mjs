import fs from 'node:fs';
import path from 'node:path';

const targetDir = path.resolve(process.cwd(), 'dist', 'flutter_web', 'assets');
const targetFile = path.join(targetDir, 'app.env');

if (!fs.existsSync(targetDir)) {
  console.log('[generate-flutter-env] dist/flutter_web/assets not found, skipping.');
  process.exit(0);
}

const lines = [
  `OPINET_API_KEY=${process.env.OPINET_API_KEY ?? ''}`,
  `TOUR_API_KEY=${process.env.TOUR_API_KEY ?? ''}`,
  `GEMINI_API_KEY=${process.env.GEMINI_API_KEY ?? ''}`,
  `BASE_FUEL_PRICE=${process.env.BASE_FUEL_PRICE ?? '1650.0'}`,
  `CAR_DEPRECIATION_RATE=${process.env.CAR_DEPRECIATION_RATE ?? '120.0'}`,
  `SUPABASE_URL=${process.env.SUPABASE_URL ?? ''}`,
  `SUPABASE_ANON_KEY=${process.env.SUPABASE_ANON_KEY ?? ''}`,
];

fs.writeFileSync(targetFile, `${lines.join('\n')}\n`, 'utf8');
console.log('[generate-flutter-env] Generated dist/flutter_web/assets/app.env from environment variables.');
