-- Migración de línea base (18/12/2026).
-- Registra cambios que se hicieron directamente en la base de producción (sin migración):
-- grupos de norma (NormaGrupo), Articulo.grupoNormaId y la imagen de la evidencia.
-- En producción NO se ejecuta: se marca como aplicada con 'prisma migrate resolve --applied'.

-- AlterTable
ALTER TABLE "Articulo" ADD COLUMN     "grupoNormaId" INTEGER;

-- AlterTable
ALTER TABLE "EvaluacionArticulo" ADD COLUMN     "imagen" BYTEA,
ADD COLUMN     "imagen_url" TEXT;

-- CreateTable
CREATE TABLE "NormaGrupo" (
    "id" SERIAL NOT NULL,
    "normaId" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,
    "orden" INTEGER,
    "descripcion" TEXT,

    CONSTRAINT "NormaGrupo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "NormaGrupo_normaId_idx" ON "NormaGrupo"("normaId");

-- CreateIndex
CREATE INDEX "Articulo_grupoNormaId_idx" ON "Articulo"("grupoNormaId");

-- AddForeignKey
ALTER TABLE "Articulo" ADD CONSTRAINT "Articulo_grupoNormaId_fkey" FOREIGN KEY ("grupoNormaId") REFERENCES "NormaGrupo"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NormaGrupo" ADD CONSTRAINT "NormaGrupo_normaId_fkey" FOREIGN KEY ("normaId") REFERENCES "Norma"("id") ON DELETE CASCADE ON UPDATE CASCADE;
