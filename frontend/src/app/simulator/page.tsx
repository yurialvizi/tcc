"use client";

import { useState } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { PredictorForm } from "@/components/PredictorForm";
import { PredictionResults } from "@/components/PredictionResults";
import { SHAPWaterfall } from "@/components/SHAPWaterfall";
import { AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function SimulatorPage() {
  const [results, setResults] = useState<Record<string, string> | { error: string } | null>(null);
  const [inputData, setInputData] = useState<Record<string, any> | null>(null);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <h1 className="text-lg font-semibold">Simulador de Crédito</h1>
          </div>
        </header>
        
        <div className="flex flex-1 flex-col gap-8 p-4 pt-0 overflow-y-auto">
          {/* Deprecation Notice */}
          <Card className="border-amber-500 bg-amber-50 dark:bg-amber-950/20">
            <CardContent className="pt-1">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-500 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-amber-900 dark:text-amber-100 mb-1">
                    Simulador Descontinuado
                  </h3>
                  <p className="text-sm text-amber-800 dark:text-amber-200">
                    O simulador de crédito foi descontinuado. 
                    A funcionalidade de predição a partir de valores do formulário não está mais disponível.
                    No entanto, um perfil de demonstração permanece disponível para ilustrar o comportamento 
                    do simulador.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <div className="rounded-lg bg-muted/30 ">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-full bg-[#4538FF] text-primary-foreground flex items-center justify-center text-sm font-semibold">1</div>
                  <h2 className="text-xl font-semibold">Dados do Cliente</h2>
                </div>
                <PredictorForm 
                  onResultsChange={setResults} 
                  onInputDataChange={setInputData}
                />
              </div>
            </div>
          </div>
          

          {results && (
            <div className="space-y-4">
              <div className="rounded-lg bg-muted/30">
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-full bg-[#4538FF] text-primary-foreground flex items-center justify-center text-sm font-semibold">2</div>
                    <h2 className="text-xl font-semibold">Resultados da Predição</h2>
                  </div>
                  <PredictionResults results={results} />
                </div>
              </div>
            </div>
          )}
          

          {results && !results.error && inputData && (
            <div className="space-y-4">
              <div className="rounded-lg bg-muted/30 ">
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-full bg-[#4538FF] text-primary-foreground flex items-center justify-center text-sm font-semibold">3</div>
                    <h2 className="text-xl font-semibold">Explicações SHAP</h2>
                  </div>
                  <SHAPWaterfall 
                    inputData={inputData} 
                    predictions={results as Record<string, string>} 
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}