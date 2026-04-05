-- AlterTable
ALTER TABLE "Evaluacion" ADD COLUMN     "estadoid" INTEGER;

-- AddForeignKey
ALTER TABLE "Evaluacion" ADD CONSTRAINT "Evaluacion_estadoid_fkey" FOREIGN KEY ("estadoid") REFERENCES "Estado"("id") ON DELETE SET NULL ON UPDATE CASCADE;
