import { FormTextarea } from './FormTextarea';
import { FormData } from '../types/form';

interface Step5Props {
  formData: FormData;
  updateFormData: (field: keyof FormData, value: string) => void;
}

export function Step5({ formData, updateFormData }: Step5Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-white mb-2">Diagnóstico</h2>
        <p className="text-gray-400">Onde está travando hoje.</p>
      </div>

      <div className="space-y-4">
        <FormTextarea
          label="Principal gargalo"
          value={formData.principalGargalo}
          onChange={(e) => updateFormData('principalGargalo', e.target.value)}
          required
        />
        <FormTextarea
          label="Maior dor"
          value={formData.maiorDor}
          onChange={(e) => updateFormData('maiorDor', e.target.value)}
          required
        />
      </div>
    </div>
  );
}
