import React, { useState, useEffect } from 'react';
import { MapPin, AlertTriangle, Shield, Navigation, Eye, Zap } from 'lucide-react';
import { SafetyAlert } from '../App';

interface UserLocation {
  lat: number;
  lng: number;
  accuracy: number;
}

interface SafetyMapProps {
  userLocation: UserLocation | null;
  recentAlerts: SafetyAlert[];
}

interface SafetyZone {
  id: string;
  type: 'safe' | 'caution' | 'danger';
  name: string;
  description: string;
  coordinates: { lat: number; lng: number };
  radius: number;
  lastUpdated: Date;
}

interface PredictiveAlert {
  id: string;
  type: 'warning' | 'caution';
  message: string;
  location: string;
  confidence: number;
  timestamp: Date;
}

const SafetyMap: React.FC<SafetyMapProps> = ({ userLocation, recentAlerts }) => {
  const [mapView, setMapView] = useState<'street' | 'satellite' | 'safety'>('safety');
  const [safetyZones] = useState<SafetyZone[]>([
    {
      id: '1',
      type: 'safe',
      name: 'Downtown Safety Zone',
      description: 'Well-lit area with security patrols',
      coordinates: { lat: 40.7589, lng: -73.9851 },
      radius: 500,
      lastUpdated: new Date()
    },
    {
      id: '2',
      type: 'caution',
      name: 'Construction Area',
      description: 'Active construction - reduced visibility',
      coordinates: { lat: 40.7614, lng: -73.9776 },
      radius: 200,
      lastUpdated: new Date()
    },
    {
      id: '3',
      type: 'danger',
      name: 'High Crime Area',
      description: 'Avoid after dark - reported incidents',
      coordinates: { lat: 40.7505, lng: -73.9934 },
      radius: 300,
      lastUpdated: new Date()
    }
  ]);

  const [predictiveAlerts, setPredictiveAlerts] = useState<PredictiveAlert[]>([]);
  const [aiInsights, setAiInsights] = useState<string[]>([]);

  // Simulate AI predictive alerts
  useEffect(() => {
    const generatePredictiveAlerts = () => {
      if (!userLocation) return;

      const alerts: PredictiveAlert[] = [
        {
          id: '1',
          type: 'warning',
          message: 'Higher than normal activity detected 0.3 miles ahead',
          location: 'Broadway & 42nd Street',
          confidence: 87,
          timestamp: new Date()
        },
        {
          id: '2',
          type: 'caution',
          message: 'Poor lighting conditions reported on planned route',
          location: 'Central Park West',
          confidence: 73,
          timestamp: new Date()
        }
      ];

      setPredictiveAlerts(alerts);
      
      setAiInsights([
        'Optimal route: 15% safer than usual path',
        'Peak safety hours: 9 AM - 6 PM in this area',
        'Emergency services: 2.3 min average response time'
      ]);
    };

    const timer = setTimeout(generatePredictiveAlerts, 2000);
    return () => clearTimeout(timer);
  }, [userLocation]);

  const getZoneColor = (type: string) => {
    switch (type) {
      case 'safe': return 'text-green-600 bg-green-100 border-green-300';
      case 'caution': return 'text-yellow-600 bg-yellow-100 border-yellow-300';
      case 'danger': return 'text-red-600 bg-red-100 border-red-300';
      default: return 'text-gray-600 bg-gray-100 border-gray-300';
    }
  };

  const getZoneIcon = (type: string) => {
    switch (type) {
      case 'safe': return Shield;
      case 'caution': return Eye;
      case 'danger': return AlertTriangle;
      default: return MapPin;
    }
  };

  const mapViews = [
    { id: 'safety', label: 'Safety View', icon: Shield },
    { id: 'street', label: 'Street Map', icon: MapPin },
    { id: 'satellite', label: 'Satellite', icon: Eye }
  ];

  if (!userLocation) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Location Required</h3>
          <p className="text-gray-500">Enable location services to view safety map</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <MapPin className="h-8 w-8 mr-3 text-blue-600" />
          Safety Map
        </h1>
        
        <div className="flex items-center space-x-2">
          {mapViews.map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => setMapView(view.id as any)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                  mapView === view.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{view.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* AI Predictive Alerts */}
      {predictiveAlerts.length > 0 && (
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-6 border border-purple-200/50">
          <h3 className="text-lg font-semibold text-purple-900 mb-4 flex items-center">
            <Zap className="h-5 w-5 mr-2" />
            AI Safety Predictions
          </h3>
          
          <div className="space-y-3">
            {predictiveAlerts.map((alert) => (
              <div key={alert.id} className="bg-white/80 rounded-xl p-4 border border-purple-200/30">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-purple-900">{alert.message}</p>
                    <p className="text-sm text-purple-600 mt-1">Location: {alert.location}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      alert.confidence > 80 
                        ? 'bg-red-100 text-red-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {alert.confidence}% confidence
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Map Container */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden">
        <div className="h-96 bg-gradient-to-br from-blue-100 to-green-100 relative">
          {/* Simulated Map View */}
          <div className="absolute inset-0 opacity-60">
            <div className="w-full h-full bg-gradient-to-br from-green-400 via-blue-500 to-purple-600"></div>
          </div>
          
          {/* User Location Marker */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="relative">
              <div className="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                You
              </div>
            </div>
          </div>
          
          {/* Safety Zones */}
          {safetyZones.map((zone, index) => {
            const Icon = getZoneIcon(zone.type);
            const colors = getZoneColor(zone.type);
            
            return (
              <div
                key={zone.id}
                className="absolute z-20"
                style={{
                  top: `${30 + index * 20}%`,
                  left: `${20 + index * 25}%`
                }}
              >
                <div className={`p-2 rounded-lg border-2 ${colors} shadow-lg`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 bg-black/80 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                  {zone.name}
                </div>
              </div>
            );
          })}
          
          {/* Safe Path Overlay */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
            <defs>
              <linearGradient id="safePath" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#22C55E', stopOpacity: 0.8}} />
                <stop offset="100%" style={{stopColor: '#3B82F6', stopOpacity: 0.6}} />
              </linearGradient>
            </defs>
            <path
              d="M 50 200 Q 150 150 250 200 T 350 180"
              stroke="url(#safePath)"
              strokeWidth="6"
              fill="none"
              strokeDasharray="10,5"
              className="animate-pulse"
            />
          </svg>
          
          {/* Map Controls */}
          <div className="absolute bottom-4 right-4 bg-white/90 rounded-lg p-2 shadow-lg">
            <div className="flex flex-col space-y-2">
              <button className="p-2 hover:bg-gray-100 rounded text-gray-600">
                <Navigation className="h-4 w-4" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded text-gray-600">
                <Eye className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Safety Zones List */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Safety Zones</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {safetyZones.map((zone) => {
            const Icon = getZoneIcon(zone.type);
            const colors = getZoneColor(zone.type);
            
            return (
              <div key={zone.id} className={`p-4 rounded-xl border-2 ${colors}`}>
                <div className="flex items-start space-x-3">
                  <Icon className="h-5 w-5 mt-1" />
                  <div className="flex-1">
                    <h4 className="font-semibold">{zone.name}</h4>
                    <p className="text-sm mt-1 opacity-80">{zone.description}</p>
                    <p className="text-xs mt-2 opacity-60">
                      Radius: {zone.radius}m • Updated: {zone.lastUpdated.toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-200/50">
        <h3 className="text-lg font-semibold text-indigo-900 mb-4 flex items-center">
          <Zap className="h-5 w-5 mr-2" />
          AI Safety Insights
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {aiInsights.map((insight, index) => (
            <div key={index} className="bg-white/80 p-4 rounded-xl border border-indigo-200/30">
              <p className="text-sm text-indigo-800">{insight}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Map Legend</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <span>Safe Zones</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
            <span>Caution Areas</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <span>Danger Zones</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-2 bg-gradient-to-r from-green-500 to-blue-500 rounded"></div>
            <span>Safe Routes</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyMap;