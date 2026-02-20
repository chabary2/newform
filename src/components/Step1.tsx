import { FormInput } from './FormInput';
import { FormData } from '../types/form';

interface Step1Props {
  formData: FormData;
  updateFormData: (field: keyof FormData, value: string) => void;
}

export function Step1({ formData, updateFormData }: Step1Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-white mb-2">Identificação</h2>
        <p className="text-gray-400">Conte um pouco sobre você.</p>
      </div>

      <div className="space-y-4">
        <FormInput
          label="Nome completo"
          type="text"
          value={formData.nomeCompleto}
          onChange={(e) => updateFormData('nomeCompleto', e.target.value)}
          required
        />
        <FormInput
          label="Idade"
          type="text"
          value={formData.idade}
          onChange={(e) => updateFormData('idade', e.target.value)}
          required
        />
      </div>
    </div>
  );
}
