import React, { useState } from 'react';
import { Camera, Shield, AlertTriangle, CheckCircle, Eye, Lock, Users } from 'lucide-react';

export default function LGPDCondominios() {
  const [areaAtiva, setAreaAtiva] = useState(null);
  const [cenarioAtivo, setCenarioAtivo] = useState(null);

  const areas = [
    {
      id: 'comum',
      nome: 'Áreas Comuns',
      icon: Users,
      cor: 'emerald',
      permitido: true,
      titulo: 'PODE FILMAR ✓',
      explicacao: 'Áreas comuns são consideradas de interesse legítimo do condomínio',
      detalhes: [
        'Hall de entrada e corredores',
        'Elevadores',
        'Garagem',
        'Área de lazer (piscina, salão de festas)',
        'Portaria'
      ],
      fundamentoLegal: 'Art. 7º, IX e Art. 10 da LGPD - Interesse legítimo',
      cuidados: [
        'Avisar claramente com placas visíveis',
        'Não filmar áreas íntimas (banheiros, vestiários)',
        'Limitar tempo de armazenamento (geralmente 30-60 dias)',
        'Controlar acesso às imagens',
        'Nomear responsável pela proteção de dados'
      ]
    },
    {
      id: 'privada',
      nome: 'Áreas Privativas',
      icon: Lock,
      cor: 'red',
      permitido: false,
      titulo: 'NÃO PODE FILMAR ✗',
      explicacao: 'Violação da privacidade e intimidade dos moradores',
      detalhes: [
        'Interior dos apartamentos',
        'Varandas privativas',
        'Portas de apartamentos (focando)',
        'Janelas que permitam ver o interior'
      ],
      fundamentoLegal: 'Art. 5º, X da Constituição Federal - Intimidade e vida privada',
      cuidados: [
        'Câmeras devem ser posicionadas para NÃO captar áreas privativas',
        'Ângulo de visão deve ser limitado',
        'Proibido zoom em portas ou janelas',
        'Respeitar a privacidade doméstica'
      ]
    },
    {
      id: 'sensivel',
      nome: 'Áreas Sensíveis',
      icon: AlertTriangle,
      cor: 'amber',
      permitido: false,
      titulo: 'PROIBIDO ✗✗',
      explicacao: 'Áreas onde há expectativa legítima de privacidade',
      detalhes: [
        'Banheiros',
        'Vestiários',
        'Saunas',
        'Salas de massagem',
        'Consultórios médicos no condomínio'
      ],
      fundamentoLegal: 'Art. 11 da LGPD - Dados sensíveis e Art. 5º, X da CF',
      cuidados: [
        'NUNCA instalar câmeras nessas áreas',
        'Crime de violação de intimidade (Art. 216-B do Código Penal)',
        'Passível de processo criminal e civil',
        'Danos morais significativos'
      ]
    }
  ];

  const cenarios = [
    {
      id: 1,
      titulo: '🎯 Cenário 1: Síndico quer instalar câmeras',
      situacao: 'O síndico decidiu sozinho instalar 15 câmeras no condomínio sem consultar ninguém',
      problema: 'ERRO! Decisão unilateral sem aprovação da assembleia',
      solucao: 'Deve convocar assembleia, aprovar por maioria, definir locais, propósito, tempo de guarda e responsável',
      nivelProblema: 'alto'
    },
    {
      id: 2,
      titulo: '🎯 Cenário 2: Gravação por 2 anos',
      situacao: 'O condomínio guarda todas as gravações por 2 anos "para garantir"',
      problema: 'EXCESSO! A LGPD exige proporcionalidade e finalidade',
      solucao: 'Prazo recomendado: 30 a 60 dias. Só manter mais tempo se houver investigação específica',
      nivelProblema: 'alto'
    },
    {
      id: 3,
      titulo: '🎯 Cenário 3: Moradora pede para ver as imagens',
      situacao: 'Uma moradora quer ver imagens dela mesma na garagem de ontem',
      problema: 'Sem procedimento definido, o síndico não sabe o que fazer',
      solucao: 'LGPD garante direito de acesso (Art. 18, II). Condomínio deve ter procedimento para atender em até 15 dias',
      nivelProblema: 'medio'
    },
    {
      id: 4,
      titulo: '🎯 Cenário 4: Vazamento de imagens',
      situacao: 'Funcionário compartilhou vídeo engraçado do elevador no WhatsApp',
      problema: 'GRAVE! Uso indevido de dados pessoais',
      solucao: 'Condomínio responde solidariamente. Pode gerar multa de até 2% do faturamento (até R$ 50 milhões) + danos morais',
      nivelProblema: 'critico'
    }
  ];

  const boas_praticas = [
    { texto: 'Aprovar instalação em assembleia (maioria simples)', icon: Users },
    { texto: 'Placas visíveis: "Sorsorria, você está sendo filmado" + LGPD', icon: Eye },
    { texto: 'Nomear DPO (Encarregado de Dados) - pode ser síndico ou terceiro', icon: Shield },
    { texto: 'Definir finalidade: segurança patrimonial', icon: CheckCircle },
    { texto: 'Limitar acesso: só síndico e portaria', icon: Lock },
    { texto: 'Prazo de guarda: 30-60 dias máximo', icon: Camera }
  ];

  const getCorClasse = (cor) => {
    const cores = {
      emerald: 'bg-emerald-500 text-white',
      red: 'bg-red-500 text-white',
      amber: 'bg-amber-500 text-white'
    };
    return cores[cor];
  };

  const getCorBorda = (cor) => {
    const cores = {
      emerald: 'border-emerald-500',
      red: 'border-red-500',
      amber: 'border-amber-500'
    };
    return cores[cor];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Camera className="w-12 h-12 text-blue-400" />
            <Shield className="w-12 h-12 text-emerald-400" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-3">
            LGPD em Condomínios
          </h1>
          <p className="text-xl text-blue-200">
            Onde você pode (e não pode) filmar: Guia prático e visual
          </p>
        </div>

        {/* Cards de Áreas */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {areas.map((area) => {
            const Icon = area.icon;
            return (
              <div
                key={area.id}
                onClick={() => setAreaAtiva(areaAtiva === area.id ? null : area.id)}
                className={`cursor-pointer bg-white rounded-xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:scale-105 ${
                  areaAtiva === area.id ? 'ring-4 ring-blue-400' : ''
                }`}
              >
                <div className={`p-6 ${getCorClasse(area.cor)}`}>
                  <Icon className="w-12 h-12 mb-3" />
                  <h3 className="text-2xl font-bold">{area.nome}</h3>
                  <p className="text-lg mt-2 font-semibold">{area.titulo}</p>
                </div>
                
                {areaAtiva === area.id && (
                  <div className="p-6 bg-slate-50">
                    <p className="text-gray-700 font-medium mb-4">{area.explicacao}</p>
                    
                    <div className="mb-4">
                      <h4 className="font-bold text-gray-800 mb-2">📍 Exemplos:</h4>
                      <ul className="space-y-1">
                        {area.detalhes.map((detalhe, idx) => (
                          <li key={idx} className="text-gray-600 text-sm">• {detalhe}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-4 p-3 bg-blue-50 rounded border-l-4 border-blue-500">
                      <p className="text-xs font-semibold text-blue-900">⚖️ Fundamento Legal:</p>
                      <p className="text-xs text-blue-800 mt-1">{area.fundamentoLegal}</p>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-800 mb-2">⚠️ Cuidados:</h4>
                      <ul className="space-y-1">
                        {area.cuidados.map((cuidado, idx) => (
                          <li key={idx} className="text-gray-600 text-sm">✓ {cuidado}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Cenários Práticos */}
        <div className="bg-white rounded-xl shadow-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-amber-500" />
            Cenários do Dia a Dia
          </h2>
          
          <div className="space-y-4">
            {cenarios.map((cenario) => {
              const cores = {
                critico: 'bg-red-100 border-red-500 text-red-900',
                alto: 'bg-orange-100 border-orange-500 text-orange-900',
                medio: 'bg-yellow-100 border-yellow-500 text-yellow-900'
              };
              
              return (
                <div key={cenario.id} className="border-2 border-gray-200 rounded-lg overflow-hidden">
                  <div
                    onClick={() => setCenarioAtivo(cenarioAtivo === cenario.id ? null : cenario.id)}
                    className="p-4 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                  >
                    <h3 className="font-bold text-lg text-gray-800">{cenario.titulo}</h3>
                  </div>
                  
                  {cenarioAtivo === cenario.id && (
                    <div className="p-4 space-y-3">
                      <div className="bg-blue-50 p-3 rounded border-l-4 border-blue-500">
                        <p className="text-sm font-semibold text-blue-900">📋 Situação:</p>
                        <p className="text-sm text-blue-800">{cenario.situacao}</p>
                      </div>
                      
                      <div className={`p-3 rounded border-l-4 ${cores[cenario.nivelProblema]}`}>
                        <p className="text-sm font-semibold">⛔ Problema:</p>
                        <p className="text-sm">{cenario.problema}</p>
                      </div>
                      
                      <div className="bg-emerald-50 p-3 rounded border-l-4 border-emerald-500">
                        <p className="text-sm font-semibold text-emerald-900">✅ Solução:</p>
                        <p className="text-sm text-emerald-800">{cenario.solucao}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Boas Práticas */}
        <div className="bg-gradient-to-r from-emerald-500 to-blue-500 rounded-xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <CheckCircle className="w-8 h-8" />
            Checklist: Condomínio em Conformidade
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            {boas_praticas.map((pratica, idx) => {
              const Icon = pratica.icon;
              return (
                <div key={idx} className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-4 flex items-start gap-3">
                  <Icon className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                  <p className="text-white font-medium">{pratica.texto}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer com informação importante */}
        <div className="mt-8 bg-red-900 bg-opacity-20 border-2 border-red-500 rounded-xl p-6">
          <h3 className="text-xl font-bold text-red-300 mb-3">⚠️ Atenção: Penalidades</h3>
          <div className="text-red-100 space-y-2">
            <p>• <strong>Multa ANPD:</strong> até 2% do faturamento (limite R$ 50 milhões)</p>
            <p>• <strong>Danos morais:</strong> cada morador afetado pode processar</p>
            <p>• <strong>Crime:</strong> Art. 216-B CP (violação de intimidade) - até 1 ano de prisão</p>
            <p>• <strong>Responsabilidade:</strong> Condomínio E síndico podem responder</p>
          </div>
        </div>

      </div>
    </div>
  );
}
