/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Module, RoleplayScenario } from "./types";

export const PRODUCT_ARCHITECTURE = {
  jornada: {
    nivelInicial: {
      titulo: "Nível Inicial: O Amador Hesitante",
      descricao: "O aluno inicia com medo da tesoura e do cliente, sem entender como segurar as ferramentas de forma profissional ou como conduzir uma conversa. Sofre com faturamento baixo, cobrando barato pelo corte e dependendo unicamente de volume de clientes, sem vender nenhum produto de valor agregado no balcão."
    },
    nivelFinal: {
      titulo: "Nível Final: O Barbeiro Vendedor de Elite",
      descricao: "Um profissional seguro das suas técnicas de corte (do básico ao intermediário clássico e moderno) com raciocínio visagista, que usa a psicologia da conversa para transformar cada atendimento em uma consultoria premium, agregando vendas de cosméticos de cabelo/barba e garantindo o retorno agendado recorrentemente."
    },
    marcosProgressao: [
      {
        titulo: "O Batismo dos Dedos (Dia 3)",
        descricao: "Primeira vez que o aluno executa a pegada profissional na tesoura de forma automática, ganhando firmeza imediata nos dedos.",
        gatilhoEmocional: "Sensação física de controle e postura profissional que elimina o estresse do corte."
      },
      {
        titulo: "O Degradê Sem Linhas (Dia 10)",
        descricao: "A primeira cabeça com transição limpa executada na prática real seguindo as técnicas de sombreamento.",
        gatilhoEmocional: "Orgulho de postar o resultado no Instagram e receber os primeiros elogios (Validação Social)."
      },
      {
        titulo: "A Primeira Venda Silenciosa (Dia 18)",
        descricao: "Colocar em prática o roteiro de diagnóstico de fios e vender a primeira pomada modeladora aplicando a técnica do produto no cabelo do cliente.",
        gatilhoEmocional: "A descoberta de que vender não é empurrar, mas sim diagnosticar e resolver dor. Lucro extra sem trabalhar mais horas."
      },
      {
        titulo: "A Agenda Blindada (Dia 25)",
        descricao: "Aplicar o script de fechamento e conseguir fechar 5 agendamentos de retorno consecutivos na cadeira.",
        gatilhoEmocional: "Estabilidade financeira previsível. Alívio de saber que a semana seguinte já começa faturando."
      }
    ],
    momentosAha: [
      {
        titulo: "O Aha! do Balão de Borracha",
        descricao: "Ao treinar a pressão e ângulo da lâmina raspando creme sobre uma bexiga inflada sem estourá-la.",
        efeito: "O aluno percebe fisicamente a leveza necessária para a navalha e perde instantaneamente o medo de cortar peles reais."
      },
      {
        titulo: "O Aha! do Visagismo Rápido",
        descricao: "Ao descobrir que ao emoldurar o rosto usando o pezinho lateral reto, qualquer corte aparenta ser 3x mais simétrico e limpo.",
        efeito: "O aluno percebe que o acabamento de 2 minutos valoriza o visual tanto quanto um corte completo complexo."
      },
      {
        titulo: "O Aha! da Pomada no Cabelo",
        contexto: "O barbeiro passa o produto na mão do cliente e o faz modelar seu próprio cabelo na cadeira.",
        efeito: "Ao sentir o cheiro e a fixação, o cliente pergunta o preço antes mesmo de receber qualquer oferta. A venda acontece passivamente."
      }
    ]
  },
  sistemaDesbloqueio: {
    inicio: "No primeiro acesso, apenas o Módulo 1 está liberado de forma limpa, evitando a paralisia por excesso de conteúdo (overwhelmed). O restante da trilha Netflix está em tom opaco de cinza com cadeados.",
    mecanismo: "Cada módulo requer a conclusão das aulas obrigatórias do módulo anterior e a execução de sua 'Ação Concreta Prática' (comprovação visual ou quiz de aprovação).",
    recompensasModulo: "Cada Módulo concluído concede XP, desbloqueia um Emblema/Patente temática exclusiva (como 'Crachá de Dedos de Aço') que decora o perfil do aluno no ranking comunitário.",
    recompensaFinal: "Ao concluir o Módulo 10, o aluno desbloqueia o Certificado Digital de 'Barbeiro Vendedor de Elite' com selo holográfico que pode ser compartilhado diretamente na internet, além de um roteiro exclusivo de precificação para aumentar o valor do seu corte em até 40%."
  },
  primeiraSessao: {
    primeiros3Minutos: "Onboarding interativo 'Cadeira de Barbeiro'. O app inicia perguntando o faturamento atual do aluno e quantas pomadas ele vende por mês. Baseado na resposta, projeta uma calculadora de ganhos futuros (Ex: 'Você está deixando R$ 1.200,00 na mesa todos os meses').",
    primeiraVitoria: "O aluno assiste à primeira pílula de 90 segundos sobre 'A pegada anatômica da tesoura'. Ele é instigado a pegar uma caneta ou tesoura comum e realizar o encaixe profissional de dedinho de apoio.",
    primeiraRecompensa: "Ao clicar em 'Fiz a Pegada Correta', ele recebe um efeito sonoro festivo de moedas e +100 EXP iniciais, atingindo o Nível 1 imediatamente com a patente militar de 'Novato Prateado'.",
    ganchoVoltar: "O app ativa o 'Desafio do Balão Inflado' do dia seguinte, avisando que o Módulo 2 revela a técnica que acelera o degradê em até 12 minutos sob pressão de cronômetro."
  },
  metricasSucesso: {
    taxaConclusaoAlvo: "META de 85% de conclusão nos módulos 1 a 4 (técnicos básicos) e mínimo de 70% nos módulos de alta barreira como Vendas e Roleplay de Cadeira.",
    tempoMedoLicao: "Aulas dinâmicas e curtas: máximo de 6 a 8 minutos por lição de vídeo prático em formato vertical (estilo reels) para engajar a geração mobile.",
    frequenciaUso: "Acesso diário recomendado de 15 minutos (sistema microlearning): 8 minutos de vídeo + 7 minutos de prática assistida.",
    indicadoresEngajamento: "Métricas prioritárias: 1) Taxa de Retenção de Streak (Daily Streaks de 7, 14 e 30 dias); 2) Taxa de acerto nos Quizzes de Roleplay de Venda; 3) Frequência de acionamento do botão 'Ação Concreta Concluída'."
  }
};

export const COURSES_DATA: Module[] = [
  {
    id: "m1",
    index: 1,
    name: "Módulo 1: O Batismo da Tesoura",
    objective: "Segurar a tesoura como um cirurgião do cabelo e dominar a postura corporal correta",
    category: "Fundamentos Técnicos",
    reward: "Badgê Dedos de Aço e Liberação do Degradê",
    unlockCondition: "Desbloqueado no início",
    badge: { name: "Dedos de Aço", icon: "Scissors", color: "from-amber-600 to-yellow-500" },
    lessons: [
      {
        id: "l1",
        moduleId: "m1",
        title: "1. A Tesoura Sem Medo",
        description: "Aprenda o encaixe anatômico dos dedos anelar e polegar e use o dedinho de apoio para mover apenas a lâmina superior de corte, garantindo precisão milimétrica e eliminando dores nas articulações.",
        objective: "Dominar a pegada cirúrgica móvel da tesoura de fio laser e fio navalha.",
        duration: "5 min",
        action: "Pegue uma tesoura comum ou profissional e faça o movimento de tesourada estática por 2 minutos usando apenas o polegar móvel. Sinta o cansaço diminuir.",
        videoCover: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        quiz: {
          question: "Qual o dedo que deve realizar o movimento ativo na tesourada profissional?",
          options: [
            "O anelar, garantindo firmeza",
            "Apenas o dedinho de apoio que estabiliza a tesoura",
            "Apenas o dedão (polegar) inferior, mantendo o anelar estático na lâmina de suporte",
            "Todos os dedos simultaneamente em pinça fechada"
          ],
          correctIndex: 2,
          explanation: "Excelente! Para cortar com precisão e velocidade sem cansar a mão, apenas a lâmina inferior controlada pelo polegar deve se mover. A lâmina superior fica perfeitamente imóvel, apoiada no dedo anelar e estabilizada pelo dedinho."
        }
      },
      {
        id: "l1_2",
        moduleId: "m1",
        title: "2. Giro Anatômico de Combate",
        description: "Domine a habilidade de girar a tesoura para o lado de fora para segurar o pente de forma simultânea de maneira ágil, segura e estilosa, sem o risco de derrubar sua ferramenta na frente do cliente.",
        objective: "Conectar o movimento de rotação livre entre a tesoura e o pente na mesma mão.",
        duration: "4 min",
        action: "Pratique o movimento de recolher a tesoura no dedo anelar e abrir os outros dedos para segurar um pente fino por 3 minutos seguidos.",
        videoCover: "https://images.unsplash.com/photo-1599351431247-f5094087e8f9?w=800&auto=format&fit=crop&q=60",
        quiz: {
          question: "Qual é o principal benefício técnico de girar (recolher) a tesoura na mão enquanto se usa o pente?",
          options: [
            "Evitar machucar o couro cabeludo do cliente com as pontas e liberar os outros dedos para pentear as mechas com precisão",
            "Fazer o corte ser mais rápido apenas pelo efeito estético",
            "Diminuir o desgaste do fio da tesoura",
            "Garantir que a tesoura não perca o balanço dinâmico"
          ],
          correctIndex: 0,
          explanation: "Excelente! Recolher a tesoura girando-a protege as pontas da lâmina de entrarem em contato com a cabeça ou rosto do cliente, mantendo seus dedos indicador e médio livres para tracionar as mechas com total segurança."
        }
      },
      {
        id: "l1_3",
        moduleId: "m1",
        title: "3. Ângulo Morto e Ergonomia",
        description: "Aprenda a ajustar a altura da cadeira do cliente em relação ao seu próprio quadril e domine a postura para evitar dores lombares crônicas.",
        objective: "Ajustar o ambiente de atendimento garantindo zero dores físicas ou fadiga excessiva.",
        duration: "6 min",
        action: "Treine regular a altura de uma cadeira mantendo o topo da cabeça do manequim ou cliente na altura do seu peito médio.",
        videoCover: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&auto=format&fit=crop&q=60",
        quiz: {
          question: "Na postura ereta de corte, qual o posicionamento correto dos cotovelos ao cortar a franja?",
          options: [
            "Devem estar caídos grudados ao tronco",
            "Devem estar alinhados ou ligeiramente abaixo da linha dos ombros, evitando estresse no trapézio",
            "Devem estar elevados bem acima da cabeça para dar alcance",
            "Devem estar estendidos de modo rígido tensionando os braços"
          ],
          correctIndex: 1,
          explanation: "Perfeito! Manter os cotovelos relaxados e ligeiramente abaixo da linha dos ombros evita que você tencione o músculo trapézio, protegendo seus ombros e pescoço de dores de desgaste ao longo de atendimentos diários repetidos."
        }
      },
      {
        id: "l1_4",
        moduleId: "m1",
        title: "4. Escultura e Linhas de Tensão",
        description: "Como as linhas de tensão e gravidade afetam o assentamento do cabelo após o corte. Domine divisões limpas em formato de ferradura.",
        objective: "Entender de forma geométrica como o cabelo cai passivamente pós-divisão.",
        duration: "5 min",
        action: "Divida um cabelo úmido em 3 seções clássicas separando as laterais do topo através das recassações frontais.",
        videoCover: "https://images.unsplash.com/photo-1605497746444-051d5225ab11?w=800&auto=format&fit=crop&q=60",
        quiz: {
          question: "Para que serve a divisão clássica em ferradura no planejamento do corte?",
          options: [
            "Apenas para prender o cabelo que não vai ser cortado",
            "Separar geometricamente o topo (área de maior peso e caimento) das áreas de transição laterais",
            "Criar uma demarcação para desenhos tribais na cabeça",
            "Evitar que o cabelo se misture com a água do borrifador"
          ],
          correctIndex: 1,
          explanation: "Correto! A ferradura separa a região do topo de cabeça, onde o cabelo cai em 360 graus por gravidade, das laterais mais verticais. Isso impede marcas indesejáveis na hora de realizar a conexão do corte."
        }
      },
      {
        id: "l1_5",
        moduleId: "m1",
        title: "5. Tesourada Rítmica Seca",
        description: "Aprenda a realizar ajustes milimétricos no cabelo seco usando a técnica de canalização (point cutting vertical) para conferir textura natural.",
        objective: "Efetuar acabamentos em cabelo seco sem puxar fios ou deixar degraus.",
        duration: "7 min",
        action: "Secar um cabelo modelando-o para cima, e em seguida realizar 3 canais diagonais no topo usando apenas a ponta da tesoura de desbaste.",
        videoCover: "https://images.unsplash.com/photo-1512864084360-7c0c4d0a0845?w=800&auto=format&fit=crop&q=60",
        quiz: {
          question: "Qual o principal cuidado ao realizar Point Cutting com o cabelo totalmente seco?",
          options: [
            "Usar uma tesoura cega para não cortar muito rápido",
            "Introduzir a tesoura paralelamente ao sentido de crescimento dos fios para tirar volume sem alterar o comprimento da mecha",
            "Cortar de forma horizontal reta fazendo buracos na estrutura",
            "Mapear apenas a área da nuca para dar caimento no pescoço"
          ],
          correctIndex: 1,
          explanation: "Excelente! Ao entrar com a tesoura em paralelo com o fio, você cria micro ranhuras internas que geram sustentação natural, garantindo que o cabelo se ajeite perfeitamente no dia a dia mesmo sem uso agressivo de secadores."
        }
      }
    ]
  },
  {
    id: "m2",
    index: 2,
    name: "Módulo 2: Engenharia do Degradê",
    objective: "Criar transições de cinzas limpas sem marcas de máquina usando lógica de alavanca",
    category: "Fundamentos Técnicos",
    reward: "Selo Mestre das Sombras + 150 EXP",
    unlockCondition: "Completar Módulo 1",
    badge: { name: "Mestre das Sombras", icon: "Sparkles", color: "from-blue-600 to-indigo-500" },
    lessons: [
      {
        id: "l2",
        moduleId: "m2",
        title: "2. O Degradê Limpo",
        description: "Decodifique as 3 tonalidades do degradê (Branco, Cinza e Preto) e domine a mecânica 'C-Stroke' de movimento do punho com escovinha de limpeza automática para tirar marcas em tempo recorde.",
        objective: "Aprender a lógica das cores do fade e a transição invisível de linhas.",
        duration: "7 min",
        action: "Treine o movimento de recuo ou movimento em 'C' usando a máquina desligada no dorso da sua própria perna ou braço por 3 minutos.",
        videoCover: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        quiz: {
          question: "O que é o movimento 'C-Stroke' (Movimento em C) na remoção de marcações de pente?",
          options: [
            "Um movimento circular forte que penetra a pele do cliente",
            "Um movimento de entrada reta e saída convexa que suaviza a transição entre pentes cortados",
            "Passar a máquina apenas lateralmente para tirar fios em diagonal",
            "Raspar de cima para baixo raspando no sentido contrário ao nascer do pelo"
          ],
          correctIndex: 1,
          explanation: "Isso mesmo! O movimento em C de entrada e curva de saída é a chave secreta dos barbeiros profissionais. Ele cria uma transição natural de comprimento, impedindo que a máquina crie novas marcações horizontais na cabeça."
        }
      }
    ]
  },
  {
    id: "m3",
    index: 3,
    name: "Módulo 3: O Contorno Perfeito",
    objective: "Fazer o acabamento (pezinho) e alinhar barbas com navalha com precisão cirúrgica",
    category: "Fundamentos Técnicos",
    reward: "Badgê Fio da Navalha",
    unlockCondition: "Completar Módulo 2",
    badge: { name: "Fio da Navalha", icon: "CheckCircle", color: "from-rose-600 to-pink-500" },
    lessons: [
      {
        id: "l3",
        moduleId: "m3",
        title: "3. A Linha Perfeita",
        description: "Como esticar a pele do cliente com o polegar de apoio antes de passar o fio da navalha. Domine o ângulo mortífero de 30 graus para raspar pelos grossos sem causar vermelhidão ou cortes.",
        objective: "Alinhar pezinho e barba sem ferimentos usando navalhete standard.",
        duration: "6 min",
        action: "Inflar uma bexiga de festa comum, passar espuma de barbear e raspar com o navalhete sem estourar. Teste sua precisão e tato físico.",
        videoCover: "https://images.unsplash.com/photo-1599351431247-f5094087e8f9?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        quiz: {
          question: "Qual o ângulo recomendado para passar o navalhete na pele do cliente sem machucar?",
          options: [
            "90 graus (navalha perpendicular à pele)",
            "Aproximadamente 30 graus, esticando bem a pele com o polegar oposto",
            "45 graus sem esticar a pele para não repuxar",
            "Navalha totalmente deitada a zero graus esfregando com força"
          ],
          correctIndex: 1,
          explanation: "Excelente! Com a lâmina a 30 graus e a pele esticada pelo polegar oposto, o navalhete corta o pelo rente à base com facilidade física absoluta. Evita coceiras pós-corte e elimina o risco de microcortes dolorosos."
        }
      }
    ]
  },
  {
    id: "m4",
    index: 4,
    name: "Módulo 4: O Social que Paga as Contas",
    objective: "Realizar o corte clássico masculino de tesoura em menos de 25 minutos sob pente corrido",
    category: "Cortes na Prática",
    reward: "Badgê Clássico Lucrativo + 200 EXP",
    unlockCondition: "Completar Módulo 3",
    badge: { name: "Clássico Lucrativo", icon: "TrendingUp", color: "from-green-600 to-emerald-500" },
    lessons: [
      {
        id: "l4",
        moduleId: "m4",
        title: "4. O Corte Social Clássico",
        description: "Aprenda o sistema de divisões de topo em 3 ferraduras e a clássica técnica de pente corrido. Faça transições rápidas unindo o topo à lateral sem precisar trocar a máquina com frequência.",
        objective: "Executar cortes clássicos comerciais de forma rápida e limpa em menos de 25 minutos.",
        duration: "8 min",
        action: "Identificar em seu próximo cliente ou em um familiar a linha de ferradura de transição e testar a divisão de mechas antes do corte começar.",
        videoCover: "https://images.unsplash.com/photo-1512864084360-7c0c4d0a0845?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        quiz: {
          question: "Para que serve a técnica de Pente Corrido na união lateral do cabelo social?",
          options: [
            "Apenas para pentear o cabelo molhado",
            "Para retirar o excesso de fios longos da franja",
            "Para suavizar degraus e criar conexão perfeita entre a lateral baixa e o topo mais cheio usando a tesoura paralela",
            "Para fazer desenhos artísticos na nuca do cliente com a ponta da tesoura dentada"
          ],
          correctIndex: 2,
          explanation: "Perfeito! O pente corrido é o divisor de águas entre o amador de salão e o expert de barbearia tradicional. Ele realiza o desbaste de volume conectando as faces do crânio sem deixar sombras ou 'buracos'."
        }
      }
    ]
  },
  {
    id: "m5",
    index: 5,
    name: "Módulo 5: O Toque Moderno",
    objective: "Executar cortes estilizados da moda como texturizações Pompadour de forma estruturada",
    category: "Cortes na Prática",
    reward: "Selo Artista Urbano + Desbloqueio do Diagnóstico",
    unlockCondition: "Completar Módulo 4",
    badge: { name: "Artista Urbano", icon: "Flame", color: "from-purple-600 to-violet-500" },
    lessons: [
      {
        id: "l5",
        moduleId: "m5",
        title: "5. Estilo & Texturização Pompadour",
        description: "Entenda o conceito de texturização usando técnicas de 'point cutting' para dar leveza no topo e criar o famoso topete imponente que dura o dia inteiro sem perder fixação natural.",
        objective: "Dominar cortes contemporâneos e como estilizar usando secador e escova de cerâmica circular.",
        duration: "8 min",
        action: "Utilize uma escova redonda média e secador quente para modelar um topete testando a rotação de raiz para dar volume extra e fixação.",
        videoCover: "https://images.unsplash.com/photo-1605497746444-051d5225ab11?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        quiz: {
          question: "O que o 'point cutting' faz pela estrutura do topo de cabelos curtos?",
          options: [
            "Deixa as mechas pesadas e retas de forma geométrica",
            "Cria pontas irregulares que trazem leveza, movimento natural e facilitam a fixação de pomadas modeladoras",
            "Corta todo o cabelo de uma vez no mesmo nível de base",
            "Funde o couro cabeludo causando coceira superficial dolorosa"
          ],
          correctIndex: 1,
          explanation: "Sensacional! Cortar introduzindo a tesoura em diagonal nas mechas de topo (point cutting) remove volume interno sem alterar dramaticamente o comprimento. Isso dá movimento e sustentação incríveis para penteados volumosos."
        }
      }
    ]
  },
  {
    id: "m6",
    index: 6,
    name: "Módulo 6: Diagnóstico Cadeira Quente",
    objective: "Analisar as feições do cliente em 180 segundos e sugerir a transformação visual certa",
    category: "Atendimento Premium",
    reward: "Emblema Mestre Consultor + Geração de Autoridade",
    unlockCondition: "Completar Módulo 5",
    badge: { name: "Mestre Consultor", icon: "Search", color: "from-cyan-600 to-teal-500" },
    lessons: [
      {
        id: "l6",
        moduleId: "m6",
        title: "6. O Diagnóstico do Cliente",
        description: "Transforme o 'Corta igual da última vez' em uma verdadeira consultoria visual. Analise linhas de queixo e formato de testa para sugerir modificações de corte e barba, provando sua expertise técnica primária.",
        objective: "Garantir que o cliente se sinta compreendido e respeitar as proporções anatômicas reais do visagismo masculino.",
        duration: "6 min",
        action: "No próximo atendimento, gaste os primeiros 3 minutos rodando os 3 lados do espelho fazendo o mapeamento de redemoinhos e formatos antes de colocar a capa de corte.",
        videoCover: "https://images.unsplash.com/photo-1593702295094-aea22597af65?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        quiz: {
          question: "Qual a melhor postura física para realizar o diagnóstico visual do cliente ao iniciar no salão?",
          options: [
            "Falar por trás da cadeira enquanto arruma as toalhas",
            "Conversar de cabeça baixa limpando a bancada de pentes",
            "Ficar à frente da cadeira do cliente, na mesma altura dos olhos dele, usando o espelho como ponto de validação mútua",
            "Começar a cortar imediatamente sem fazer nenhum tipo de pergunta consultiva"
          ],
          correctIndex: 2,
          explanation: "Excelente postura! Ficar na altura dos olhos e usar o espelho como ponto de conexão mostra empatia profunda, respeito e postura profissional inabalável. Ele percebe que você não é só um executor de cortes, mas sim um designer de imagem."
        }
      }
    ]
  },
  {
    id: "m7",
    index: 7,
    name: "Módulo 7: Vender Sem Empurrar",
    objective: "Dobrar seu faturamento de balcão recomendando cosméticos e tratamentos em tempo real",
    category: "A Arte de Vender",
    reward: "Selo Barbeiro Vendedor + Liberação da Fidelização",
    unlockCondition: "Completar Módulo 6",
    badge: { name: "Barbeiro Vendedor", icon: "DollarSign", color: "from-emerald-600 to-yellow-500" },
    lessons: [
      {
        id: "l7",
        moduleId: "m7",
        title: "7. Venda na Cadeira",
        description: "Pare de empurrar produtos e aprenda o método do toque: demonstre a pomada modeladora aplicando no próprio cliente, deixe o pote nas mãos dele para criar posse sensorial imediata e explique os cuidados em tom didático.",
        objective: "Vender pomadas, shampoos de barba e óleos de forma consultiva e automática para 3 de cada 10 clientes.",
        duration: "7 min",
        action: "Esfregue o óleo de barba nas palmas, aplique no cliente ensinando a usar com os dedos, e coloque o frasco do produto diretamente na palma da mão dele enquanto o penteia.",
        videoCover: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        quiz: {
          question: "Por que colocar o pote de produto na mão do cliente sem ele pedir aumenta as vendas na cadeira?",
          options: [
            "Porque irrita o cliente e o força a comprar por raiva",
            "Gera o Efeito de Posse Psicológica imediata (Endowment Effect) e ativa a curiosidade através de texturas, peso e cheiro",
            "Serve para o cliente ler as letras pequenas do rótulo e ver se tem alergia",
            "Não altera as vendas, mas ajuda a desocupar a bancada de trabalho"
          ],
          correctIndex: 1,
          explanation: "Comprovado pela psicologia das vendas! Quando o cliente segura o produto fisicamente, o cérebro subconsciente passa a agir como se já fosse proprietário daquele frasco. O cheiro agradável e o visual estimulam a venda de autocuidado."
        }
      }
    ]
  },
  {
    id: "m8",
    index: 8,
    name: "Módulo 8: O Fechamento Magnético",
    objective: "Agendar o próximo retorno do seu cliente em até 15 dias usando rotina de fechamento de cadeira",
    category: "A Arte de Vender",
    reward: "Selo Retentor de Elite + Liberação do Módulo Final",
    unlockCondition: "Completar Módulo 7",
    badge: { name: "Retentor de Elite", icon: "Shield", color: "from-indigo-600 to-purple-500" },
    lessons: [
      {
        id: "l8",
        moduleId: "m8",
        title: "8. Retenção Total",
        description: "Diga adeus à cadeira vazia nas terças-feiras. Construa o script perfeito para emendar o final do corte com a data ideal de retoque (ex: 'Para manter essa linha limpa, seu retoque ideal cai no dia 20. Prefere de manhã ou à tarde?').",
        objective: "Garantir recorrência de atendimento previsível agendando o retorno antes do cliente pagar.",
        duration: "7 min",
        action: "Aplique o script exato de agendamento em seus próximos 5 clientes logo após retirar a toalha de pescoço, sem rodeios ou timidez financeira.",
        videoCover: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        quiz: {
          question: "Qual o gatilho perfeito usado para fixar o retorno recorrente do cliente de barba e barba?",
          options: [
            "Perguntar se ele quer voltar um dia quando tiver tempo livre",
            "Falar do crescimento capilar biológico dele e sugerir o dia exato do retoque ('Seu retoque cai em exatamente 15 dias, dia X...'), eliminando o esforço de decisão",
            "Dar um desconto generoso de 50% em toda visita futura",
            "Ligar para o cliente de hora em hora cobrando que ele venha agendar"
          ],
          correctIndex: 1,
          explanation: "Matador! Amadores convidam de forma passiva ('Volta aí depois, beleza?'). Experts prescrevem a data como médicos da imagem do cabelo ('Seu pezinho vai crescer e perder essa definição em 15 dias. Vamos deixar marcado seu retoque para quarta dia 22?'). Reduz o atrito de agendamento!"
        }
      }
    ]
  },
  {
    id: "m9",
    index: 9,
    name: "Módulo 9: Simulador de Conversa e Cadeira",
    objective: "Superar todas as objeções do cliente real de forma prática simulando conversas de cadeira",
    category: "A Arte de Vender",
    reward: "Estrela Dourada do Vendedor Implacável + Liberação do Certificado",
    unlockCondition: "Completar Módulo 8",
    badge: { name: "Negociador Implacável", icon: "MessageSquare", color: "from-amber-500 to-orange-600" },
    lessons: [], // Focus is the Interactive Roleplay tool inside this module
  },
  {
    id: "m10",
    index: 10,
    name: "Módulo 10: O Grande Exame de Licença de 30 Dias",
    objective: "Prestar o juramento dos barbeiros de elite e passar nos testes integrados de validação profissional",
    category: "Atendimento Premium",
    reward: "Diploma Barbeiro Vendedor de Elite Gold com Selo de Autenticação",
    unlockCondition: "Completar Módulo 9",
    badge: { name: "Selo Golden Barber", icon: "Award", color: "from-yellow-400 via-amber-500 to-yellow-600 animate-pulse" },
    lessons: [], // Focus is the graduation review checklist and mock-test
  }
];

export const ROLEPLAY_SCENARIOS: RoleplayScenario[] = [
  {
    id: "sc1",
    customerName: "Seu Carlos (Empresário Ocupado, Cabelo Seco)",
    customerAvatar: "👴",
    customerProfile: "Tem 52 anos, cabelo muito rebelde e ressecado nas pontas devido ao sol de obras. Sempre cortou básico de máquina, acha pomadas modeladoras 'frescura moderna' e quer sair em menos de 20 minutos.",
    initialMessage: "Olha, capricha aí no socialzinho de sempre, rápido que tenho uma reunião em meia hora.",
    steps: [
      {
        id: 1,
        prompt: "Você acabou de passar o pente e sentiu os fios bastante ásperos e caindo desordenados. Como você inicia a abordagem do problema?",
        options: [
          {
            text: "Ignora o problema e corta logo para o cliente sair rápido na reunião dele como pediu.",
            xpEffect: 10,
            feedback: "Você fez o social, mas perdeu a oportunidade de mostrar que é mais que um cortador de cabelo comum. Sem vendas ou autoridade extra.",
            isCorrect: false,
            nextStepId: null
          },
          {
            text: "'Seu Carlos, percebi que seus fios estão muito rígidos e ressecados, o que prejudica o caimento. Posso aplicar uma hidratação ativa rápida na lavagem de 2 minutos que melhora a rigidez na hora?'",
            xpEffect: 50,
            feedback: "'Poxa... é verdade, meu cabelo anda bem seco. Se for rápido e baratinho mesmo, pode aplicar!' Seu Carlos aceitou a hidratação rápida de cadeira!",
            isCorrect: true,
            nextStepId: 2
          },
          {
            text: "'Nossa, seu cabelo tá terrível! Parece que nunca lava. Precisa comprar esse combo de shampoo caro aqui senão vai ficar careca.'",
            xpEffect: -30,
            feedback: "Seu Carlos ficou desconfortável, achou que você foi ofensivo e se fechou para qualquer conversa sobre vendas de balcão.",
            isCorrect: false,
            nextStepId: null
          }
        ]
      },
      {
        id: 2,
        prompt: "Você finalizou o corte clássico e ativou a hidratação. O cabelo dele está mais brilhoso e flexível. Ele olha satisfeito. Qual a semente da venda de pomada de cuidados diários agora?",
        options: [
          {
            text: "Cobra o valor do corte com o acréscimo da hidratação expressa no caixa e pronto.",
            xpEffect: 20,
            feedback: "Faturou com a hidratação, mas não fidelizou o tratamento diário de balcão que traria faturamento recorrente passivo.",
            isCorrect: false,
            nextStepId: null
          },
          {
            text: "Segura um pote de Balm Nutritivo de Toque Seco, espalha uma microgota na palma e passa de leve nas laterais. Coloca o frasco na mão dele e diz: 'Cheire esse aroma amadeirado. Esse balm protege as pontas contra o sol do dia a dia e mantém essa textura macia que conseguimos agora. O senhor aplica de manhã em 5 segundos.'",
            xpEffect: 100,
            feedback: "'Que cheiro bom e refrescante... E segura mesmo né? Meus netos usam essas coisas modernas, mas esse de Toque Seco eu gostei. Vou levar um frasco para testar na minha rotina!' Seu Carlos compra o produto de balcão!",
            isCorrect: true,
            nextStepId: 3
          },
          {
            text: "'O senhor deveria levar esse gel de brilho molhado de balda de 1kg. Só R$ 120 e se botar em excesso nem precisa lavar mais de noite.'",
            xpEffect: 15,
            feedback: "Ele recusa. Sente que é um gel antigo e pesado que não combina com seu visual discreto de empresário.",
            isCorrect: false,
            nextStepId: null
          }
        ]
      },
      {
        id: 3,
        prompt: "Excelente! Para selar o atendimento e garantir recorrência, qual a mecânica de fechamento ideal de agenda na retirada da capa?",
        options: [
          {
            text: "'Prontinho Carlos, valeu pela compra! Volta quando o cabelo tiver cutucando a orelha de novo.'",
            xpEffect: 15,
            feedback: "Você deixou o agendamento nas mãos dele. Ele pode demorar até 45 dias para lembrar de cortar novamente ou parar em outro lugar mais cômodo.",
            isCorrect: false,
            nextStepId: null
          },
          {
            text: "Prepara a agenda do celular/recepção e com postura diz: 'Seu Carlos, seu corte social cresce e começa a embaraçar na franja daqui a exatos 15 dias. Vamos deixar garantido seu retoque de corte e hidratação para Quinta dia 20 às 17h, o mesmo horário de hoje antes da sua reunião mensal?'",
            xpEffect: 100,
            feedback: "'Olha, excelente sacada. Quinta às 17h para mim fica fantástico, já bloqueio a agenda da empresa. Deixa já marcado!' Seu Carlos se tornou um cliente de agenda blindada recorrente!",
            isCorrect: true,
            nextStepId: null
          }
        ]
      }
    ]
  },
  {
    id: "sc2",
    customerName: "Gabriel (Jovem Estudante de TI, Cabelo Longo e Sem Estilo)",
    customerAvatar: "👦",
    customerProfile: "Tem 23 anos, trabalha de home-office. Gosta de cultura geek. Tem cabelo longo e desajeitado, mas tem receio de cortar curto porque acha que vai ficar 'com cara de coxinha'.",
    initialMessage: "Cara, quero dar uma mudada mas tenho medo de corte militar escovado... o que você acha?",
    steps: [
      {
        id: 1,
        prompt: "Como você usa o Visagismo e o Diagnóstico para ganhar a confiança de Gabriel?",
        options: [
          {
            text: "'Corta tudo no degradê bem alto na 1 e joga um risco de navalha lateral pra ficar moderno.'",
            xpEffect: 10,
            feedback: "Gabriel sente que você ignorou o estilo geek reservado dele e tentou empurrar o corte padrão que você faz em todo mundo. Ficou assustado.",
            isCorrect: false,
            nextStepId: null
          },
          {
            text: "Usa o espelho: 'Gabriel, seu rosto tem linhas mais ovais e você trabalha com tecnologia, então um visual muito clássico não combina. Que tal fazermos um corte texturizado Pompadour Moderno? Tiramos o peso nas laterais com tesouras suaves, mas mantemos o topo volumoso e despojado aplicando point cutting de franja, o que dá leveza sem ficar certinho demais.'",
            xpEffect: 65,
            feedback: "Gabriel abre um sorriso aliviado: 'Cara! Exatamente, não quero parecer muito formal, mas preciso estar apresentável em reuniões na webcam. Curti muito essa ideia do despojado texturizado!'",
            isCorrect: true,
            nextStepId: 2
          }
        ]
      },
      {
        id: 2,
        prompt: "Durante o corte, você usa a técnica de 'Point Cutting' que ele assiste você demonstrar e explicar com entusiasmo. Como você transforma esse momento de educação técnica na venda da pomada modeladora de efeito fosco?",
        options: [
          {
            text: "Diz que ele precisa comprar cera, aplica no cabelo dele sem explicar, e cobra na nota do caixa.",
            xpEffect: 15,
            feedback: "Ele paga constrangido, mas se sente enganado e não usará o produto direito de manhã, além do risco de pedir reembolso.",
            isCorrect: false,
            nextStepId: null
          },
          {
            text: "Finaliza o corte, seca o cabelo dele mostrando a técnica de jato de ar frio, pega uma pequena porção de Pomada de Argila Efeito Matte Seco, esfrega até sumir na mão e ensina: 'Sinta o textura áspera das suas pontas se moldando. Essa pomada de argila dá volume exatamente onde o point cutting foi feito, sem deixar brilhoso ou com cara de melecado. Pega nela aqui...' (passa o pote para ele) '...é à base de água, sai no banho super rápido.'",
            xpEffect: 90,
            feedback: "Gabriel passa a mão no cabelo e aperta o frasco: 'Caramba, nem sinto que tem produto e ficou muito massa esse topete leve! Com certeza vou levar uma dessa, vai salvar minhas manhãs digitais.' Venda fechada!",
            isCorrect: true,
            nextStepId: null
          }
        ]
      }
    ]
  }
];
