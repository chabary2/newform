import { FormTextarea } from './FormTextarea';
import { FormData } from '../types/form';

interface Step6Props {
  formData: FormData;
  updateFormData: (field: keyof FormData, value: string) => void;
}

export function Step6({ formData, updateFormData }: Step6Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-white mb-2">Objetivo</h2>
        <p className="text-gray-400">Para onde você quer levar isso.</p>
      </div>

      <div className="space-y-4">
        <FormTextarea
          label="Meta para os próximos 6 meses"
          value={formData.meta6Meses}
          onChange={(e) => updateFormData('meta6Meses', e.target.value)}
          required
        />
        <FormTextarea
          label="Investimento para escalar"
          value={formData.investimentoEscalar}
          onChange={(e) => updateFormData('investimentoEscalar', e.target.value)}
          required
        />
      </div>
    </div>
  );
}
