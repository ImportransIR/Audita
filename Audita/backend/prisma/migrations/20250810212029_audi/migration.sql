/*
  Warnings:

  - A unique constraint covering the columns `[usuarioId,tokenHash]` on the table `RefreshToken` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[clienteId,articuloId]` on the table `RequisitoCliente` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "Resultado3" AS ENUM ('CUMPLE', 'PARCIAL', 'NO_CUMPLE');

-- AlterTable
ALTER TABLE "Articulo" ADD COLUMN     "contenido_entregable" TEXT,
ADD COLUMN     "modo_verificacion" TEXT;

-- CreateTable
CREATE TABLE "GrupoEvaluacion" (
    "id" SERIAL NOT NULL,
    "auditoriaId" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,
    "orden" INTEGER,
    "peso" DOUBLE PRECISION,

    CONSTRAINT "GrupoEvaluacion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EvaluacionArticulo" (
    "id" SERIAL NOT NULL,
    "evaluacionid" INTEGER,
    "articuloid" INTEGER,
    "estadoid" INTEGER,
    "cumple" BOOLEAN,
    "resultado3" "Resultado3",
    "observaciones" TEXT,
    "fecharevision" TIMESTAMP(6),
    "evidencia" TEXT,
    "grupoId" INTEGER,

    CONSTRAINT "EvaluacionArticulo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "GrupoEvaluacion_auditoriaId_idx" ON "GrupoEvaluacion"("auditoriaId");

-- CreateIndex
CREATE UNIQUE INDEX "GrupoEvaluacion_auditoriaId_nombre_key" ON "GrupoEvaluacion"("auditoriaId", "nombre");

-- CreateIndex
CREATE INDEX "EvaluacionArticulo_evaluacionid_idx" ON "EvaluacionArticulo"("evaluacionid");

-- CreateIndex
CREATE INDEX "EvaluacionArticulo_grupoId_idx" ON "EvaluacionArticulo"("grupoId");

-- CreateIndex
CREATE INDEX "EvaluacionArticulo_estadoid_idx" ON "EvaluacionArticulo"("estadoid");

-- CreateIndex
CREATE INDEX "Articulo_normaId_idx" ON "Articulo"("normaId");

-- CreateIndex
CREATE INDEX "Evaluacion_clienteId_normaId_evaluadorId_idx" ON "Evaluacion"("clienteId", "normaId", "evaluadorId");

-- CreateIndex
CREATE INDEX "Norma_tipoId_idx" ON "Norma"("tipoId");

-- CreateIndex
CREATE INDEX "RefreshToken_usuarioId_idx" ON "RefreshToken"("usuarioId");

-- CreateIndex
CREATE INDEX "RefreshToken_caducaEn_idx" ON "RefreshToken"("caducaEn");

-- CreateIndex
CREATE UNIQUE INDEX "RefreshToken_usuarioId_tokenHash_key" ON "RefreshToken"("usuarioId", "tokenHash");

-- CreateIndex
CREATE INDEX "RequisitoCliente_estadoId_idx" ON "RequisitoCliente"("estadoId");

-- CreateIndex
CREATE UNIQUE INDEX "RequisitoCliente_clienteId_articuloId_key" ON "RequisitoCliente"("clienteId", "articuloId");

-- AddForeignKey
ALTER TABLE "GrupoEvaluacion" ADD CONSTRAINT "GrupoEvaluacion_auditoriaId_fkey" FOREIGN KEY ("auditoriaId") REFERENCES "Evaluacion"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EvaluacionArticulo" ADD CONSTRAINT "EvaluacionArticulo_grupoId_fkey" FOREIGN KEY ("grupoId") REFERENCES "GrupoEvaluacion"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EvaluacionArticulo" ADD CONSTRAINT "EvaluacionArticulo_articuloid_fkey" FOREIGN KEY ("articuloid") REFERENCES "Articulo"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "EvaluacionArticulo" ADD CONSTRAINT "EvaluacionArticulo_estadoid_fkey" FOREIGN KEY ("estadoid") REFERENCES "Estado"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "EvaluacionArticulo" ADD CONSTRAINT "EvaluacionArticulo_evaluacionid_fkey" FOREIGN KEY ("evaluacionid") REFERENCES "Evaluacion"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
