/*
  Warnings:

  - You are about to drop the column `creadoEn` on the `Cliente` table. All the data in the column will be lost.
  - You are about to drop the column `creadoEn` on the `Usuario` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Cliente" DROP COLUMN "creadoEn";

-- AlterTable
ALTER TABLE "Usuario" DROP COLUMN "creadoEn",
ADD COLUMN     "clienteId" INTEGER;

-- AddForeignKey
ALTER TABLE "Usuario" ADD CONSTRAINT "Usuario_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "Cliente"("id") ON DELETE SET NULL ON UPDATE CASCADE;
