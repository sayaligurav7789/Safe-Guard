import React, { useState } from 'react';
import { AlertTriangle, Phone, MessageSquare, MapPin, Clock, Shield, Volume2, Send } from 'lucide-react';

interface UserLocation {
  lat: number;
  lng: number;
  accuracy: number;
}

interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  email: string;
  relationship: string;
  priority: number;
}

interface EmergencyPanelProps {
  onTriggerEmergency: (message?: string) => void;
  userLocation: UserLocation | null;
  emergencyContacts: EmergencyContact[];
}

const EmergencyPanel: React.FC<EmergencyPanelProps> = ({ 
  onTriggerEmergency, 
  userLocation, 
  emergencyContacts 
}) => {
  const [customMessage, setCustomMessage] = useState<string>('');
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [emergencyType, setEmergencyType] = useState<string>('general');

  const emergencyTypes = [
    { id: 'general', label: 'General Emergency', color: 'bg-red-500', description: 'General help needed' },
    { id: 'medical', label: 'Medical Emergency', color: 'bg-red-600', description: 'Medical assistance required' },
    { id: 'safety', label: 'Safety Threat', color: 'bg-orange-500', description: 'Personal safety at risk' },
    { id: 'lost', label: 'Lost/Stranded', color: 'bg-yellow-500', description: 'Unable to reach destination' }
  ];

  const handleEmergencyTrigger = (type?: string, message?: string) => {
    const emergencyTypeData = emergencyTypes.find(t => t.id === (type || emergencyType));
    const finalMessage = message || customMessage || `${emergencyTypeData?.description || 'Emergency alert'} triggered`;
    onTriggerEmergency(finalMessage);
    setCustomMessage('');
  };

  const startVoiceRecording = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      
      recognition.onstart = () => {
        setIsRecording(true);
      };
      
      recognition.onend = () => {
        setIsRecording(false);
      };
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setCustomMessage(transcript);
      };
      
      recognition.start();
    } else {
      alert('Voice recording not supported in this browser');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <AlertTriangle className="h-8 w-8 mr-3 text-red-600" />
          Emergency Panel
        </h1>
        
        <div className="flex items-center space-x-2 bg-red-50 border border-red-200 rounded-full px-4 py-2">
          <Shield className="h-4 w-4 text-red-600" />
          <span className="text-sm font-medium text-red-800">Emergency Mode Ready</span>
        </div>
      </div>

      {/* Quick Emergency Button */}
      <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-8 text-white shadow-2xl">
        <div className="text-center">
          <AlertTriangle className="h-16 w-16 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Emergency SOS</h2>
          <p className="text-red-100 mb-6">
            Instantly alert all emergency contacts with your location
          </p>
          
          <button
            onClick={() => handleEmergencyTrigger()}
            className="bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            SEND EMERGENCY ALERT
          </button>
        </div>
      </div>

      {/* Emergency Type Selection */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Emergency Type</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {emergencyTypes.map((type) => (
            <div
              key={type.id}
              onClick={() => setEmergencyType(type.id)}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                emergencyType === type.id
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-200 hover:border-red-300 hover:bg-red-50/50'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-4 h-4 rounded-full ${type.color} mt-1`}></div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{type.label}</h4>
                  <p className="text-sm text-gray-600">{type.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Message */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <MessageSquare className="h-5 w-5 mr-2" />
          Custom Message
        </h3>
        
        <div className="space-y-4">
          <div className="flex space-x-3">
            <textarea
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Add additional details about your emergency..."
              className="flex-1 p-3 border border-gray-300 rounded-xl resize-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
              rows={3}
            />
            <button
              onClick={startVoiceRecording}
              className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                isRecording
                  ? 'border-red-500 bg-red-50 text-red-600'
                  : 'border-gray-300 hover:border-red-400 text-gray-600 hover:text-red-600'
              }`}
              disabled={isRecording}
            >
              <Volume2 className="h-5 w-5" />
            </button>
          </div>
          
          {isRecording && (
            <div className="flex items-center justify-center text-red-600">
              <div className="animate-pulse flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-sm">Recording voice message...</span>
              </div>
            </div>
          )}
          
          <button
            onClick={() => handleEmergencyTrigger(emergencyType, customMessage)}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all duration-200"
          >
            <Send className="h-4 w-4" />
            <span>Send Custom Emergency Alert</span>
          </button>
        </div>
      </div>

      {/* Location Status */}
      {userLocation && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <MapPin className="h-5 w-5 mr-2 text-blue-600" />
            Your Location
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-xl">
              <p className="text-sm text-blue-600 font-medium">Latitude</p>
              <p className="font-mono text-blue-900">{userLocation.lat.toFixed(6)}</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl">
              <p className="text-sm text-blue-600 font-medium">Longitude</p>
              <p className="font-mono text-blue-900">{userLocation.lng.toFixed(6)}</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl">
              <p className="text-sm text-blue-600 font-medium">Accuracy</p>
              <p className="font-mono text-blue-900">{Math.round(userLocation.accuracy)}m</p>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-xl">
            <p className="text-sm text-green-800">
              ✓ Location will be automatically included in emergency alerts
            </p>
          </div>
        </div>
      )}

      {/* Emergency Contacts Preview */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Phone className="h-5 w-5 mr-2 text-green-600" />
          Alert Recipients ({emergencyContacts.length})
        </h3>
        
        <div className="space-y-3">
          {emergencyContacts.slice(0, 3).map((contact) => (
            <div key={contact.id} className="flex items-center space-x-3 p-3 bg-gray-50/50 rounded-xl">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <span className="font-semibold text-green-700 text-sm">
                  {contact.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{contact.name}</p>
                <p className="text-sm text-gray-600">{contact.relationship}</p>
              </div>
              <div className="text-xs text-gray-400">
                Priority {contact.priority}
              </div>
            </div>
          ))}
          
          {emergencyContacts.length > 3 && (
            <div className="text-center text-sm text-gray-500 pt-2">
              +{emergencyContacts.length - 3} more contacts
            </div>
          )}
        </div>
      </div>

      {/* Emergency Tips */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200/50">
        <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
          <Clock className="h-5 w-5 mr-2" />
          Emergency Tips
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <p className="font-medium text-blue-800">Before Emergency:</p>
            <ul className="text-blue-600 space-y-1">
              <li>• Keep your phone charged</li>
              <li>• Share location with trusted contacts</li>
            </ul>
          </div>
          <div className="space-y-2">
            <p className="font-medium text-blue-800">During Emergency:</p>
            <ul className="text-blue-600 space-y-1">
              <li>• Stay calm and find safety first</li>
              <li>• Use voice commands if unable to type</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyPanel;