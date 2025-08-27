import React from 'react';
import { Shield, MapPin, Users, Clock, Activity, Mic, AlertTriangle, CheckCircle } from 'lucide-react';
import { SafetyAlert } from '../App';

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

interface DashboardProps {
  userLocation: UserLocation | null;
  recentAlerts: SafetyAlert[];
  emergencyContacts: EmergencyContact[];
  isListening: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  userLocation, 
  recentAlerts, 
  emergencyContacts,
  isListening 
}) => {
  const safetyScore = userLocation ? 
    Math.floor(85 + Math.random() * 10) : 50;

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'emergency': return AlertTriangle;
      case 'warning': return AlertTriangle;
      default: return CheckCircle;
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'emergency': return 'text-red-500';
      case 'warning': return 'text-yellow-500';
      default: return 'text-green-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Safety Dashboard</h1>
        <div className="flex items-center space-x-2">
          <div className={`flex items-center px-3 py-1 rounded-full text-sm ${
            isListening ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
          }`}>
            <Mic className="h-4 w-4 mr-1" />
            {isListening ? 'Voice Active' : 'Voice Ready'}
          </div>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
          <div className="flex items-center">
            <div className="bg-green-100 rounded-xl p-3">
              <Shield className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Safety Score</p>
              <p className="text-2xl font-bold text-gray-900">{safetyScore}%</p>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
          <div className="flex items-center">
            <div className="bg-blue-100 rounded-xl p-3">
              <MapPin className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Location Status</p>
              <p className="text-lg font-semibold text-gray-900">
                {userLocation ? 'Active' : 'Disabled'}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
          <div className="flex items-center">
            <div className="bg-purple-100 rounded-xl p-3">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Emergency Contacts</p>
              <p className="text-2xl font-bold text-gray-900">{emergencyContacts.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
          <div className="flex items-center">
            <div className="bg-orange-100 rounded-xl p-3">
              <Activity className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Recent Alerts</p>
              <p className="text-2xl font-bold text-gray-900">{recentAlerts.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Current Location */}
      {userLocation && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <MapPin className="h-5 w-5 mr-2 text-blue-600" />
            Current Location
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-600">Latitude</p>
              <p className="font-mono text-gray-900">{userLocation.lat.toFixed(6)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Longitude</p>
              <p className="font-mono text-gray-900">{userLocation.lng.toFixed(6)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Accuracy</p>
              <p className="font-mono text-gray-900">{Math.round(userLocation.accuracy)}m</p>
            </div>
          </div>
        </div>
      )}

      {/* Recent Alerts */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Clock className="h-5 w-5 mr-2 text-gray-600" />
          Recent Activity
        </h3>
        
        {recentAlerts.length > 0 ? (
          <div className="space-y-3">
            {recentAlerts.slice(0, 5).map((alert) => {
              const Icon = getAlertIcon(alert.type);
              const colorClass = getAlertColor(alert.type);
              
              return (
                <div key={alert.id} className="flex items-start space-x-3 p-3 rounded-xl bg-gray-50/50">
                  <Icon className={`h-5 w-5 mt-0.5 ${colorClass}`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                    <p className="text-xs text-gray-500">
                      {alert.timestamp.toLocaleString()} • 
                      Sent to {alert.contacts.length} contact{alert.contacts.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Activity className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No recent activity</p>
            <p className="text-sm">Your safety alerts will appear here</p>
          </div>
        )}
      </div>

      {/* Voice Commands Help */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200/50">
        <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
          <Mic className="h-5 w-5 mr-2" />
          Voice Commands
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium text-blue-800">Emergency</p>
            <p className="text-blue-600">"Help", "Emergency", "SOS"</p>
          </div>
          <div>
            <p className="font-medium text-blue-800">Navigation</p>
            <p className="text-blue-600">"Dashboard", "Map", "Contacts"</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;