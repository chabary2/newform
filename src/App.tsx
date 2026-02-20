import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { supabase } from './lib/supabase';
import { FormData, initialFormData } from './types/form';
import { Step1 } from './components/Step1';
import { Step2 } from './components/Step2';
import { Step3 } from './components/Step3';
import { Step4 } from './components/Step4';
import { Step5 } from './components/Step5';
import { Step6 } from './components/Step6';
import { SuccessScreen } from './components/SuccessScreen';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalSteps = 6;
  const progress = Math.round((currentStep / totalSteps) * 100);

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validateCurrentStep = (): boolean => {
    switch (currentStep) {
      case 1:
        return formData.nomeCompleto.trim() !== '' && formData.idade.trim() !== '';
      case 2:
        return formData.instagram.trim() !== '' && formData.whatsapp.trim() !== '';
      case 3:
        return formData.tipoEmpresa !== '' && formData.tempoOperacao !== '';
      case 4:
        return formData.faturamentoMensal.trim() !== '' && formData.margemMedia.trim() !== '';
      case 5:
        return formData.principalGargalo.trim() !== '' && formData.maiorDor.trim() !== '';
      case 6:
        return formData.meta6Meses.trim() !== '' && formData.investimentoEscalar.trim() !== '';
      default:
        return false;
    }
  };

  const handleNext = async () => {
    if (!validateCurrentStep()) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    if (currentStep === totalSteps) {
      await handleSubmit();
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from('form_submissions').insert({
        nome_completo: formData.nomeCompleto,
        idade: formData.idade,
        instagram: formData.instagram,
        whatsapp: formData.whatsapp,
        tipo_empresa: formData.tipoEmpresa,
        tempo_operacao: formData.tempoOperacao,
        faturamento_mensal: formData.faturamentoMensal,
        margem_media: formData.margemMedia,
        principal_gargalo: formData.principalGargalo,
        maior_dor: formData.maiorDor,
        meta_6_meses: formData.meta6Meses,
        investimento_escalar: formData.investimentoEscalar,
      });

      if (error) throw error;

      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Ocorreu um erro ao enviar o formulário. Por favor, tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1 formData={formData} updateFormData={updateFormData} />;
      case 2:
        return <Step2 formData={formData} updateFormData={updateFormData} />;
      case 3:
        return <Step3 formData={formData} updateFormData={updateFormData} />;
      case 4:
        return <Step4 formData={formData} updateFormData={updateFormData} />;
      case 5:
        return <Step5 formData={formData} updateFormData={updateFormData} />;
      case 6:
        return <Step6 formData={formData} updateFormData={updateFormData} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f14] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.6)_100%)]" />

      <div className="relative z-10 min-h-screen flex flex-col items-center px-4 py-8 md:py-12">
        <header className="mb-8 md:mb-12">
          <h1 className="text-xs md:text-sm tracking-[0.3em] text-gray-400 font-light">
            MARCUSPIRES
          </h1>
        </header>

        {!isSubmitted && (
          <>
            <div className="text-center mb-8 md:mb-12 max-w-2xl">
              <p className="text-gray-400 text-sm md:text-base">
                Responda em menos de 2 minutos e receba acesso ao treinamento gratuito.
              </p>
            </div>

            <div className="w-full max-w-2xl mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs tracking-widest text-gray-500 uppercase">
                  Progresso
                </span>
                <span className="text-xs text-gray-400">{progress}%</span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-slate-600 to-slate-500 transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </>
        )}

        <div className="w-full max-w-2xl">
          <div className="bg-gradient-to-b from-white/[0.07] to-white/[0.03] backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-8 md:p-12 transition-all duration-300">
            {isSubmitted ? (
              <SuccessScreen />
            ) : (
              <div className="space-y-8">
                <div className="transition-all duration-300 ease-in-out">
                  {renderStep()}
                </div>

                <button
                  onClick={handleNext}
                  disabled={isSubmitting}
                  className="w-full bg-slate-600 hover:bg-slate-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-medium py-4 rounded-lg flex items-center justify-center gap-2 transition-all duration-200"
                >
                  {isSubmitting ? (
                    'Enviando...'
                  ) : currentStep === totalSteps ? (
                    'Finalizar'
                  ) : (
                    <>
                      Próximo Passo
                      <ChevronRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        <footer className="mt-12 md:mt-16 text-center">
          <p className="text-xs text-gray-600">
            © 2026 MarcusPires. Todos os direitos reservados.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
