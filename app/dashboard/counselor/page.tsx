'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Brain, 
  Users, 
  Calendar, 
  BarChart3, 
  MessageSquare, 
  FileText,
  Clock,
  User,
  Star,
  AlertTriangle,
  TrendingUp,
  Heart,
  Shield,
  Video,
  Phone
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

interface Patient {
  id: string
  name: string
  age: number
  riskLevel: 'Mild' | 'Moderate' | 'Severe'
  lastSession: string
  nextSession: string
  progress: number
  aiInsights: string[]
  image: string
}

interface Session {
  id: string
  patientName: string
  date: string
  time: string
  type: 'virtual' | 'in-person'
  status: 'upcoming' | 'completed' | 'cancelled'
  duration: number
}

const patients: Patient[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    age: 28,
    riskLevel: 'Moderate',
    lastSession: '2024-01-15',
    nextSession: '2024-01-22',
    progress: 75,
    aiInsights: [
      'Shows improvement in sleep patterns',
      'Reduced anxiety symptoms by 30%',
      'Recommended: Continue CBT exercises'
    ],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: '2',
    name: 'Sarah Chen',
    age: 34,
    riskLevel: 'Mild',
    lastSession: '2024-01-18',
    nextSession: '2024-01-25',
    progress: 90,
    aiInsights: [
      'Excellent progress in stress management',
      'Consistent with mindfulness practice',
      'Recommended: Gradual reduction in session frequency'
    ],
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: '3',
    name: 'Michael Rodriguez',
    age: 42,
    riskLevel: 'Severe',
    lastSession: '2024-01-20',
    nextSession: '2024-01-23',
    progress: 45,
    aiInsights: [
      'Requires intensive support',
      'Medication compliance improving',
      'Recommended: Increase session frequency'
    ],
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
  }
]

const sessions: Session[] = [
  {
    id: '1',
    patientName: 'Alex Johnson',
    date: '2024-01-22',
    time: '10:00 AM',
    type: 'virtual',
    status: 'upcoming',
    duration: 50
  },
  {
    id: '2',
    patientName: 'Sarah Chen',
    date: '2024-01-23',
    time: '2:00 PM',
    type: 'in-person',
    status: 'upcoming',
    duration: 50
  },
  {
    id: '3',
    patientName: 'Michael Rodriguez',
    date: '2024-01-23',
    time: '4:00 PM',
    type: 'virtual',
    status: 'upcoming',
    duration: 60
  }
]

const progressData = [
  { month: 'Oct', patients: 12, sessions: 45 },
  { month: 'Nov', patients: 15, sessions: 52 },
  { month: 'Dec', patients: 18, sessions: 58 },
  { month: 'Jan', patients: 22, sessions: 65 }
]

const riskLevelData = [
  { name: 'Mild', value: 45, color: '#22c55e' },
  { name: 'Moderate', value: 35, color: '#f59e0b' },
  { name: 'Severe', value: 20, color: '#ef4444' }
]

export default function CounselorDashboard() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [activeTab, setActiveTab] = useState('overview')

  const stats = [
    { label: 'Active Patients', value: '22', icon: Users, color: 'text-blue-600' },
    { label: 'Sessions This Week', value: '8', icon: Calendar, color: 'text-green-600' },
    { label: 'AI Insights Generated', value: '156', icon: Brain, color: 'text-purple-600' },
    { label: 'Patient Satisfaction', value: '4.8/5', icon: Star, color: 'text-yellow-600' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Brain className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">MindLink Counselor</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=40&h=40&fit=crop&crop=face"
                  alt="Dr. Sarah Johnson"
                  className="w-8 h-8 rounded-full mr-2"
                />
                <span className="text-sm font-medium text-gray-700">Dr. Sarah Johnson</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center">
                <div className={`p-2 rounded-lg bg-gray-100 ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'patients', label: 'Patients', icon: Users },
              { id: 'sessions', label: 'Sessions', icon: Calendar },
              { id: 'ai-reports', label: 'AI Reports', icon: Brain }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="h-4 w-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Progress Chart */}
            <motion.div
              className="card"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Patient Growth</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="patients" stroke="#3b82f6" strokeWidth={2} />
                  <Line type="monotone" dataKey="sessions" stroke="#10b981" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Risk Level Distribution */}
            <motion.div
              className="card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Level Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={riskLevelData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {riskLevelData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>
        )}

        {/* Patients Tab */}
        {activeTab === 'patients' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid lg:grid-cols-3 gap-6">
              {patients.map((patient) => (
                <div
                  key={patient.id}
                  className="card cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedPatient(patient)}
                >
                  <div className="flex items-center mb-4">
                    <img
                      src={patient.image}
                      alt={patient.name}
                      className="w-12 h-12 rounded-full object-cover mr-3"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">{patient.name}</h3>
                      <p className="text-sm text-gray-600">{patient.age} years old</p>
                    </div>
                    <div className={`ml-auto px-2 py-1 rounded-full text-xs font-medium ${
                      patient.riskLevel === 'Mild' ? 'bg-success-100 text-success-800' :
                      patient.riskLevel === 'Moderate' ? 'bg-warning-100 text-warning-800' :
                      'bg-danger-100 text-danger-800'
                    }`}>
                      {patient.riskLevel}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium">{patient.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${patient.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="text-sm text-gray-600">
                      <div className="flex items-center mb-1">
                        <Calendar className="h-4 w-4 mr-2" />
                        Next: {new Date(patient.nextSession).toLocaleDateString()}
                      </div>
                    </div>

                    <div className="pt-3 border-t">
                      <h4 className="text-sm font-medium text-gray-900 mb-2">AI Insights</h4>
                      <ul className="space-y-1">
                        {patient.aiInsights.slice(0, 2).map((insight, index) => (
                          <li key={index} className="text-xs text-gray-600 flex items-start">
                            <Brain className="h-3 w-3 text-primary-600 mr-1 mt-0.5 flex-shrink-0" />
                            {insight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Sessions Tab */}
        {activeTab === 'sessions' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Upcoming Sessions</h3>
              <div className="space-y-4">
                {sessions.map((session) => (
                  <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="flex items-center justify-center w-10 h-10 bg-primary-100 rounded-full mr-4">
                        {session.type === 'virtual' ? (
                          <Video className="h-5 w-5 text-primary-600" />
                        ) : (
                          <Phone className="h-5 w-5 text-primary-600" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{session.patientName}</h4>
                        <p className="text-sm text-gray-600">
                          {new Date(session.date).toLocaleDateString()} at {session.time}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-600">{session.duration} min</span>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                        session.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                        session.status === 'completed' ? 'bg-success-100 text-success-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {session.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* AI Reports Tab */}
        {activeTab === 'ai-reports' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">AI-Generated Insights</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-start">
                      <Brain className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-blue-900 mb-1">Treatment Effectiveness</h4>
                        <p className="text-sm text-blue-700">
                          CBT techniques show 78% effectiveness rate across your patient base. 
                          Consider incorporating more mindfulness exercises for anxiety cases.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-start">
                      <TrendingUp className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-green-900 mb-1">Progress Trends</h4>
                        <p className="text-sm text-green-700">
                          Average patient progress improved by 15% this month. 
                          Sleep hygiene interventions showing positive results.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <div className="flex items-start">
                      <AlertTriangle className="h-5 w-5 text-yellow-600 mr-3 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-yellow-900 mb-1">Risk Alerts</h4>
                        <p className="text-sm text-yellow-700">
                          3 patients showing increased risk factors. 
                          Recommend additional monitoring and support.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommendations</h3>
                <div className="space-y-4">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Session Optimization</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Increase session frequency for high-risk patients</li>
                      <li>• Consider group therapy for social anxiety cases</li>
                      <li>• Implement digital mood tracking between sessions</li>
                    </ul>
                  </div>

                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Resource Allocation</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Focus on trauma-informed care training</li>
                      <li>• Develop specialized programs for addiction recovery</li>
                      <li>• Expand virtual therapy capabilities</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Patient Detail Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <img
                    src={selectedPatient.image}
                    alt={selectedPatient.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedPatient.name}</h2>
                    <p className="text-gray-600">{selectedPatient.age} years old</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPatient(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">AI Insights</h3>
                  <ul className="space-y-2">
                    {selectedPatient.aiInsights.map((insight, index) => (
                      <li key={index} className="flex items-start p-3 bg-gray-50 rounded-lg">
                        <Brain className="h-4 w-4 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Progress Overview</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-primary-50 rounded-lg">
                      <div className="text-2xl font-bold text-primary-600">{selectedPatient.progress}%</div>
                      <div className="text-sm text-gray-600">Overall Progress</div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900">
                        {selectedPatient.riskLevel}
                      </div>
                      <div className="text-sm text-gray-600">Risk Level</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
