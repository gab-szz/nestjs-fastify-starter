// Carrega variáveis de ambiente do arquivo .env
import dotenv from 'dotenv';
import z from 'zod';

dotenv.config({ override: true });

const envSchema = z.object({
  AMBIENTE: z
    .enum(['desenvolvimento', 'producao', 'teste'])
    .default('desenvolvimento'),

  PORTA: z.coerce.number().default(3101),

  DB_HOST: z.string(),
  DB_NAME: z.string().optional(),
  DB_PORT: z.string(),
  DB_USER: z.string(),
  DB_PASS: z.coerce.number().default(1521),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  console.error('Variáveis de Ambiente inválidas', z.treeifyError(_env.error));
  throw new Error('Variáveis de Ambiente inválidas');
}

// Se for 'desenvolvimento', usa um valor fixo (ex: 'localhost')
const validatedEnv = _env.data;
if (validatedEnv.AMBIENTE === 'desenvolvimento') {
  validatedEnv.DB_HOST = '';
}

export const env = validatedEnv as z.infer<typeof envSchema> & {
  DB_HOST: string;
  DB_NAME: string;
  DB_PORT: string;
  DB_USER: string;
  DB_PASS: string;
};
