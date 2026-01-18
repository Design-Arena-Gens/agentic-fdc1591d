'use client'

import { useState } from 'react'
import styles from './page.module.css'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface UserProfile {
  name: string
  weight: number
  height: number
  goal: number
  age: number
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Olá! Eu sou sua assistente virtual de emagrecimento. Estou aqui para te ajudar a alcançar seus objetivos de forma saudável e sustentável. Como posso te ajudar hoje?'
    }
  ])
  const [input, setInput] = useState('')
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [showProfile, setShowProfile] = useState(false)

  const getIMC = (weight: number, height: number) => {
    const imc = weight / ((height / 100) ** 2)
    return imc.toFixed(1)
  }

  const getIMCCategory = (imc: number) => {
    if (imc < 18.5) return 'Abaixo do peso'
    if (imc < 25) return 'Peso normal'
    if (imc < 30) return 'Sobrepeso'
    if (imc < 35) return 'Obesidade grau I'
    if (imc < 40) return 'Obesidade grau II'
    return 'Obesidade grau III'
  }

  const getResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase()

    // Saudações
    if (msg.match(/\b(oi|olá|ola|hey|opa)\b/)) {
      return 'Olá! Como você está se sentindo hoje? Vamos trabalhar juntas nos seus objetivos!'
    }

    // Motivação
    if (msg.match(/\b(motivação|motivacao|desanimada|desistir|difícil|dificil)\b/)) {
      return 'Eu entendo que a jornada pode ser desafiadora, mas você é muito mais forte do que imagina! Lembre-se: cada pequeno passo conta. Não é sobre perfeição, é sobre progresso. Você está comprometida com sua saúde e isso já é uma grande vitória! 💪✨'
    }

    // Dieta / Alimentação
    if (msg.match(/\b(dieta|alimentação|alimentacao|comer|comida|refeição|refeicao)\b/)) {
      return 'Ótima pergunta sobre alimentação! Aqui estão dicas importantes:\n\n• Priorize alimentos naturais: frutas, vegetais, proteínas magras\n• Beba pelo menos 2L de água por dia\n• Evite ultraprocessados e açúcar em excesso\n• Faça 5-6 refeições menores ao dia\n• Não pule o café da manhã\n• Inclua fibras em todas as refeições\n\nQuer dicas de receitas saudáveis?'
    }

    // Exercícios
    if (msg.match(/\b(exercício|exercicio|treino|academia|atividade física|atividade fisica|malhar)\b/)) {
      return 'Exercícios são essenciais! Aqui está um plano para começar:\n\n• **Iniciantes**: 30 min de caminhada 3x/semana\n• **Intermediário**: Combine cardio + musculação 4x/semana\n• **Avançado**: Treinos HIIT + musculação 5x/semana\n\nLembre-se: a melhor atividade é aquela que você gosta e vai manter! Que tal começar com caminhadas ou dança?'
    }

    // Água
    if (msg.match(/\b(água|agua|hidratar|hidratação|hidratacao)\b/)) {
      return 'A hidratação é fundamental para o emagrecimento! A água:\n\n• Acelera o metabolismo em até 30%\n• Reduz a retenção de líquidos\n• Melhora a digestão\n• Controla a fome (muitas vezes confundimos sede com fome)\n\nDica: Beba um copo de água antes de cada refeição!'
    }

    // Peso/IMC
    if (msg.match(/\b(peso|imc|emagreci|engordei|balança|balanca)\b/)) {
      return 'Sobre o peso, é importante entender:\n\n• Não se pese todos os dias - escolha 1x por semana\n• O peso pode variar 1-2kg naturalmente\n• Foque em como você se sente, não só no número\n• Tire medidas corporais também\n• Fotos de progresso são mais motivadoras!\n\nO importante é a tendência ao longo do tempo, não flutuações diárias.'
    }

    // Ansiedade/Compulsão
    if (msg.match(/\b(ansiedade|ansiosa|compulsão|compulsao|comer demais|descontrole)\b/)) {
      return 'A ansiedade alimentar é muito comum. Estratégias que ajudam:\n\n• Identifique os gatilhos emocionais\n• Pratique mindful eating (comer com atenção)\n• Tenha lanches saudáveis disponíveis\n• Beba água quando sentir vontade de comer\n• Pratique respiração profunda\n• Faça um diário alimentar\n\nSe a compulsão for muito frequente, considere buscar apoio de um psicólogo especializado.'
    }

    // Sono
    if (msg.match(/\b(sono|dormir|insônia|insonia|cansada|cansaço|cansaco)\b/)) {
      return 'O sono é crucial para o emagrecimento! Dormir mal:\n\n• Aumenta hormônios da fome\n• Diminui a queima de gordura\n• Reduz sua energia para treinar\n• Aumenta compulsão por doces\n\nDicas: durma 7-8h por noite, evite telas 1h antes de dormir, mantenha horários regulares.'
    }

    // Meta/Objetivo
    if (msg.match(/\b(meta|objetivo|quanto|perder|emagrecer|kg|kilos)\b/)) {
      if (profile) {
        const toLose = profile.weight - profile.goal
        return `Sua meta é perder ${toLose}kg! Uma perda saudável é 0,5-1kg por semana.\n\nIsso significa:\n• ${(toLose / 4).toFixed(0)} semanas no melhor cenário\n• Cerca de ${Math.ceil(toLose / 4 / 4)} meses\n\nLembre-se: devagar e sempre! Mudanças sustentáveis são a chave para não recuperar o peso.`
      }
      return 'Uma meta saudável é perder 0,5-1kg por semana. Metas muito agressivas podem ser prejudiciais. Configure seu perfil para eu te dar metas personalizadas!'
    }

    // Receitas
    if (msg.match(/\b(receita|receitas|preparar|cozinhar)\b/)) {
      return 'Receitas saudáveis e deliciosas:\n\n**Café da manhã:**\n• Omelete de claras com tomate e espinafre\n• Mingau de aveia com frutas vermelhas\n\n**Almoço/Jantar:**\n• Frango grelhado com brócolis e batata doce\n• Salmão assado com salada colorida\n• Bowl de quinoa com legumes\n\n**Lanches:**\n• Iogurte grego com chia\n• Castanhas (porção de 30g)\n• Frutas com pasta de amendoim\n\nQuer mais detalhes de alguma receita?'
    }

    // Dicas gerais
    if (msg.match(/\b(dica|dicas|ajuda|como|fazer)\b/)) {
      return 'Aqui estão minhas melhores dicas:\n\n1. Estabeleça uma rotina\n2. Planeje suas refeições\n3. Durma bem (7-8h)\n4. Gerencie o estresse\n5. Celebre pequenas vitórias\n6. Seja paciente consigo mesma\n7. Busque apoio quando precisar\n8. Faça atividades que te dão prazer\n\nSobre o que você quer saber mais?'
    }

    // Resposta padrão
    return 'Posso te ajudar com:\n\n• Dicas de alimentação saudável\n• Planos de exercícios\n• Motivação e apoio emocional\n• Controle de ansiedade alimentar\n• Receitas saudáveis\n• Acompanhamento de metas\n\nO que você gostaria de saber?'
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = { role: 'user', content: input }
    const assistantMessage: Message = {
      role: 'assistant',
      content: getResponse(input)
    }

    setMessages([...messages, userMessage, assistantMessage])
    setInput('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const saveProfile = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const newProfile: UserProfile = {
      name: formData.get('name') as string,
      weight: Number(formData.get('weight')),
      height: Number(formData.get('height')),
      goal: Number(formData.get('goal')),
      age: Number(formData.get('age'))
    }
    setProfile(newProfile)
    setShowProfile(false)

    const imc = Number(getIMC(newProfile.weight, newProfile.height))
    const toLose = newProfile.weight - newProfile.goal

    setMessages([...messages, {
      role: 'assistant',
      content: `Prazer em te conhecer, ${newProfile.name}! 🌟\n\nVamos analisar seus dados:\n• Peso atual: ${newProfile.weight}kg\n• Altura: ${newProfile.height}cm\n• IMC: ${getIMC(newProfile.weight, newProfile.height)} (${getIMCCategory(imc)})\n• Meta: ${newProfile.goal}kg\n• A perder: ${toLose}kg\n\nVamos alcançar seus objetivos juntas! Por onde você quer começar?`
    }])
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>💜 Assistente de Emagrecimento</h1>
        <button
          className={styles.profileBtn}
          onClick={() => setShowProfile(!showProfile)}
        >
          {profile ? `${profile.name} - ${profile.weight}kg → ${profile.goal}kg` : 'Configurar Perfil'}
        </button>
      </header>

      {showProfile && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <h2>Seu Perfil</h2>
            <form onSubmit={saveProfile}>
              <input
                type="text"
                name="name"
                placeholder="Seu nome"
                defaultValue={profile?.name}
                required
              />
              <input
                type="number"
                name="age"
                placeholder="Idade"
                defaultValue={profile?.age}
                required
              />
              <input
                type="number"
                name="weight"
                placeholder="Peso atual (kg)"
                step="0.1"
                defaultValue={profile?.weight}
                required
              />
              <input
                type="number"
                name="height"
                placeholder="Altura (cm)"
                defaultValue={profile?.height}
                required
              />
              <input
                type="number"
                name="goal"
                placeholder="Peso objetivo (kg)"
                step="0.1"
                defaultValue={profile?.goal}
                required
              />
              <div className={styles.modalActions}>
                <button type="submit" className={styles.saveBtn}>Salvar</button>
                <button
                  type="button"
                  onClick={() => setShowProfile(false)}
                  className={styles.cancelBtn}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className={styles.chatContainer}>
        <div className={styles.messages}>
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`${styles.message} ${
                msg.role === 'user' ? styles.userMessage : styles.assistantMessage
              }`}
            >
              <div className={styles.messageContent}>
                {msg.content.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.inputContainer}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Digite sua mensagem..."
            className={styles.input}
          />
          <button onClick={handleSend} className={styles.sendBtn}>
            Enviar
          </button>
        </div>
      </div>

      <div className={styles.quickActions}>
        <button onClick={() => setInput('Preciso de motivação')}>💪 Motivação</button>
        <button onClick={() => setInput('Dicas de alimentação')}>🥗 Alimentação</button>
        <button onClick={() => setInput('Plano de exercícios')}>🏃‍♀️ Exercícios</button>
        <button onClick={() => setInput('Receitas saudáveis')}>👩‍🍳 Receitas</button>
      </div>
    </div>
  )
}
