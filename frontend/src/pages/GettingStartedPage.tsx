import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const GettingStartedPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const features = [
    {
      title: "Activity Tracking",
      description: "Monitor your daily activities and productivity patterns with intelligent tracking that learns from your behavior.",
      details: [
        "Automatic detection of active applications and websites",
        "Time tracking for different projects and tasks",
        "Productivity scoring based on your activity patterns",
        "Daily, weekly, and monthly reports"
      ],
      icon: (
        <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      title: "Focus Sessions",
      description: "Structured work sessions with the Pomodoro technique, breaks, and wellness reminders to maximize your productivity.",
      details: [
        "Customizable focus session durations (25, 45, or 90 minutes)",
        "Automatic break reminders with suggested activities",
        "Ambient soundscapes to enhance concentration",
        "Session analytics and productivity insights"
      ],
      icon: (
        <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "Wellness Care",
      description: "Comprehensive health reminders and mindfulness features to maintain perfect work-life balance.",
      details: [
        "Posture and eye strain reminders",
        "Hydration and movement notifications",
        "Guided meditation and breathing exercises",
        "Energy level tracking throughout the day"
      ],
      icon: (
        <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      title: "Soundscape Manager",
      description: "Immersive audio environments to boost focus and create the perfect working atmosphere.",
      details: [
        "8 premium soundscapes: Rain, Ocean, Forest, Coffee Shop, and more",
        "Volume mixing and customization options",
        "Timer-based soundscape sessions",
        "Sync with focus sessions for optimal productivity"
      ],
      icon: (
        <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M9 12a3 3 0 106 0 3 3 0 00-6 0z" />
        </svg>
      )
    },
    {
      title: "Analytics Dashboard",
      description: "Comprehensive insights into your productivity patterns, wellness trends, and work habits.",
      details: [
        "Visual charts and graphs of your activity data",
        "Productivity trends and patterns analysis",
        "Weekly and monthly progress reports",
        "Goal setting and achievement tracking"
      ],
      icon: (
        <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    }
  ];

  const nextStep = () => {
    if (currentStep < features.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (step: number) => {
    setCurrentStep(step);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="text-xl font-bold text-indigo-600">
              WorkBuddy
            </Link>
            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
              >
                Admin Login
              </Link>
              <a
                href="#download"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Download App
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-2">
            {features.map((_, index) => (
              <button
                key={index}
                onClick={() => goToStep(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentStep
                    ? 'bg-indigo-600 scale-125'
                    : index < currentStep
                    ? 'bg-indigo-400'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
          <div className="text-center mt-2">
            <span className="text-sm text-gray-500">
              Step {currentStep + 1} of {features.length}
            </span>
          </div>
        </div>

        {/* Feature Showcase */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 sm:p-12">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto bg-indigo-100 rounded-2xl flex items-center justify-center mb-4">
                {features[currentStep].icon}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                {features[currentStep].title}
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {features[currentStep].description}
              </p>
            </div>

            {/* Feature Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Feature List */}
              <div className="space-y-4">
                {features[currentStep].details.map((detail, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-gray-700 text-lg">{detail}</p>
                  </div>
                ))}
              </div>

              {/* Mockup/Screenshot Area */}
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl p-8 min-h-80 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto bg-indigo-200 rounded-2xl flex items-center justify-center mb-4">
                    {features[currentStep].icon}
                  </div>
                  <p className="text-gray-600 text-lg">
                    {features[currentStep].title} Interface
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Interactive demo coming soon
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <button
            onClick={prevStep}
            disabled={currentStep === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              currentStep === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-indigo-600 hover:bg-indigo-50'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Previous</span>
          </button>

          <div className="flex space-x-2">
            <Link
              to="/"
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
            >
              Back to Home
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-200"
            >
              Try Demo
            </Link>
          </div>

          <button
            onClick={nextStep}
            disabled={currentStep === features.length - 1}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              currentStep === features.length - 1
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-indigo-600 hover:bg-indigo-50'
            }`}
          >
            <span>Next</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Download Section */}
        <div id="download" className="mt-16 bg-white rounded-2xl shadow-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Download WorkBuddy for your desktop and start optimizing your productivity and wellness today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-200">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
              </svg>
              Download for Windows
            </button>
            <button className="inline-flex items-center justify-center px-6 py-3 border border-indigo-300 text-indigo-700 bg-white rounded-lg font-medium hover:bg-indigo-50 transition-colors duration-200">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
              </svg>
              Download for macOS
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            System requirements: Windows 10+ or macOS 10.15+
          </p>
        </div>
      </div>
    </div>
  );
};

export default GettingStartedPage; 