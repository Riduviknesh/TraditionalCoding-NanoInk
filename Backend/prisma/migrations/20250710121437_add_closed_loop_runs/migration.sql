-- CreateTable
CREATE TABLE "ClosedLoopRun" (
    "id" SERIAL NOT NULL,
    "material" TEXT NOT NULL,
    "initialFluence" DOUBLE PRECISION NOT NULL,
    "scanSpeed" DOUBLE PRECISION NOT NULL,
    "targetSize" DOUBLE PRECISION NOT NULL,
    "targetAbsorbance" DOUBLE PRECISION NOT NULL,
    "estimatedTime" DOUBLE PRECISION NOT NULL,
    "useGpt" BOOLEAN NOT NULL DEFAULT false,
    "success" BOOLEAN,
    "finalFluence" DOUBLE PRECISION,
    "retryCount" INTEGER,
    "feedbackHistory" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ClosedLoopRun_pkey" PRIMARY KEY ("id")
);
