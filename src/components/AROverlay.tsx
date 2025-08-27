import React, { useState, useEffect } from 'react';
import { Navigation2, MapPin, AlertTriangle, Eye, Compass, Route } from 'lucide-react';

interface UserLocation {
  lat: number;
  lng: number;
  accuracy: number;
}

interface AROverlayProps {
  userLocation: UserLocation | null;
}

interface ARElement {
  id: string;
  type: 'safe_path' | 'hazard' | 'landmark' | 'exit';
  position: { x: number; y: number; z: number };
  label: string;
  distance: number;
  direction: number;
}

const AROverlay: React.FC<AROverlayProps> = ({ userLocation }) => {
  const [isARActive, setIsARActive] = useState<boolean>(false);
  const [compass, setCompass] = useState<number>(0);
  const [arElements, setArElements] = useState<ARElement[]>([]);
  const [cameraPermission, setCameraPermission] = useState<string>('prompt');

  // Mock AR elements for demonstration
  const mockARElements: ARElement[] = [
    {
      id: '1',
      type: 'safe_path',
      position: { x: 0, y: -10, z: -50 },
      label: 'Safe Route to Main Street',
      distance: 120,
      direction: 0
    },
    {
      id: '2',
      type: 'hazard',
      position: { x: 30, y: -5, z: -80 },
      label: 'Construction Zone - Avoid',
      distance: 200,
      direction: 45
    },
    {
      id: '3',
      type: 'landmark',
      position: { x: -20, y: -15, z: -100 },
      label: 'Police Station',
      distance: 300,
      direction: -30
    },
    {
      id: '4',
      type: 'exit',
      position: { x: 10, y: -12, z: -60 },
      label: 'Emergency Exit',
      distance: 150,
      direction: 15
    }
  ];

  useEffect(() => {
    setArElements(mockARElements);
    
    // Simulate compass heading changes
    const compassInterval = setInterval(() => {
      setCompass(prev => (prev + Math.random() * 10 - 5) % 360);
    }, 1000);

    return () => clearInterval(compassInterval);
  }, []);

  const requestCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      setCameraPermission('granted');
      setIsARActive(true);
      
      // Clean up stream
      stream.getTracks().forEach(track => track.stop());
    } catch (error) {
      console.error('Camera permission denied:', error);
      setCameraPermission('denied');
    }
  };

  const getElementIcon = (type: string) => {
    switch (type) {
      case 'safe_path': return Navigation2;
      case 'hazard': return AlertTriangle;
      case 'landmark': return MapPin;
      case 'exit': return Route;
      default: return MapPin;
    }
  };

  const getElementColor = (type: string) => {
    switch (type) {
      case 'safe_path': return 'text-green-400 border-green-400';
      case 'hazard': return 'text-red-400 border-red-400';
      case 'landmark': return 'text-blue-400 border-blue-400';
      case 'exit': return 'text-yellow-400 border-yellow-400';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  if (!userLocation) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Location Required</h3>
          <p className="text-gray-500">Enable location services to use AR navigation</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <Eye className="h-8 w-8 mr-3 text-blue-600" />
          AR Navigation
        </h1>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-gray-100 rounded-full px-4 py-2">
            <Compass className="h-4 w-4 text-gray-600" />
            <span className="text-sm font-mono">{compass.toFixed(0)}°</span>
          </div>
          
          <button
            onClick={() => setIsARActive(!isARActive)}
            disabled={cameraPermission === 'denied'}
            className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
              isARActive
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            {isARActive ? 'Stop AR' : 'Start AR'}
          </button>
        </div>
      </div>

      {/* AR Camera Permission */}
      {cameraPermission === 'prompt' && !isARActive && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Camera Access Required</h3>
          <p className="text-blue-700 mb-4">
            AR navigation requires camera access to overlay safety information on your real-world view.
          </p>
          <button
            onClick={requestCameraPermission}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full font-semibold"
          >
            Enable Camera
          </button>
        </div>
      )}

      {cameraPermission === 'denied' && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-red-900 mb-2">Camera Access Denied</h3>
          <p className="text-red-700">
            Please enable camera access in your browser settings to use AR navigation.
          </p>
        </div>
      )}

      {/* AR View Simulation */}
      {isARActive && cameraPermission === 'granted' && (
        <div className="relative bg-gray-900 rounded-2xl overflow-hidden h-96 border-4 border-blue-500">
          {/* Simulated camera view */}
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-gray-900/40">
            <div className="absolute inset-0 opacity-20">
              <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600"></div>
            </div>
          </div>

          {/* AR Elements Overlay */}
          <div className="absolute inset-0">
            {arElements.map((element) => {
              const Icon = getElementIcon(element.type);
              const colorClass = getElementColor(element.type);
              
              return (
                <div
                  key={element.id}
                  className="absolute transform transition-all duration-500"
                  style={{
                    left: `${50 + element.position.x / 2}%`,
                    top: `${50 + element.position.y / 2}%`,
                    transform: `translateX(-50%) translateY(-50%) scale(${1 - element.position.z / 200})`
                  }}
                >
                  <div className={`bg-black/80 backdrop-blur-sm rounded-lg p-3 border-2 ${colorClass} min-w-48`}>
                    <div className="flex items-center space-x-2">
                      <Icon className={`h-5 w-5 ${colorClass.split(' ')[0]}`} />
                      <div className="text-white">
                        <p className="font-semibold text-sm">{element.label}</p>
                        <p className="text-xs opacity-80">{element.distance}m away</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Direction indicator */}
                  <div className="flex justify-center mt-2">
                    <div className={`w-1 h-8 ${colorClass.split(' ')[0].replace('text', 'bg')} opacity-60`}></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Crosshair center */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 border-2 border-white rounded-full opacity-50">
              <div className="w-2 h-2 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
            </div>
          </div>

          {/* AR Status Overlay */}
          <div className="absolute top-4 left-4 right-4">
            <div className="bg-black/50 backdrop-blur-sm rounded-lg p-3 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">AR Active</span>
                </div>
                <div className="text-xs opacity-80">
                  {arElements.length} elements detected
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AR Elements List */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Detected Elements</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {arElements.map((element) => {
            const Icon = getElementIcon(element.type);
            const colorClass = getElementColor(element.type);
            
            return (
              <div key={element.id} className="flex items-center space-x-3 p-3 bg-gray-50/50 rounded-xl">
                <div className={`p-2 rounded-lg border-2 ${colorClass} bg-white/50`}>
                  <Icon className={`h-4 w-4 ${colorClass.split(' ')[0]}`} />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{element.label}</p>
                  <p className="text-sm text-gray-500">{element.distance}m • {element.direction}°</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Voice Commands for AR */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200/50">
        <h3 className="text-lg font-semibold text-purple-900 mb-4">AR Voice Commands</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium text-purple-800">"Navigate to [landmark]"</p>
            <p className="text-purple-600">Show directions to specific locations</p>
          </div>
          <div>
            <p className="font-medium text-purple-800">"Show hazards"</p>
            <p className="text-purple-600">Highlight dangerous areas</p>
          </div>
          <div>
            <p className="font-medium text-purple-800">"Find exit"</p>
            <p className="text-purple-600">Locate nearest emergency exits</p>
          </div>
          <div>
            <p className="font-medium text-purple-800">"Safe path"</p>
            <p className="text-purple-600">Display recommended safe routes</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AROverlay;