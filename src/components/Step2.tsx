import { FormInput } from './FormInput';
import { FormData } from '../types/form';

interface Step2Props {
  formData: FormData;
  updateFormData: (field: keyof FormData, value: string) => void;
}

export function Step2({ formData, updateFormData }: Step2Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-white mb-2">Contato</h2>
        <p className="text-gray-400">Como podemos falar com você.</p>
      </div>

      <div className="space-y-4">
        <FormInput
          label="@ do Instagram"
          type="text"
          placeholder="@seuusuario"
          value={formData.instagram}
          onChange={(e) => updateFormData('instagram', e.target.value)}
          required
        />
        <FormInput
          label="WhatsApp com DDD"
          type="tel"
          placeholder="(11) 99999-9999"
          value={formData.whatsapp}
          onChange={(e) => updateFormData('whatsapp', e.target.value)}
          required
        />
      </div>
    </div>
  );
}
