-- AlterEnum
ALTER TYPE "Resultado3" ADD VALUE 'NO_APLICA';

-- AlterTable
ALTER TABLE "Articulo" ADD COLUMN     "aplicabilidad" TEXT,
ADD COLUMN     "naturaleza" TEXT,
ADD COLUMN     "referencia" TEXT;

-- AlterTable
ALTER TABLE "Evaluacion" ADD COLUMN     "archivoOrigen" BYTEA,
ADD COLUMN     "archivoOrigenNombre" TEXT,
ADD COLUMN     "encabezado" JSONB,
ADD COLUMN     "origen" TEXT;
