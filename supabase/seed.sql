-- Para recomeçar do zero (APAGA todos os dados destas tabelas), retire o "--":
 --TRUNCATE medida_disciplinar, ocorrencia_aluno, ocorrencia, aluno, turma CASCADE;

CREATE TABLE IF NOT EXISTS curso (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL UNIQUE,
  area text NOT NULL
);
ALTER TABLE curso ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS curso_leitura ON curso;
CREATE POLICY curso_leitura ON curso FOR SELECT TO authenticated USING (true);
GRANT SELECT ON curso TO authenticated;

INSERT INTO curso (nome, area) VALUES

-- Técnico-Profissional
('Informática', 'Técnico-Profissional'),
('Gestão de Sistemas Informáticos', 'Técnico-Profissional'),
('Eletrónica', 'Técnico-Profissional'),
('Eletricidade', 'Técnico-Profissional'),
('Telecomunicações', 'Técnico-Profissional'),
('Mecatrónica', 'Técnico-Profissional'),

-- Industrial
('Construção Civil', 'Industrial'),
('Mecânica', 'Industrial'),
('Química Industrial', 'Industrial'),
('Desenhador Projetista', 'Industrial'),
('Geologia e Minas', 'Industrial')

ON CONFLICT (nome) DO NOTHING;

-- Remove cursos de outras áreas, caso já tenham sido inseridos
DELETE FROM curso WHERE area NOT IN ('Técnico-Profissional', 'Industrial');

DO $$
DECLARE
  v_coord_id uuid;
  v_t_einf5 uuid;
  v_t_einf3 uuid;
  v_t_etel2 uuid;
  v_t_equi4 uuid;
  v_t_emec1 uuid;
  v_t_eciv3 uuid;

  v_a1 uuid; v_a2 uuid; v_a3 uuid; v_a4 uuid; v_a5 uuid; v_a6 uuid; v_a7 uuid;
  v_a8 uuid; v_a9 uuid; v_a10 uuid; v_a11 uuid; v_a12 uuid; v_a13 uuid; v_a14 uuid;

  v_o1 uuid; v_o2 uuid; v_o3 uuid; v_o4 uuid; v_o5 uuid; v_o6 uuid;
BEGIN
  SELECT id INTO v_coord_id FROM perfil WHERE perfil IN ('coordenador', 'admin')
    ORDER BY (perfil = 'coordenador') DESC LIMIT 1;

  INSERT INTO turma (id, nome, curso, classe, turno) VALUES
    (gen_random_uuid(), 'INF13-M1', 'Informática', '13.ª Classe', 'Manhã'),
    (gen_random_uuid(), 'INF11-T2', 'Informática', '11.ª Classe', 'Tarde'),
    (gen_random_uuid(), 'TEL10-M1', 'Telecomunicações', '10.ª Classe', 'Manhã'),
    (gen_random_uuid(), 'QUI12-T1', 'Química Industrial', '12.ª Classe', 'Tarde'),
    (gen_random_uuid(), 'MEC10-M2', 'Mecânica', '10.ª Classe', 'Manhã'),
    (gen_random_uuid(), 'CC11-N1', 'Construção Civil', '11.ª Classe', 'Noite');

  SELECT id INTO v_t_einf5 FROM turma WHERE nome = 'INF13-M1' LIMIT 1;
  SELECT id INTO v_t_einf3 FROM turma WHERE nome = 'INF11-T2' LIMIT 1;
  SELECT id INTO v_t_etel2 FROM turma WHERE nome = 'TEL10-M1' LIMIT 1;
  SELECT id INTO v_t_equi4 FROM turma WHERE nome = 'QUI12-T1' LIMIT 1;
  SELECT id INTO v_t_emec1 FROM turma WHERE nome = 'MEC10-M2' LIMIT 1;
  SELECT id INTO v_t_eciv3 FROM turma WHERE nome = 'CC11-N1' LIMIT 1;

  INSERT INTO aluno (id, turma_id, numero_processo, nome, data_nascimento) VALUES
    (gen_random_uuid(), v_t_einf5, '20240101', 'Mateus Domingos António', '2008-04-15'),
    (gen_random_uuid(), v_t_einf5, '20240102', 'Helena Sofia Tchissola', '2009-08-22'),
    (gen_random_uuid(), v_t_einf5, '20240103', 'Edson Manuel Zua', '2008-12-09'),
    (gen_random_uuid(), v_t_einf3, '20240201', 'Carlos Alberto Ngola', '2010-01-10'),
    (gen_random_uuid(), v_t_einf3, '20240202', 'Beatriz Manuel Kiala', '2010-06-30'),
    (gen_random_uuid(), v_t_einf3, '20240203', 'Wilson Sebastião Cafala', '2009-09-14'),
    (gen_random_uuid(), v_t_etel2, '20240301', 'Joaquim Pedro Cassinda', '2010-11-05'),
    (gen_random_uuid(), v_t_etel2, '20240302', 'Filomena Rosa Bumba', '2010-03-19'),
    (gen_random_uuid(), v_t_equi4, '20240401', 'António José Muxima', '2009-02-27'),
    (gen_random_uuid(), v_t_equi4, '20240402', 'Miriam Luzia Dala', '2009-07-11'),
    (gen_random_uuid(), v_t_emec1, '20240501', 'Cláudio Fernando Quiala', '2011-05-03'),
    (gen_random_uuid(), v_t_emec1, '20240502', 'Tatiana Isabel Nzinga', '2011-10-18'),
    (gen_random_uuid(), v_t_eciv3, '20240601', 'Domingos Paulo Vunge', '2007-08-25'),
    (gen_random_uuid(), v_t_eciv3, '20240602', 'Sónia Patrícia Lombe', '2008-01-29');

  SELECT id INTO v_a1  FROM aluno WHERE numero_processo = '20240101' LIMIT 1;
  SELECT id INTO v_a2  FROM aluno WHERE numero_processo = '20240102' LIMIT 1;
  SELECT id INTO v_a3  FROM aluno WHERE numero_processo = '20240103' LIMIT 1;
  SELECT id INTO v_a4  FROM aluno WHERE numero_processo = '20240201' LIMIT 1;
  SELECT id INTO v_a5  FROM aluno WHERE numero_processo = '20240202' LIMIT 1;
  SELECT id INTO v_a6  FROM aluno WHERE numero_processo = '20240203' LIMIT 1;
  SELECT id INTO v_a7  FROM aluno WHERE numero_processo = '20240301' LIMIT 1;
  SELECT id INTO v_a8  FROM aluno WHERE numero_processo = '20240302' LIMIT 1;
  SELECT id INTO v_a9  FROM aluno WHERE numero_processo = '20240401' LIMIT 1;
  SELECT id INTO v_a10 FROM aluno WHERE numero_processo = '20240402' LIMIT 1;
  SELECT id INTO v_a11 FROM aluno WHERE numero_processo = '20240501' LIMIT 1;
  SELECT id INTO v_a12 FROM aluno WHERE numero_processo = '20240502' LIMIT 1;
  SELECT id INTO v_a13 FROM aluno WHERE numero_processo = '20240601' LIMIT 1;
  SELECT id INTO v_a14 FROM aluno WHERE numero_processo = '20240602' LIMIT 1;

  INSERT INTO ocorrencia (id, registado_por_id, titulo, descricao) VALUES
    (gen_random_uuid(), v_coord_id, 'Atraso recorrente no início do turno', 'Entrada em sala 30 minutos após o início da primeira aula sem justificação prévia.'),
    (gen_random_uuid(), v_coord_id, 'Altercação verbal no corredor do bloco B', 'Discussão em tom elevado entre estudantes durante o intervalo, perturbando as aulas adjacentes.'),
    (gen_random_uuid(), v_coord_id, 'Uso indevido de equipamento no laboratório', 'Alteração da configuração de rede de uma estação de trabalho sem autorização do docente.'),
    (gen_random_uuid(), v_coord_id, 'Incumprimento das normas de segurança laboratorial', 'Acesso ao laboratório de química sem bata e equipamentos de proteção individual obrigatórios.'),
    (gen_random_uuid(), v_coord_id, 'Perturbação durante avaliação escrita', 'Troca de conversas e tentativa de consulta não autorizada durante a prova parcelar.'),
    (gen_random_uuid(), v_coord_id, 'Saída não autorizada do recinto académico', 'Abandono das atividades práticas antes do término oficial do turno sem comunicação à coordenação.');

  SELECT id INTO v_o1 FROM ocorrencia WHERE titulo = 'Atraso recorrente no início do turno' LIMIT 1;
  SELECT id INTO v_o2 FROM ocorrencia WHERE titulo = 'Altercação verbal no corredor do bloco B' LIMIT 1;
  SELECT id INTO v_o3 FROM ocorrencia WHERE titulo = 'Uso indevido de equipamento no laboratório' LIMIT 1;
  SELECT id INTO v_o4 FROM ocorrencia WHERE titulo = 'Incumprimento das normas de segurança laboratorial' LIMIT 1;
  SELECT id INTO v_o5 FROM ocorrencia WHERE titulo = 'Perturbação durante avaliação escrita' LIMIT 1;
  SELECT id INTO v_o6 FROM ocorrencia WHERE titulo = 'Saída não autorizada do recinto académico' LIMIT 1;

  INSERT INTO ocorrencia_aluno (ocorrencia_id, aluno_id) VALUES
    (v_o1, v_a1),
    (v_o2, v_a4),
    (v_o2, v_a5),
    (v_o3, v_a7),
    (v_o4, v_a9),
    (v_o4, v_a10),
    (v_o5, v_a11),
    (v_o5, v_a12),
    (v_o5, v_a6),
    (v_o6, v_a13)
ON CONFLICT DO NOTHING;

  INSERT INTO medida_disciplinar (id, ocorrencia_id, aluno_id, descricao, status) VALUES
    (gen_random_uuid(), v_o1, v_a1, 'Advertência oral registada na caderneta do turno.', 'cumprida'),
    (gen_random_uuid(), v_o2, v_a4, 'Convocatória para reunião com a coordenação de turno.', 'em_cumprimento'),
    (gen_random_uuid(), v_o2, v_a5, 'Advertência escrita arquivada no processo individual.', 'cumprida'),
    (gen_random_uuid(), v_o3, v_a7, 'Reposição da configuração do laboratório e termo de responsabilidade.', 'pendente'),
    (gen_random_uuid(), v_o4, v_a9, 'Suspensão temporária de acesso às aulas práticas até apresentação de EPI.', 'em_cumprimento'),
    (gen_random_uuid(), v_o5, v_a11, 'Anulação da prova parcelar e encaminhamento ao conselho pedagógico.', 'pendente'),
    (gen_random_uuid(), v_o6, v_a13, 'Notificação ao encarregado de educação e registo de falta disciplinar.', 'cumprida');
END $$;
