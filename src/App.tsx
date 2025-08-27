import React, { useState, useEffect } from 'react';
import { Shield, MapPin, Users, AlertTriangle, Compass } from 'lucide-react';
import Dashboard from './components/Dashboard';
import VoiceControl from './components/VoiceControl';
import AROverlay from './components/AROverlay';
import EmergencyPanel from './components/EmergencyPanel';
import ContactsManager from './components/ContactsManager';
import SafetyMap from './components/SafetyMap';
import SecuritySettings from './components/SecuritySettings';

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

export interface SafetyAlert {
  id: string;
  type: 'emergency' | 'warning' | 'safe';
  message: string;
  location: UserLocation;
  timestamp: Date;
  contacts: string[];
}

function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([
    {
      id: '1',
      name: 'Sayali Gurav',
      phone: '+91 9309072166',
      email: 'sayligurab7789@gmail.com',
      relationship: 'Emergency Contact',
      priority: 1
    },
    {
      id: '2',
      name: 'Shankar Gurav',
      phone: '+91 7887771612',
      email: 'sayligurab7789@gmail.com',
      relationship: 'Authority',
      priority: 2
    }
  ]);
  const [recentAlerts, setRecentAlerts] = useState<SafetyAlert[]>([]);
  const [isEmergencyMode, setIsEmergencyMode] = useState<boolean>(false);

  // Initialize geolocation
  useEffect(() => {
    if (navigator.geolocation) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy
          });
        },
        (error) => {
          console.error('Location error:', error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );

      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  const handleVoiceCommand = (command: string) => {
    const lowerCommand = command.toLowerCase();

    if (lowerCommand.includes('emergency') || lowerCommand.includes('help') || lowerCommand.includes('sos')) {
      triggerEmergency('Voice-activated emergency alert');
    } else if (lowerCommand.includes('dashboard')) {
      setActiveTab('dashboard');
    } else if (lowerCommand.includes('map')) {
      setActiveTab('map');
    } else if (lowerCommand.includes('contacts')) {
      setActiveTab('contacts');
    } else if (lowerCommand.includes('settings')) {
      setActiveTab('security');
    }
  };

  const triggerEmergency = (message: string = 'Emergency alert triggered') => {
    if (!userLocation) {
      window.alert('Location not available. Please enable location services.');
      return;
    }

    setIsEmergencyMode(true);

    const newAlert: SafetyAlert = {
      id: Date.now().toString(),
      type: 'emergency',
      message,
      location: userLocation,
      timestamp: new Date(),
      contacts: emergencyContacts.map(c => c.id)
    };

    setRecentAlerts(prev => [newAlert, ...prev.slice(0, 9)]);

    // Simulate encrypted transmission
    console.log('🔐 Encrypting emergency data...');
    console.log('📡 Sending to trusted contacts:', emergencyContacts.map(c => c.name));
    console.log('📍 Location:', `${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}`);

    // Reset emergency mode after 30 seconds
    setTimeout(() => setIsEmergencyMode(false), 30000);

    // Show success notification
    setTimeout(() => {
      window.alert('Emergency alert sent successfully to all trusted contacts!');
    }, 2000);
  };

  const addEmergencyContact = (contact: Omit<EmergencyContact, 'id'>) => {
    const newContact = {
      ...contact,
      id: Date.now().toString()
    };
    setEmergencyContacts(prev => [...prev, newContact]);
  };

  const removeEmergencyContact = (id: string) => {
    setEmergencyContacts(prev => prev.filter(c => c.id !== id));
  };

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Shield },
    { id: 'emergency', label: 'Emergency', icon: AlertTriangle },
    { id: 'map', label: 'Safety Map', icon: MapPin },
    { id: 'ar', label: 'AR Navigation', icon: Compass },
    { id: 'contacts', label: 'Contacts', icon: Users },
    { id: 'security', label: 'Security', icon: Shield }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Emergency Mode Overlay */}
      {isEmergencyMode && (
        <div className="fixed inset-0 bg-red-500/20 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-2xl shadow-2xl border-4 border-red-500 animate-pulse">
            <div className="text-center">
              <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-red-600 mb-2">Emergency Mode Active</h2>
              <p className="text-gray-600">Alerts have been sent to your trusted contacts</p>
              <div className="flex items-center justify-center mt-4 text-sm text-gray-500">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-500 mr-2"></div>
                Transmitting encrypted location data...
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">SafeGuard</h1>
              {userLocation && (
                <div className="flex items-center text-sm text-gray-500">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>Location Active</span>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-4">
              <VoiceControl
                onCommand={handleVoiceCommand}
                isListening={isListening}
                setIsListening={setIsListening}
              />

              <button
                onClick={() => triggerEmergency('Manual emergency activation')}
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-semibold shadow-lg transition-all duration-200 transform hover:scale-105"
                aria-label="Emergency SOS Button"
              >
                SOS
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <nav className="w-64 bg-white/70 backdrop-blur-md border-r border-gray-200/50 min-h-screen">
          <div className="p-6">
            <div className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center px-4 py-3 text-left rounded-xl transition-all duration-200 ${
                      activeTab === item.id
                        ? 'bg-blue-500 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === 'dashboard' && (
            <Dashboard
              userLocation={userLocation}
              recentAlerts={recentAlerts}
              emergencyContacts={emergencyContacts}
              isListening={isListening}
            />
          )}

          {activeTab === 'emergency' && (
            <EmergencyPanel
              onTriggerEmergency={triggerEmergency}
              userLocation={userLocation}
              emergencyContacts={emergencyContacts}
            />
          )}

          {activeTab === 'map' && (
            <SafetyMap
              userLocation={userLocation}
              recentAlerts={recentAlerts}
            />
          )}

          {activeTab === 'ar' && (
            <AROverlay
              userLocation={userLocation}
            />
          )}

          {activeTab === 'contacts' && (
            <ContactsManager
              contacts={emergencyContacts}
              onAddContact={addEmergencyContact}
              onRemoveContact={removeEmergencyContact}
            />
          )}

          {activeTab === 'security' && (
            <SecuritySettings />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
