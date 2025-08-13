import React from 'react';
import { FaArrowLeft, FaArrowRight, FaSave, FaCheck, FaTimes } from 'react-icons/fa';

const FormFooterActions = ({
  currentStep,
  totalSteps,
  onCancel,
  onSave,
  onNext,
  onPrevious,
  saveStatus
}) => (
  <div className="border-t border-gray-800 p-5 flex justify-between items-center bg-black shadow-md">
    <button
      className="flex items-center gap-2 py-2 px-4 rounded-lg text-base font-medium cursor-pointer transition-colors bg-black text-white border border-gray-700 hover:border-red-500"
      onClick={onCancel}
    >
      <FaTimes />
      <span>İptal</span>
    </button>

    {currentStep === totalSteps ? (
      <button
        className={`flex items-center gap-2 py-2 px-5 rounded-lg text-base font-medium transition-colors min-w-[180px] justify-center ${
          saveStatus === 'saving'
            ? 'bg-gray-900 border border-gray-700 cursor-not-allowed'
            : saveStatus === 'success'
            ? 'bg-green-600 hover:bg-green-700'
            : 'bg-red-600 hover:bg-red-700'
        }`}
        onClick={onSave}
        disabled={saveStatus === 'saving'}
      >
        {saveStatus === 'saving' ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 rounded-full border-t-white animate-spin"></div>
            <span>Kaydediliyor...</span>
          </>
        ) : saveStatus === 'success' ? (
          <>
            <FaCheck />
            <span>Kaydedildi</span>
          </>
        ) : (
          <>
            <FaSave />
            <span>Kaydet ve Yayınla</span>
          </>
        )}
      </button>
    ) : (
      <div className="flex gap-2">
        <button
          className={`flex items-center gap-1.5 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
            currentStep > 1
              ? 'bg-black border border-gray-700 text-white hover:border-red-500'
              : 'bg-black border border-gray-800 text-gray-600 cursor-not-allowed'
          }`}
          onClick={onPrevious}
          disabled={currentStep <= 1}
        >
          <FaArrowLeft className="text-xs" />
          <span>Önceki</span>
        </button>

        <button
          className={`flex items-center gap-1.5 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
            currentStep < totalSteps
              ? 'bg-red-600 text-white hover:bg-red-700'
              : 'bg-gray-900 text-gray-600 cursor-not-allowed'
          }`}
          onClick={onNext}
          disabled={currentStep >= totalSteps}
        >
          <span>Sonraki</span>
          <FaArrowRight className="text-xs" />
        </button>
      </div>
    )}
  </div>
);

export default FormFooterActions;