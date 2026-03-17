'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Calendar, 
  Clock, 
  User, 
  Star, 
  MapPin, 
  Video, 
  Phone, 
  CreditCard,
  ArrowLeft,
  CheckCircle,
  Shield,
  Heart
} from 'lucide-react'
import Link from 'next/link'

interface Counselor {
  id: string
  name: string
  specialization: string[]
  rating: number
  experience: string
  price: number
  availability: string[]
  image: string
  bio: string
  languages: string[]
  sessionTypes: ('virtual' | 'in-person')[]
}

const counselors: Counselor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: ['Depression', 'Anxiety', 'Trauma'],
    rating: 4.9,
    experience: '8 years',
    price: 120,
    availability: ['Mon', 'Wed', 'Fri'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
    bio: 'Licensed clinical psychologist specializing in cognitive behavioral therapy and trauma-informed care.',
    languages: ['English', 'Spanish'],
    sessionTypes: ['virtual', 'in-person']
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: ['Stress Management', 'Work-Life Balance', 'Mindfulness'],
    rating: 4.8,
    experience: '12 years',
    price: 140,
    availability: ['Tue', 'Thu', 'Sat'],
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face',
    bio: 'Experienced therapist focusing on stress management and helping clients achieve work-life balance.',
    languages: ['English', 'Mandarin'],
    sessionTypes: ['virtual']
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialization: ['Family Therapy', 'Relationship Issues', 'Grief'],
    rating: 4.7,
    experience: '6 years',
    price: 110,
    availability: ['Mon', 'Tue', 'Wed', 'Thu'],
    image: 'https://images.unsplash.com/photo-1594824475545-9d0c7c4951c5?w=150&h=150&fit=crop&crop=face',
    bio: 'Family therapist with expertise in relationship counseling and grief support.',
    languages: ['English', 'Spanish'],
    sessionTypes: ['virtual', 'in-person']
  },
  {
    id: '4',
    name: 'Dr. James Wilson',
    specialization: ['Addiction Recovery', 'PTSD', 'Men\'s Mental Health'],
    rating: 4.9,
    experience: '15 years',
    price: 150,
    availability: ['Wed', 'Thu', 'Fri', 'Sat'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: 'Specialist in addiction recovery and trauma therapy with extensive experience in men\'s mental health.',
    languages: ['English'],
    sessionTypes: ['virtual', 'in-person']
  }
]

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
]

export default function BookingPage() {
  const [selectedCounselor, setSelectedCounselor] = useState<Counselor | null>(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [sessionType, setSessionType] = useState<'virtual' | 'in-person'>('virtual')
  const [currentStep, setCurrentStep] = useState(1)
  const [isBooking, setIsBooking] = useState(false)

  const handleCounselorSelect = (counselor: Counselor) => {
    setSelectedCounselor(counselor)
    setCurrentStep(2)
  }

  const handleDateSelect = (date: string) => {
    setSelectedDate(date)
    setCurrentStep(3)
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time)
    setCurrentStep(4)
  }

  const handleBooking = () => {
    setIsBooking(true)
    // Simulate booking process
    setTimeout(() => {
      setIsBooking(false)
      setCurrentStep(5)
    }, 2000)
  }

  const getAvailableDates = () => {
    const dates = []
    const today = new Date()
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' })
      if (selectedCounselor?.availability.includes(dayName)) {
        dates.push(date.toISOString().split('T')[0])
      }
    }
    return dates
  }

  if (currentStep === 5) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="card text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-20 h-20 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-success-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h1>
            <p className="text-gray-600 mb-6">
              Your session has been successfully scheduled. You'll receive a confirmation email with all the details.
            </p>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Session Details</h3>
              <div className="space-y-2 text-left">
                <div className="flex items-center">
                  <User className="h-4 w-4 text-gray-500 mr-3" />
                  <span className="text-gray-700">{selectedCounselor?.name}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 text-gray-500 mr-3" />
                  <span className="text-gray-700">{selectedDate}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-gray-500 mr-3" />
                  <span className="text-gray-700">{selectedTime}</span>
                </div>
                <div className="flex items-center">
                  {sessionType === 'virtual' ? <Video className="h-4 w-4 text-gray-500 mr-3" /> : <MapPin className="h-4 w-4 text-gray-500 mr-3" />}
                  <span className="text-gray-700">{sessionType === 'virtual' ? 'Virtual Session' : 'In-Person Session'}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/dashboard" className="btn-primary">
                Go to Dashboard
              </Link>
              <Link href="/" className="btn-outline">
                Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Book a Counseling Session</h1>
          <p className="text-xl text-gray-600">Choose your counselor and schedule your appointment</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= step ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 4 && (
                  <div className={`w-16 h-1 mx-2 ${
                    currentStep > step ? 'bg-primary-600' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-4 text-sm text-gray-600">
            <span className={currentStep >= 1 ? 'text-primary-600' : ''}>Choose Counselor</span>
            <span className={`mx-4 ${currentStep >= 2 ? 'text-primary-600' : ''}`}>Select Date</span>
            <span className={`mx-4 ${currentStep >= 3 ? 'text-primary-600' : ''}`}>Choose Time</span>
            <span className={`mx-4 ${currentStep >= 4 ? 'text-primary-600' : ''}`}>Confirm</span>
          </div>
        </div>

        {/* Step 1: Counselor Selection */}
        {currentStep === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Select Your Counselor</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {counselors.map((counselor) => (
                <div
                  key={counselor.id}
                  className="card hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => handleCounselorSelect(counselor)}
                >
                  <div className="flex items-start space-x-4">
                    <img
                      src={counselor.image}
                      alt={counselor.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{counselor.name}</h3>
                      <div className="flex items-center mb-2">
                        <Star className="h-4 w-4 text-yellow-400 mr-1" />
                        <span className="text-sm text-gray-600">{counselor.rating} ({counselor.experience})</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {counselor.specialization.map((spec) => (
                          <span key={spec} className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded">
                            {spec}
                          </span>
                        ))}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{counselor.bio}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-primary-600">${counselor.price}/session</span>
                        <div className="flex items-center space-x-2">
                          {counselor.sessionTypes.includes('virtual') && <Video className="h-4 w-4 text-gray-500" />}
                          {counselor.sessionTypes.includes('in-person') && <MapPin className="h-4 w-4 text-gray-500" />}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2: Date Selection */}
        {currentStep === 2 && selectedCounselor && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center mb-6">
              <img
                src={selectedCounselor.image}
                alt={selectedCounselor.name}
                className="w-12 h-12 rounded-full object-cover mr-4"
              />
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">Select Date</h2>
                <p className="text-gray-600">Choose a date for your session with {selectedCounselor.name}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-7 gap-2">
              {getAvailableDates().map((date) => {
                const dateObj = new Date(date)
                const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' })
                const dayNumber = dateObj.getDate()
                const monthName = dateObj.toLocaleDateString('en-US', { month: 'short' })
                
                return (
                  <button
                    key={date}
                    onClick={() => handleDateSelect(date)}
                    className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
                  >
                    <div className="text-sm text-gray-500">{dayName}</div>
                    <div className="text-lg font-semibold text-gray-900">{dayNumber}</div>
                    <div className="text-xs text-gray-500">{monthName}</div>
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}

        {/* Step 3: Time Selection */}
        {currentStep === 3 && selectedCounselor && selectedDate && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Select Time</h2>
              <p className="text-gray-600">
                Choose a time for your session on {new Date(selectedDate).toLocaleDateString()}
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => handleTimeSelect(time)}
                  className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors text-center"
                >
                  <Clock className="h-5 w-5 text-gray-500 mx-auto mb-2" />
                  <span className="font-medium text-gray-900">{time}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 4: Confirmation */}
        {currentStep === 4 && selectedCounselor && selectedDate && selectedTime && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Confirm Your Booking</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Session Details */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Session Details</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <User className="h-5 w-5 text-gray-500 mr-3" />
                    <div>
                      <div className="font-medium text-gray-900">{selectedCounselor.name}</div>
                      <div className="text-sm text-gray-600">{selectedCounselor.specialization.join(', ')}</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 text-gray-500 mr-3" />
                    <span className="text-gray-900">{new Date(selectedDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-gray-500 mr-3" />
                    <span className="text-gray-900">{selectedTime}</span>
                  </div>
                  <div className="flex items-center">
                    {sessionType === 'virtual' ? <Video className="h-5 w-5 text-gray-500 mr-3" /> : <MapPin className="h-5 w-5 text-gray-500 mr-3" />}
                    <span className="text-gray-900">{sessionType === 'virtual' ? 'Virtual Session' : 'In-Person Session'}</span>
                  </div>
                </div>
              </div>

              {/* Session Type & Payment */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Session Type & Payment</h3>
                
                {/* Session Type Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">Session Type</label>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="sessionType"
                        value="virtual"
                        checked={sessionType === 'virtual'}
                        onChange={(e) => setSessionType(e.target.value as 'virtual' | 'in-person')}
                        className="mr-3"
                      />
                      <div className="flex items-center">
                        <Video className="h-5 w-5 text-gray-500 mr-2" />
                        <span>Virtual Session</span>
                      </div>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="sessionType"
                        value="in-person"
                        checked={sessionType === 'in-person'}
                        onChange={(e) => setSessionType(e.target.value as 'virtual' | 'in-person')}
                        className="mr-3"
                      />
                      <div className="flex items-center">
                        <MapPin className="h-5 w-5 text-gray-500 mr-2" />
                        <span>In-Person Session</span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Payment Summary */}
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Session Fee</span>
                    <span className="font-medium">${selectedCounselor.price}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Platform Fee</span>
                    <span className="font-medium">$5</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-900">Total</span>
                      <span className="font-semibold text-lg text-primary-600">${selectedCounselor.price + 5}</span>
                    </div>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">Payment Method</label>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input type="radio" name="payment" value="card" defaultChecked className="mr-3" />
                      <CreditCard className="h-5 w-5 text-gray-500 mr-2" />
                      <span>Credit/Debit Card</span>
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="payment" value="insurance" className="mr-3" />
                      <Shield className="h-5 w-5 text-gray-500 mr-2" />
                      <span>Insurance</span>
                    </label>
                  </div>
                </div>

                {/* Book Button */}
                <button
                  onClick={handleBooking}
                  disabled={isBooking}
                  className="w-full btn-primary mt-6 flex items-center justify-center"
                >
                  {isBooking ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Heart className="h-4 w-4 mr-2" />
                      Book Session
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
