/*
  # Form Submissions Schema

  1. New Tables
    - `form_submissions`
      - `id` (uuid, primary key)
      - `nome_completo` (text) - Full name
      - `idade` (text) - Age
      - `instagram` (text) - Instagram handle
      - `whatsapp` (text) - WhatsApp with area code
      - `tipo_empresa` (text) - Company type
      - `tempo_operacao` (text) - Operation time
      - `faturamento_mensal` (text) - Monthly revenue
      - `margem_media` (text) - Average margin
      - `principal_gargalo` (text) - Main bottleneck
      - `maior_dor` (text) - Biggest pain point
      - `meta_6_meses` (text) - 6-month goal
      - `investimento_escalar` (text) - Investment to scale
      - `created_at` (timestamptz) - Submission timestamp

  2. Security
    - Enable RLS on `form_submissions` table
    - Add policy to allow public inserts (no auth required for form submission)
*/

CREATE TABLE IF NOT EXISTS form_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome_completo text NOT NULL,
  idade text NOT NULL,
  instagram text NOT NULL,
  whatsapp text NOT NULL,
  tipo_empresa text NOT NULL,
  tempo_operacao text NOT NULL,
  faturamento_mensal text NOT NULL,
  margem_media text NOT NULL,
  principal_gargalo text NOT NULL,
  maior_dor text NOT NULL,
  meta_6_meses text NOT NULL,
  investimento_escalar text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE form_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public inserts"
  ON form_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);