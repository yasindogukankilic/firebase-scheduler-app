// StepIndicator Component - UI Component
import { Check } from 'lucide-react';
const StepIndicator = ({ steps, currentStep, onStepClick }) => (
  <div className="flex items-center justify-center space-x-4 bg-[#1a1a1a] border border-gray-800 rounded-2xl p-4 mb-6">
    {steps.map((step, index) => {
      const stepNumber = index + 1;
      const isActive = currentStep === stepNumber;
      const isCompleted = currentStep > stepNumber;

      return (
        <div
          key={index}
          onClick={() => onStepClick && onStepClick(stepNumber)}
          className={`flex items-center cursor-pointer transition-all duration-300 ${
            onStepClick ? 'hover:opacity-80' : ''
          }`}
        >
          <div
            className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center mr-3 transition-all duration-300 ${
              isActive
                ? 'bg-red-600 text-white'
                : isCompleted
                ? 'bg-red-600/80 text-white'
                : 'bg-[#111111] border border-gray-700 text-gray-400'
            }`}
          >
            {isCompleted ? (
              <Check className="w-4 h-4" />
            ) : (
              <span className="text-sm font-medium">{stepNumber}</span>
            )}
          </div>
          <span
            className={`font-medium text-sm ${
              isActive ? 'text-white' : isCompleted ? 'text-gray-300' : 'text-gray-400'
            }`}
          >
            {step.name}
          </span>
          {index < steps.length - 1 && (
            <div className="w-8 h-px bg-gray-700 ml-3"></div>
          )}
        </div>
      );
    })}
  </div>
);
export default StepIndicator;