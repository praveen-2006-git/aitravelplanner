import React from 'react';
import { Lightbulb, TrendingUp, CheckCircle } from 'lucide-react';

interface RecommendationsCardProps {
  recommendations: {
    score: number;
    reasons: string[];
    tips: string[];
  };
}

export const RecommendationsCard: React.FC<RecommendationsCardProps> = ({ recommendations }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
        <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
        Smart Recommendations
      </h3>

      {/* Travel Score */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-lg font-semibold text-gray-900">Travel Score</h4>
            <p className="text-sm text-gray-600">Based on your preferences and current conditions</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-green-600">
              {recommendations.score}%
            </div>
            <div className="flex items-center text-green-600">
              <TrendingUp className="w-4 h-4 mr-1" />
              Excellent
            </div>
          </div>
        </div>
      </div>

      {/* Why This Score */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Why this score?</h4>
        <div className="space-y-2">
          {recommendations.reasons.map((reason, index) => (
            <div key={index} className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">{reason}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Travel Tips */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Travel Tips for You</h4>
        <div className="space-y-3">
          {recommendations.tips.map((tip, index) => (
            <div key={index} className="bg-yellow-50 border-l-4 border-yellow-400 p-3">
              <p className="text-sm text-yellow-800">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-6 text-center">
        <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-lg hover:from-yellow-600 hover:to-orange-600 transition-all">
          Export Itinerary
        </button>
      </div>
    </div>
  );
};