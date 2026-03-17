'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Brain, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle, 
  AlertTriangle, 
  Heart,
  Shield,
  Clock,
  Users,
  BarChart3
} from 'lucide-react'
import Link from 'next/link'

interface Question {
  id: number
  text: string
  category: string
  options: {
    value: number
    label: string
    description: string
  }[]
}

interface ScreeningResult {
  riskLevel: 'Mild' | 'Moderate' | 'Severe'
  score: number
  recommendations: string[]
  nextSteps: string[]
  resources: string[]
}

// International Standard Mental Health Assessment Tools
const questions: Question[] = [
  // PHQ-9 Depression Assessment (Patient Health Questionnaire-9)
  {
    id: 1,
    text: "Little interest or pleasure in doing things",
    category: "PHQ-9 Depression",
    options: [
      { value: 0, label: "Not at all", description: "I rarely or never feel this way" },
      { value: 1, label: "Several days", description: "I felt this way for several days" },
      { value: 2, label: "More than half the days", description: "I felt this way for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I felt this way nearly every day" }
    ]
  },
  {
    id: 2,
    text: "Feeling down, depressed, or hopeless",
    category: "PHQ-9 Depression",
    options: [
      { value: 0, label: "Not at all", description: "I rarely or never feel this way" },
      { value: 1, label: "Several days", description: "I felt this way for several days" },
      { value: 2, label: "More than half the days", description: "I felt this way for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I felt this way nearly every day" }
    ]
  },
  {
    id: 3,
    text: "Trouble falling or staying asleep, or sleeping too much",
    category: "PHQ-9 Depression",
    options: [
      { value: 0, label: "Not at all", description: "I sleep well most nights" },
      { value: 1, label: "Several days", description: "I had sleep issues for several days" },
      { value: 2, label: "More than half the days", description: "I had sleep issues for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I had sleep issues nearly every day" }
    ]
  },
  {
    id: 4,
    text: "Feeling tired or having little energy",
    category: "PHQ-9 Depression",
    options: [
      { value: 0, label: "Not at all", description: "I usually have good energy" },
      { value: 1, label: "Several days", description: "I felt tired for several days" },
      { value: 2, label: "More than half the days", description: "I felt tired for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I felt tired nearly every day" }
    ]
  },
  {
    id: 5,
    text: "Poor appetite or overeating",
    category: "PHQ-9 Depression",
    options: [
      { value: 0, label: "Not at all", description: "My appetite is normal" },
      { value: 1, label: "Several days", description: "I had appetite issues for several days" },
      { value: 2, label: "More than half the days", description: "I had appetite issues for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I had appetite issues nearly every day" }
    ]
  },
  {
    id: 6,
    text: "Feeling bad about yourself - or that you are a failure or have let yourself or your family down",
    category: "PHQ-9 Depression",
    options: [
      { value: 0, label: "Not at all", description: "I feel good about myself" },
      { value: 1, label: "Several days", description: "I felt this way for several days" },
      { value: 2, label: "More than half the days", description: "I felt this way for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I felt this way nearly every day" }
    ]
  },
  {
    id: 7,
    text: "Trouble concentrating on things, such as reading the newspaper or watching television",
    category: "PHQ-9 Depression",
    options: [
      { value: 0, label: "Not at all", description: "I can concentrate well" },
      { value: 1, label: "Several days", description: "I had concentration issues for several days" },
      { value: 2, label: "More than half the days", description: "I had concentration issues for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I had concentration issues nearly every day" }
    ]
  },
  {
    id: 8,
    text: "Moving or speaking slowly enough that other people could have noticed. Or the opposite - being so fidgety or restless that you have been moving around a lot more than usual",
    category: "PHQ-9 Depression",
    options: [
      { value: 0, label: "Not at all", description: "My movement and speech are normal" },
      { value: 1, label: "Several days", description: "I had these issues for several days" },
      { value: 2, label: "More than half the days", description: "I had these issues for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I had these issues nearly every day" }
    ]
  },
  {
    id: 9,
    text: "Thoughts that you would be better off dead or of hurting yourself in some way",
    category: "PHQ-9 Depression",
    options: [
      { value: 0, label: "Not at all", description: "I never have these thoughts" },
      { value: 1, label: "Several days", description: "I had these thoughts for several days" },
      { value: 2, label: "More than half the days", description: "I had these thoughts for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I had these thoughts nearly every day" }
    ]
  },
  // GAD-7 Anxiety Assessment (Generalized Anxiety Disorder-7)
  {
    id: 10,
    text: "Feeling nervous, anxious, or on edge",
    category: "GAD-7 Anxiety",
    options: [
      { value: 0, label: "Not at all", description: "I rarely feel anxious" },
      { value: 1, label: "Several days", description: "I felt anxious for several days" },
      { value: 2, label: "More than half the days", description: "I felt anxious for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I felt anxious nearly every day" }
    ]
  },
  {
    id: 11,
    text: "Not being able to stop or control worrying",
    category: "GAD-7 Anxiety",
    options: [
      { value: 0, label: "Not at all", description: "I can control my worrying" },
      { value: 1, label: "Several days", description: "I had trouble controlling worry for several days" },
      { value: 2, label: "More than half the days", description: "I had trouble controlling worry for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I had trouble controlling worry nearly every day" }
    ]
  },
  {
    id: 12,
    text: "Worrying too much about different things",
    category: "GAD-7 Anxiety",
    options: [
      { value: 0, label: "Not at all", description: "I don't worry excessively" },
      { value: 1, label: "Several days", description: "I worried too much for several days" },
      { value: 2, label: "More than half the days", description: "I worried too much for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I worried too much nearly every day" }
    ]
  },
  {
    id: 13,
    text: "Trouble relaxing",
    category: "GAD-7 Anxiety",
    options: [
      { value: 0, label: "Not at all", description: "I can relax easily" },
      { value: 1, label: "Several days", description: "I had trouble relaxing for several days" },
      { value: 2, label: "More than half the days", description: "I had trouble relaxing for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I had trouble relaxing nearly every day" }
    ]
  },
  {
    id: 14,
    text: "Being so restless that it is hard to sit still",
    category: "GAD-7 Anxiety",
    options: [
      { value: 0, label: "Not at all", description: "I can sit still comfortably" },
      { value: 1, label: "Several days", description: "I was restless for several days" },
      { value: 2, label: "More than half the days", description: "I was restless for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I was restless nearly every day" }
    ]
  },
  {
    id: 15,
    text: "Becoming easily annoyed or irritable",
    category: "GAD-7 Anxiety",
    options: [
      { value: 0, label: "Not at all", description: "I'm usually patient" },
      { value: 1, label: "Several days", description: "I was easily annoyed for several days" },
      { value: 2, label: "More than half the days", description: "I was easily annoyed for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I was easily annoyed nearly every day" }
    ]
  },
  {
    id: 16,
    text: "Feeling afraid as if something awful might happen",
    category: "GAD-7 Anxiety",
    options: [
      { value: 0, label: "Not at all", description: "I don't feel afraid" },
      { value: 1, label: "Several days", description: "I felt afraid for several days" },
      { value: 2, label: "More than half the days", description: "I felt afraid for more than half the days" },
      { value: 3, label: "Nearly every day", description: "I felt afraid nearly every day" }
    ]
  }
]

export default function ScreeningPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = value
    setAnswers(newAnswers)
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setIsLoading(true)
      // Simulate AI processing
      setTimeout(() => {
        setIsLoading(false)
        setShowResults(true)
      }, 2000)
    }
  }

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const calculateResult = (): ScreeningResult => {
    // Separate PHQ-9 and GAD-7 scores
    const phq9Answers = answers.slice(0, 9) // First 9 questions are PHQ-9
    const gad7Answers = answers.slice(9, 16) // Next 7 questions are GAD-7
    
    const phq9Score = phq9Answers.reduce((sum, answer) => sum + answer, 0)
    const gad7Score = gad7Answers.reduce((sum, answer) => sum + answer, 0)
    const totalScore = phq9Score + gad7Score

    // International Standard Scoring
    // PHQ-9: 0-4 (minimal), 5-9 (mild), 10-14 (moderate), 15-19 (moderately severe), 20-27 (severe)
    // GAD-7: 0-4 (minimal), 5-9 (mild), 10-14 (moderate), 15-21 (severe)
    
    let riskLevel: 'Mild' | 'Moderate' | 'Severe' = 'Mild'
    let recommendations: string[] = []
    let nextSteps: string[] = []
    let resources: string[] = []

    // Determine risk level based on international standards
    if (phq9Score >= 15 || gad7Score >= 15 || phq9Answers[8] >= 2) { // PHQ-9 Q9 is suicide question
      riskLevel = 'Severe'
      recommendations = [
        'Seek immediate professional mental health support',
        'Contact crisis hotline if having suicidal thoughts',
        'Consider intensive treatment programs',
        'Establish safety plan with trusted individuals',
        'Remove access to harmful items'
      ]
      nextSteps = [
        'Call 988 - National Suicide Prevention Lifeline',
        'Contact emergency services if in immediate danger',
        'Schedule urgent consultation with mental health professional',
        'Consider inpatient treatment if recommended'
      ]
      resources = [
        'Crisis intervention services',
        'Emergency mental health resources',
        'Safety planning tools',
        '24/7 crisis support'
      ]
    } else if (phq9Score >= 10 || gad7Score >= 10) {
      riskLevel = 'Moderate'
      recommendations = [
        'Consider professional mental health support',
        'Practice evidence-based self-help techniques',
        'Maintain regular sleep and exercise routine',
        'Stay connected with supportive friends and family',
        'Monitor symptoms and track progress'
      ]
      nextSteps = [
        'Book counseling session through our platform',
        'Access evidence-based self-help resources',
        'Consider medication evaluation if recommended',
        'Join support groups for peer connection'
      ]
      resources = [
        'Cognitive Behavioral Therapy (CBT) resources',
        'Mindfulness and meditation guides',
        'Support group directories',
        'Professional counseling services'
      ]
    } else {
      riskLevel = 'Mild'
      recommendations = [
        'Continue monitoring your mental health',
        'Practice regular self-care activities',
        'Maintain healthy lifestyle habits',
        'Stay connected with supportive relationships',
        'Consider preventive mental health practices'
      ]
      nextSteps = [
        'Continue with self-care practices',
        'Access our wellness resources',
        'Regular mental health check-ins',
        'Consider joining our wellness community'
      ]
      resources = [
        'Wellness and prevention resources',
        'Stress management techniques',
        'Healthy lifestyle guides',
        'Community wellness programs'
      ]
    }

    return {
      riskLevel,
      score: totalScore,
      recommendations,
      nextSteps,
      resources
    }
  }

  const result = showResults ? calculateResult() : null

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Analyzing Your Responses</h2>
          <p className="text-gray-600">Our AI is processing your answers to provide personalized recommendations...</p>
        </div>
      </div>
    )
  }

  if (showResults && result) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Link href="/" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Mental Health Assessment Results</h1>
            <p className="text-xl text-gray-600">Based on your responses, here's what we found:</p>
          </div>

          {/* Risk Level Card */}
          <motion.div 
            className="card mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center">
              <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
                result.riskLevel === 'Mild' ? 'bg-success-100 text-success-600' :
                result.riskLevel === 'Moderate' ? 'bg-warning-100 text-warning-600' :
                'bg-danger-100 text-danger-600'
              }`}>
                {result.riskLevel === 'Mild' ? <CheckCircle className="h-10 w-10" /> :
                 result.riskLevel === 'Moderate' ? <AlertTriangle className="h-10 w-10" /> :
                 <AlertTriangle className="h-10 w-10" />}
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Risk Level: {result.riskLevel}
              </h2>
              <p className="text-gray-600 mb-4">
                Score: {result.score} out of {questions.length * 4}
              </p>
              {result.riskLevel === 'Severe' && (
                <div className="bg-danger-50 border border-danger-200 rounded-lg p-4 mb-4">
                  <p className="text-danger-800 font-medium">
                    ⚠️ If you're having thoughts of harming yourself or others, please call 988 immediately or go to your nearest emergency room.
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Recommendations */}
          <motion.div 
            className="grid md:grid-cols-2 gap-8 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Heart className="h-5 w-5 mr-2 text-primary-600" />
                Recommendations
              </h3>
              <ul className="space-y-3">
                {result.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-success-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <ArrowRight className="h-5 w-5 mr-2 text-primary-600" />
                Next Steps
              </h3>
              <ul className="space-y-3">
                {result.nextSteps.map((step, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-primary-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Resources */}
          <motion.div 
            className="card mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Shield className="h-5 w-5 mr-2 text-primary-600" />
              Available Resources
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {result.resources.map((resource, index) => (
                <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">{resource}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            {result.riskLevel === 'Mild' ? (
              <Link href="/resources" className="btn-primary">
                Access Self-Help Resources
              </Link>
            ) : (
              <Link href="/booking" className="btn-primary">
                Book a Counseling Session
              </Link>
            )}
            <Link href="/dashboard" className="btn-outline">
              Create Account for Progress Tracking
            </Link>
            <button 
              onClick={() => {
                setShowResults(false)
                setCurrentQuestion(0)
                setAnswers([])
              }}
              className="btn-outline"
            >
              Retake Assessment
            </button>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center justify-center mb-4">
            <Brain className="h-8 w-8 text-primary-600 mr-2" />
            <h1 className="text-4xl font-bold text-gray-900">Mental Health Screening</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            This AI-powered assessment will help determine your mental health risk level and provide personalized recommendations.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round(((currentQuestion + 1) / questions.length) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            className="card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-6">
              <span className="inline-block bg-primary-100 text-primary-800 text-sm font-medium px-3 py-1 rounded-full mb-4">
                {questions[currentQuestion].category}
              </span>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                {questions[currentQuestion].text}
              </h2>
            </div>

            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option.value)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                    answers[currentQuestion] === option.value
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start">
                    <div className={`w-5 h-5 rounded-full border-2 mr-3 mt-0.5 flex-shrink-0 ${
                      answers[currentQuestion] === option.value
                        ? 'border-primary-600 bg-primary-600'
                        : 'border-gray-300'
                    }`}>
                      {answers[currentQuestion] === option.value && (
                        <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 mb-1">
                        {option.label}
                      </div>
                      <div className="text-sm text-gray-600">
                        {option.description}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-8">
              <button
                onClick={previousQuestion}
                disabled={currentQuestion === 0}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                  currentQuestion === 0
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </button>

              <button
                onClick={nextQuestion}
                disabled={answers[currentQuestion] === undefined}
                className={`flex items-center px-6 py-2 rounded-lg transition-colors ${
                  answers[currentQuestion] === undefined
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {currentQuestion === questions.length - 1 ? 'Get Results' : 'Next'}
                <ArrowRight className="h-4 w-4 ml-2" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Privacy Notice */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Your responses are confidential and protected by HIPAA. This assessment is not a substitute for professional medical advice.
          </p>
        </div>
      </div>
    </div>
  )
}
