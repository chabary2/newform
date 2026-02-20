import { FormInput } from './FormInput';
import { FormData } from '../types/form';

interface Step4Props {
  formData: FormData;
  updateFormData: (field: keyof FormData, value: string) => void;
}

export function Step4({ formData, updateFormData }: Step4Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-white mb-2">Números</h2>
        <p className="text-gray-400">Um retrato rápido dos seus números.</p>
      </div>

      <div className="space-y-4">
        <FormInput
          label="Faturamento médio mensal"
          type="text"
          placeholder="R$ 0,00"
          value={formData.faturamentoMensal}
          onChange={(e) => updateFormData('faturamentoMensal', e.target.value)}
          required
        />
        <FormInput
          label="Margem média"
          type="text"
          placeholder="0%"
          value={formData.margemMedia}
          onChange={(e) => updateFormData('margemMedia', e.target.value)}
          required
        />
      </div>
    </div>
  );
}
