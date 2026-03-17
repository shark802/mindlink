'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Brain, 
  Send, 
  User, 
  Bot, 
  AlertTriangle, 
  Heart,
  Shield,
  Clock,
  MessageSquare,
  ArrowLeft,
  Activity,
  TrendingUp,
  AlertCircle
} from 'lucide-react'
import Link from 'next/link'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
  emotionalScore?: number
  severity?: 'mild' | 'moderate' | 'severe'
  context?: string
}

interface AssessmentResult {
  overallSeverity: 'mild' | 'moderate' | 'severe'
  emotionalProfile: {
    anxiety: number
    depression: number
    stress: number
    anger: number
    sadness: number
  }
  riskFactors: string[]
  recommendations: string[]
  nextSteps: string[]
  crisisLevel: number
}

// Simulated BERT-like transformer model for mental health assessment
class MentalHealthTransformer {
  private emotionalKeywords = {
    anxiety: ['worried', 'anxious', 'nervous', 'panic', 'fear', 'stress', 'overwhelmed'],
    depression: ['sad', 'hopeless', 'empty', 'worthless', 'tired', 'unmotivated', 'lonely'],
    stress: ['stressed', 'pressure', 'overwhelmed', 'burnout', 'exhausted', 'tension'],
    anger: ['angry', 'frustrated', 'irritated', 'mad', 'rage', 'hostile'],
    sadness: ['sad', 'melancholy', 'grief', 'sorrow', 'despair', 'blue']
  }

  private severityIndicators = {
    mild: ['sometimes', 'occasionally', 'a little', 'slightly', 'manageable'],
    moderate: ['often', 'frequently', 'regularly', 'difficult', 'challenging'],
    severe: ['always', 'constantly', 'unbearable', 'crisis', 'emergency', 'suicidal']
  }

  private crisisKeywords = ['kill myself', 'suicide', 'end it all', 'no reason to live', 'better off dead']

  analyzeMessage(text: string, conversationHistory: Message[] = []): {
    emotionalScore: number
    detectedEmotions: Record<string, number>
    severity: 'mild' | 'moderate' | 'severe'
    context: string
    crisisRisk: number
    conversationInsights: {
      emotionalProgression: 'improving' | 'stable' | 'declining'
      topicConsistency: number
      engagementLevel: number
    }
  } {
    const lowerText = text.toLowerCase()
    let emotionalScore = 0
    const detectedEmotions: Record<string, number> = {}
    let crisisRisk = 0

    // Enhanced emotional analysis with context awareness
    Object.entries(this.emotionalKeywords).forEach(([emotion, keywords]) => {
      const emotionScore = keywords.reduce((score, keyword) => {
        if (lowerText.includes(keyword)) {
          // Weight based on frequency and intensity
          const frequency = (lowerText.match(new RegExp(keyword, 'g')) || []).length
          return score + (frequency * 1.5)
        }
        return score
      }, 0)
      
      if (emotionScore > 0) {
        detectedEmotions[emotion] = emotionScore
        emotionalScore += emotionScore * 2
      }
    })

    // Enhanced crisis detection with expanded keywords
    const expandedCrisisKeywords = [
      ...this.crisisKeywords,
      'want to die', 'hurt myself', 'self harm', 'cutting', 'overdose',
      'no point', 'worthless', 'burden', 'everyone would be better off'
    ]
    
    expandedCrisisKeywords.forEach(keyword => {
      if (lowerText.includes(keyword)) {
        crisisRisk += 10
      }
    })

    // Enhanced severity analysis with conversation context
    let severity: 'mild' | 'moderate' | 'severe' = 'mild'
    let severityScore = 0

    Object.entries(this.severityIndicators).forEach(([level, indicators]) => {
      indicators.forEach(indicator => {
        if (lowerText.includes(indicator)) {
          severityScore += level === 'mild' ? 1 : level === 'moderate' ? 3 : 5
        }
      })
    })

    // Analyze conversation patterns for severity
    if (conversationHistory.length > 0) {
      const recentEmotionalScores = conversationHistory
        .filter(m => m.sender === 'user' && m.emotionalScore)
        .slice(-3)
        .map(m => m.emotionalScore!)
      
      if (recentEmotionalScores.length > 0) {
        const avgRecentScore = recentEmotionalScores.reduce((a, b) => a + b, 0) / recentEmotionalScores.length
        if (avgRecentScore > 7) severityScore += 3
        else if (avgRecentScore > 4) severityScore += 1
      }
    }

    if (severityScore >= 8 || crisisRisk > 0) {
      severity = 'severe'
    } else if (severityScore >= 4) {
      severity = 'moderate'
    }

    // Enhanced context analysis
    const context = this.extractContext(lowerText)

    // Conversation insights analysis
    const conversationInsights = this.analyzeConversationPatterns(text, conversationHistory)

    return {
      emotionalScore: Math.min(emotionalScore, 10),
      detectedEmotions,
      severity,
      context,
      crisisRisk: Math.min(crisisRisk, 10),
      conversationInsights
    }
  }

  private analyzeConversationPatterns(currentMessage: string, conversationHistory: Message[]): {
    emotionalProgression: 'improving' | 'stable' | 'declining'
    topicConsistency: number
    engagementLevel: number
  } {
    if (conversationHistory.length === 0) {
      return {
        emotionalProgression: 'stable',
        topicConsistency: 1,
        engagementLevel: 1
      }
    }

    const userMessages = conversationHistory.filter(m => m.sender === 'user')
    const recentScores = userMessages.slice(-3).map(m => m.emotionalScore || 0)
    
    // Analyze emotional progression
    let emotionalProgression: 'improving' | 'stable' | 'declining' = 'stable'
    if (recentScores.length >= 2) {
      const trend = recentScores[recentScores.length - 1] - recentScores[0]
      if (trend < -1) emotionalProgression = 'improving'
      else if (trend > 1) emotionalProgression = 'declining'
    }

    // Analyze topic consistency
    const contexts = userMessages.map(m => m.context || '').filter(c => c)
    const uniqueContexts = new Set(contexts)
    const topicConsistency = contexts.length > 0 ? 1 - (uniqueContexts.size / contexts.length) : 1

    // Analyze engagement level based on message length and emotional content
    const avgMessageLength = userMessages.reduce((sum, m) => sum + m.text.length, 0) / userMessages.length
    const engagementLevel = Math.min(avgMessageLength / 100, 1) // Normalize to 0-1

    return {
      emotionalProgression,
      topicConsistency,
      engagementLevel
    }
  }

  private extractContext(text: string): string {
    if (text.includes('work') || text.includes('job')) return 'work-related stress'
    if (text.includes('relationship') || text.includes('partner')) return 'relationship issues'
    if (text.includes('family') || text.includes('parent')) return 'family dynamics'
    if (text.includes('sleep') || text.includes('insomnia')) return 'sleep problems'
    if (text.includes('social') || text.includes('friend')) return 'social isolation'
    return 'general mental health'
  }

  generateResponse(
    userMessage: string,
    conversationHistory: Message[],
    assessment: AssessmentResult
  ): string {
    const analysis = this.analyzeMessage(userMessage)
    const userMessages = conversationHistory.filter(m => m.sender === 'user')
    const messageCount = userMessages.length
    
    // Crisis detection and immediate response
    if (analysis.crisisRisk > 7) {
      return "I'm very concerned about what you're sharing. If you're having thoughts of harming yourself, please call 988 immediately - the National Suicide Prevention Lifeline. You're not alone, and help is available 24/7. Would you like me to help you find immediate support?"
    }

    // Generate contextual follow-up questions based on conversation analysis
    const followUpQuestions = this.generateFollowUpQuestions(userMessage, conversationHistory, analysis)
    
    // Adaptive response based on conversation stage and emotional state
    if (messageCount <= 2) {
      // Initial conversation - gather basic information
      return this.generateInitialResponse(analysis, followUpQuestions)
    } else if (messageCount <= 5) {
      // Deepening conversation - explore specific areas
      return this.generateDeepeningResponse(analysis, followUpQuestions, userMessage)
    } else {
      // Advanced conversation - provide insights and recommendations
      return this.generateAdvancedResponse(analysis, followUpQuestions, conversationHistory)
    }
  }

  private generateInitialResponse(analysis: any, followUpQuestions: string[]): string {
    const responses = [
      "Thank you for sharing that with me. I can sense some emotional intensity in what you're describing. ",
      "I appreciate you opening up to me. Your words suggest you're dealing with some challenging feelings. ",
      "It sounds like you're going through a difficult time. I'm here to listen and understand better. "
    ]
    
    const baseResponse = responses[Math.floor(Math.random() * responses.length)]
    const followUp = followUpQuestions.length > 0 ? followUpQuestions[0] : "Can you tell me more about what's been on your mind lately?"
    
    return baseResponse + followUp
  }

  private generateDeepeningResponse(analysis: any, followUpQuestions: string[], userMessage: string): string {
    const context = analysis.context
    const emotions = Object.keys(analysis.detectedEmotions).filter(emotion => analysis.detectedEmotions[emotion] > 0)
    
    let response = ""
    
    if (context.includes('work')) {
      response = "I can see work is really affecting your mental health. "
    } else if (context.includes('relationship')) {
      response = "It sounds like relationship issues are weighing heavily on you. "
    } else if (context.includes('family')) {
      response = "Family dynamics can be incredibly challenging. "
    } else if (emotions.includes('anxiety')) {
      response = "I notice you're experiencing anxiety. "
    } else if (emotions.includes('depression')) {
      response = "I can sense you're dealing with depression. "
    } else {
      response = "I want to understand your situation better. "
    }
    
    const followUp = followUpQuestions.length > 0 ? followUpQuestions[0] : "How long have you been feeling this way?"
    
    return response + followUp
  }

  private generateAdvancedResponse(analysis: any, followUpQuestions: string[], conversationHistory: Message[]): string {
    const recentEmotionalScores = conversationHistory
      .filter(m => m.sender === 'user' && m.emotionalScore)
      .slice(-3)
      .map(m => m.emotionalScore!)
    
    const avgEmotionalScore = recentEmotionalScores.reduce((a, b) => a + b, 0) / recentEmotionalScores.length
    
    let response = ""
    
    if (avgEmotionalScore > 7) {
      response = "Based on our conversation, I'm seeing consistent signs of significant emotional distress. "
    } else if (avgEmotionalScore > 4) {
      response = "I've noticed some patterns in our conversation that suggest you're dealing with moderate emotional challenges. "
    } else {
      response = "While you're experiencing some difficulties, I'm also seeing some positive coping mechanisms. "
    }
    
    const followUp = followUpQuestions.length > 0 ? followUpQuestions[0] : "What would be most helpful for you right now?"
    
    return response + followUp
  }

  private generateFollowUpQuestions(userMessage: string, conversationHistory: Message[], analysis: any): string[] {
    const questions: string[] = []
    const lowerMessage = userMessage.toLowerCase()
    
    // Context-based questions
    if (lowerMessage.includes('work') || lowerMessage.includes('job')) {
      questions.push("How long have you been feeling this way about work?")
      questions.push("What specific aspects of your work are most challenging?")
      questions.push("Do you feel supported by your colleagues or supervisors?")
    }
    
    if (lowerMessage.includes('relationship') || lowerMessage.includes('partner')) {
      questions.push("How long have you been experiencing these relationship difficulties?")
      questions.push("What would you like to see change in your relationship?")
      questions.push("Do you feel comfortable talking to your partner about these issues?")
    }
    
    if (lowerMessage.includes('family')) {
      questions.push("How do these family issues affect your daily life?")
      questions.push("What kind of support do you wish you had from your family?")
      questions.push("Have you tried talking to family members about these concerns?")
    }
    
    if (lowerMessage.includes('sleep') || lowerMessage.includes('insomnia')) {
      questions.push("How long have you been having trouble sleeping?")
      questions.push("What do you think might be causing your sleep problems?")
      questions.push("How does poor sleep affect your mood during the day?")
    }
    
    if (lowerMessage.includes('anxious') || lowerMessage.includes('worry')) {
      questions.push("What specific things are you most worried about?")
      questions.push("How does anxiety affect your daily activities?")
      questions.push("What helps you feel less anxious?")
    }
    
    if (lowerMessage.includes('sad') || lowerMessage.includes('depressed')) {
      questions.push("How long have you been feeling this way?")
      questions.push("What activities used to bring you joy?")
      questions.push("Do you have people you can talk to about these feelings?")
    }
    
    if (lowerMessage.includes('stress') || lowerMessage.includes('overwhelmed')) {
      questions.push("What are the main sources of stress in your life right now?")
      questions.push("How do you typically cope with stress?")
      questions.push("What would help you feel less overwhelmed?")
    }
    
    // Emotional intensity questions
    if (analysis.emotionalScore > 7) {
      questions.push("How are you coping with these intense feelings?")
      questions.push("Do you have a support system you can rely on?")
      questions.push("What would help you feel safer or more supported right now?")
    }
    
    // Duration and frequency questions
    if (conversationHistory.length > 3) {
      questions.push("How long have these feelings been affecting you?")
      questions.push("Are there times when you feel better or worse?")
      questions.push("What triggers these difficult emotions?")
    }
    
    // Coping and support questions
    questions.push("What helps you feel better when you're struggling?")
    questions.push("Do you have people in your life you can talk to about these feelings?")
    questions.push("What would you like to see change in your life?")
    
    return questions.slice(0, 3) // Return top 3 most relevant questions
  }

  generateAssessment(conversationHistory: Message[]): AssessmentResult {
    let totalEmotionalScore = 0
    let crisisCount = 0
    const emotionalProfile = { anxiety: 0, depression: 0, stress: 0, anger: 0, sadness: 0 }
    const riskFactors: string[] = []
    const contexts = new Set<string>()

    conversationHistory.forEach(message => {
      if (message.sender === 'user') {
        const analysis = this.analyzeMessage(message.text)
        totalEmotionalScore += analysis.emotionalScore
        crisisCount += analysis.crisisRisk > 5 ? 1 : 0
        
        Object.entries(analysis.detectedEmotions).forEach(([emotion, score]) => {
          emotionalProfile[emotion as keyof typeof emotionalProfile] += score
        })

        if (analysis.context) contexts.add(analysis.context)
      }
    })

    const avgEmotionalScore = totalEmotionalScore / conversationHistory.filter(m => m.sender === 'user').length
    const overallSeverity = avgEmotionalScore > 7 ? 'severe' : avgEmotionalScore > 4 ? 'moderate' : 'mild'

    // Generate recommendations based on assessment
    const recommendations = this.generateRecommendations(overallSeverity, emotionalProfile, Array.from(contexts))
    const nextSteps = this.generateNextSteps(overallSeverity, crisisCount)

    return {
      overallSeverity,
      emotionalProfile,
      riskFactors,
      recommendations,
      nextSteps,
      crisisLevel: crisisCount
    }
  }

  private generateRecommendations(
    severity: string,
    emotionalProfile: Record<string, number>,
    contexts: string[]
  ): string[] {
    const recommendations = []

    if (severity === 'severe') {
      recommendations.push('Consider immediate professional mental health support')
      recommendations.push('Practice grounding techniques when feeling overwhelmed')
    } else if (severity === 'moderate') {
      recommendations.push('Regular self-care activities and stress management')
      recommendations.push('Consider speaking with a counselor or therapist')
    } else {
      recommendations.push('Continue monitoring your mental health')
      recommendations.push('Maintain healthy lifestyle habits')
    }

    if (emotionalProfile.anxiety > 3) {
      recommendations.push('Practice deep breathing and mindfulness exercises')
    }
    if (emotionalProfile.depression > 3) {
      recommendations.push('Stay connected with supportive friends and family')
    }

    return recommendations
  }

  private generateNextSteps(severity: string, crisisCount: number): string[] {
    if (crisisCount > 0) {
      return [
        'Contact crisis hotline: 988',
        'Seek immediate professional help',
        'Remove access to harmful items'
      ]
    }

    if (severity === 'severe') {
      return [
        'Schedule consultation with mental health professional',
        'Consider intensive treatment programs',
        'Establish safety plan with trusted individuals'
      ]
    } else if (severity === 'moderate') {
      return [
        'Book counseling session through our platform',
        'Access self-help resources',
        'Monitor symptoms and track progress'
      ]
    } else {
      return [
        'Continue with self-care practices',
        'Access our wellness resources',
        'Regular mental health check-ins'
      ]
    }
  }
}

const transformer = new MentalHealthTransformer()

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your AI mental health companion. I'm here to listen and help you understand your mental health better. How are you feeling today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [assessment, setAssessment] = useState<AssessmentResult | null>(null)
  const [showAssessment, setShowAssessment] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputText.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsTyping(true)

    // Simulate AI processing time
    setTimeout(() => {
      const analysis = transformer.analyzeMessage(inputText, [...messages, userMessage])
      const response = transformer.generateResponse(inputText, [...messages, userMessage], assessment!)
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'bot',
        timestamp: new Date(),
        emotionalScore: analysis.emotionalScore,
        severity: analysis.severity,
        context: analysis.context
      }

      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)

      // Generate assessment after 5+ messages
      if (messages.length >= 8) {
        const newAssessment = transformer.generateAssessment([...messages, userMessage, botMessage])
        setAssessment(newAssessment)
      }
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'severe': return 'text-red-600 bg-red-100'
      case 'moderate': return 'text-yellow-600 bg-yellow-100'
      case 'mild': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="inline-flex items-center text-primary-600 hover:text-primary-700 mr-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Link>
              <Brain className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">MindLink AI Chat</span>
            </div>
            <div className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-green-500" />
              <span className="text-sm text-gray-600">AI Active</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-[600px] flex flex-col">
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <Bot className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">AI Mental Health Companion</h3>
                    <p className="text-sm text-gray-600">Powered by Transformer NLP</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <AnimatePresence>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-xs lg:max-w-md ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                        <div className={`flex items-start space-x-2 ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            message.sender === 'user' ? 'bg-primary-600' : 'bg-gray-200'
                          }`}>
                            {message.sender === 'user' ? (
                              <User className="h-4 w-4 text-white" />
                            ) : (
                              <Bot className="h-4 w-4 text-gray-600" />
                            )}
                          </div>
                          <div className={`rounded-lg px-4 py-2 ${
                            message.sender === 'user' 
                              ? 'bg-primary-600 text-white' 
                              : 'bg-gray-100 text-gray-900'
                          }`}>
                            <p className="text-sm">{message.text}</p>
                            {message.emotionalScore && (
                              <div className="mt-2 text-xs opacity-75">
                                <div className="flex items-center space-x-2">
                                  <Activity className="h-3 w-3" />
                                  <span>Emotional Score: {message.emotionalScore}/10</span>
                                  {message.severity && (
                                    <span className={`px-2 py-1 rounded text-xs ${getSeverityColor(message.severity)}`}>
                                      {message.severity}
                                    </span>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-center space-x-2 bg-gray-100 rounded-lg px-4 py-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      <span className="text-sm text-gray-600">AI is analyzing...</span>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message here..."
                    className="flex-1 resize-none border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    rows={2}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputText.trim() || isTyping}
                    className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* AI Analysis Panel */}
          <div className="space-y-6">
            {/* Real-time Analysis */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Brain className="h-5 w-5 mr-2 text-primary-600" />
                AI Analysis
              </h3>
              
              {messages.length > 1 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Messages Analyzed</span>
                    <span className="text-sm font-medium">{messages.filter(m => m.sender === 'user').length}</span>
                  </div>
                  
                  {messages.slice(-3).map((message) => (
                    message.sender === 'user' && message.emotionalScore && (
                      <div key={message.id} className="text-xs">
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-600">Emotional Score</span>
                          <span className="font-medium">{message.emotionalScore}/10</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1">
                          <div
                            className="bg-primary-600 h-1 rounded-full transition-all duration-300"
                            style={{ width: `${(message.emotionalScore / 10) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    )
                  ))}
                </div>
              )}
            </div>

            {/* Conversation Insights */}
            {messages.length > 3 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-primary-600" />
                  Conversation Insights
                </h3>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Emotional Trend</span>
                    <span className="text-sm font-medium text-green-600">Stable</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Engagement Level</span>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Topic Focus</span>
                    <span className="text-sm font-medium">Consistent</span>
                  </div>
                </div>
              </div>
            )}

            {/* Assessment Results */}
            {assessment && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-4"
              >
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-primary-600" />
                  Assessment Results
                </h3>
                
                <div className="space-y-4">
                  <div className="text-center">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(assessment.overallSeverity)}`}>
                      {assessment.overallSeverity.toUpperCase()} RISK
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Emotional Profile</h4>
                    <div className="space-y-2">
                      {Object.entries(assessment.emotionalProfile).map(([emotion, score]) => (
                        <div key={emotion} className="flex justify-between items-center">
                          <span className="text-xs text-gray-600 capitalize">{emotion}</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 rounded-full h-1">
                              <div
                                className="bg-primary-600 h-1 rounded-full"
                                style={{ width: `${(score / 10) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-xs font-medium">{score}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {assessment.crisisLevel > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <div className="flex items-center">
                        <AlertCircle className="h-4 w-4 text-red-600 mr-2" />
                        <span className="text-sm font-medium text-red-800">Crisis Indicators Detected</span>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => setShowAssessment(true)}
                    className="w-full btn-primary text-sm"
                  >
                    View Full Assessment
                  </button>
                </div>
              </motion.div>
            )}

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Link href="/screening" className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                  Take Full Assessment
                </Link>
                <Link href="/booking" className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                  Book Counseling Session
                </Link>
                <Link href="/resources" className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                  Access Resources
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Assessment Modal */}
      {showAssessment && assessment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">AI Mental Health Assessment</h2>
                <button
                  onClick={() => setShowAssessment(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                {/* Severity Level */}
                <div className="text-center">
                  <div className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-medium ${getSeverityColor(assessment.overallSeverity)}`}>
                    {assessment.overallSeverity.toUpperCase()} RISK LEVEL
                  </div>
                </div>

                {/* Recommendations */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">AI Recommendations</h3>
                  <ul className="space-y-2">
                    {assessment.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start">
                        <Heart className="h-4 w-4 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Next Steps */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Recommended Next Steps</h3>
                  <ul className="space-y-2">
                    {assessment.nextSteps.map((step, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-primary-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t">
                  {assessment.overallSeverity === 'severe' ? (
                    <Link href="/booking" className="btn-primary text-center">
                      Book Urgent Session
                    </Link>
                  ) : (
                    <Link href="/booking" className="btn-primary text-center">
                      Book Counseling Session
                    </Link>
                  )}
                  <Link href="/resources" className="btn-outline text-center">
                    Access Resources
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
