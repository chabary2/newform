import { FormSelect } from './FormSelect';
import { FormData } from '../types/form';

interface Step3Props {
  formData: FormData;
  updateFormData: (field: keyof FormData, value: string) => void;
}

const tipoEmpresaOptions = [
  'Infoprodutor',
  'Agência',
  'Prestador de serviços',
  'E-commerce',
  'Negócio local',
  'Outro',
];

const tempoOperacaoOptions = [
  'Menos de 6 meses',
  '6 meses a 1 ano',
  '1–3 anos',
  'Mais de 3 anos',
];

export function Step3({ formData, updateFormData }: Step3Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-white mb-2">Negócio</h2>
        <p className="text-gray-400">Informações sobre sua empresa.</p>
      </div>

      <div className="space-y-4">
        <FormSelect
          label="Tipo de empresa"
          options={tipoEmpresaOptions}
          value={formData.tipoEmpresa}
          onChange={(e) => updateFormData('tipoEmpresa', e.target.value)}
          required
        />
        <FormSelect
          label="Tempo de operação"
          options={tempoOperacaoOptions}
          value={formData.tempoOperacao}
          onChange={(e) => updateFormData('tempoOperacao', e.target.value)}
          required
        />
      </div>
    </div>
  );
}
