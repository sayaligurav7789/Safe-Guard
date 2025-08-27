import React, { useState } from 'react';
import { Shield, Lock, Key, Eye, EyeOff, Smartphone, Wifi, Database } from 'lucide-react';

const SecuritySettings: React.FC = () => {
  const [encryptionEnabled, setEncryptionEnabled] = useState<boolean>(true);
  const [biometricsEnabled, setBiometricsEnabled] = useState<boolean>(false);
  const [autoLockTime, setAutoLockTime] = useState<number>(5);
  const [locationSharing, setLocationSharing] = useState<string>('trusted');
  const [dataRetention, setDataRetention] = useState<string>('30days');
  const [showEncryptionKey, setShowEncryptionKey] = useState<boolean>(false);

  const mockEncryptionKey = "AES-256-GCM-7f3a9b2c8e1d4567";

  const securityFeatures = [
    {
      id: 'encryption',
      name: 'End-to-End Encryption',
      description: 'All emergency data encrypted with AES-256',
      status: 'Active',
      icon: Lock,
      color: 'text-green-600'
    },
    {
      id: 'verification',
      name: 'Contact Verification',
      description: 'Prevents spoofed emergency alerts',
      status: 'Active',
      icon: Shield,
      color: 'text-blue-600'
    },
    {
      id: 'secure_storage',
      name: 'Local Data Storage',
      description: 'No sensitive data stored on external servers',
      status: 'Active',
      icon: Database,
      color: 'text-purple-600'
    },
    {
      id: 'network',
      name: 'Secure Transmission',
      description: 'HTTPS/TLS encrypted data transfer',
      status: 'Active',
      icon: Wifi,
      color: 'text-indigo-600'
    }
  ];

  const locationSharingOptions = [
    { value: 'none', label: 'Never', description: 'Location not shared (reduces functionality)' },
    { value: 'emergency', label: 'Emergency Only', description: 'Only during SOS alerts' },
    { value: 'trusted', label: 'Trusted Contacts', description: 'With verified emergency contacts' },
    { value: 'always', label: 'Always', description: 'Continuous sharing with all contacts' }
  ];

  const dataRetentionOptions = [
    { value: '7days', label: '7 Days' },
    { value: '30days', label: '30 Days' },
    { value: '90days', label: '90 Days' },
    { value: '1year', label: '1 Year' },
    { value: 'indefinite', label: 'Indefinite' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <Shield className="h-8 w-8 mr-3 text-blue-600" />
          Security Settings
        </h1>
        
        <div className="flex items-center space-x-2 bg-green-50 border border-green-200 rounded-full px-4 py-2">
          <Shield className="h-4 w-4 text-green-600" />
          <span className="text-sm font-medium text-green-800">Security Level: High</span>
        </div>
      </div>

      {/* Security Status Overview */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Features Status</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {securityFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.id} className="flex items-start space-x-3 p-4 bg-gray-50/50 rounded-xl">
                <div className="bg-white p-2 rounded-lg shadow-sm">
                  <Icon className={`h-5 w-5 ${feature.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-gray-900">{feature.name}</h4>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                      {feature.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Encryption Settings */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Lock className="h-5 w-5 mr-2 text-blue-600" />
          Data Encryption
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="flex-1">
              <h4 className="font-semibold text-blue-900">End-to-End Encryption</h4>
              <p className="text-sm text-blue-700">
                All emergency alerts and location data encrypted with AES-256-GCM
              </p>
            </div>
            <div className="flex items-center">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={encryptionEnabled}
                  onChange={(e) => setEncryptionEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>

          {encryptionEnabled && (
            <div className="p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">Encryption Key</h4>
                <button
                  onClick={() => setShowEncryptionKey(!showEncryptionKey)}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-800"
                >
                  {showEncryptionKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  <span className="text-sm">{showEncryptionKey ? 'Hide' : 'Show'}</span>
                </button>
              </div>
              <div className="bg-white p-3 rounded-lg border font-mono text-sm">
                {showEncryptionKey ? mockEncryptionKey : '••••••••••••••••••••••••'}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                This key is used to encrypt all your emergency data. Keep it secure.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Biometric Authentication */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Smartphone className="h-5 w-5 mr-2 text-green-600" />
          Authentication Settings
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">Biometric Authentication</h4>
              <p className="text-sm text-gray-600">
                Use fingerprint or face recognition for app access
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={biometricsEnabled}
                onChange={(e) => setBiometricsEnabled(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
            </label>
          </div>

          <div className="p-4 bg-gray-50 rounded-xl">
            <h4 className="font-medium text-gray-900 mb-2">Auto-Lock Timer</h4>
            <select
              value={autoLockTime}
              onChange={(e) => setAutoLockTime(Number(e.target.value))}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value={1}>1 minute</option>
              <option value={5}>5 minutes</option>
              <option value={15}>15 minutes</option>
              <option value={30}>30 minutes</option>
              <option value={0}>Never</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">
              App will lock automatically after this period of inactivity
            </p>
          </div>
        </div>
      </div>

      {/* Privacy Settings */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Eye className="h-5 w-5 mr-2 text-purple-600" />
          Privacy Settings
        </h3>
        
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-xl">
            <h4 className="font-medium text-gray-900 mb-3">Location Sharing</h4>
            <div className="space-y-2">
              {locationSharingOptions.map((option) => (
                <label key={option.value} className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="locationSharing"
                    value={option.value}
                    checked={locationSharing === option.value}
                    onChange={(e) => setLocationSharing(e.target.value)}
                    className="mt-1 w-4 h-4 text-purple-600 focus:ring-purple-500 border-gray-300"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{option.label}</p>
                    <p className="text-sm text-gray-600">{option.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-xl">
            <h4 className="font-medium text-gray-900 mb-3">Data Retention</h4>
            <select
              value={dataRetention}
              onChange={(e) => setDataRetention(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            >
              {dataRetentionOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">
              How long to keep emergency alert history and location data
            </p>
          </div>
        </div>
      </div>

      {/* Security Recommendations */}
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 border border-yellow-200/50">
        <h3 className="text-lg font-semibold text-yellow-900 mb-4 flex items-center">
          <Key className="h-5 w-5 mr-2" />
          Security Recommendations
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-medium text-yellow-800 mb-2">Strong Security</h4>
            <ul className="text-yellow-700 space-y-1">
              <li>• Enable biometric authentication</li>
              <li>• Use auto-lock with short timer</li>
              <li>• Regularly review emergency contacts</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-yellow-800 mb-2">Privacy Best Practices</h4>
            <ul className="text-yellow-700 space-y-1">
              <li>• Limit location sharing to emergency only</li>
              <li>• Set appropriate data retention period</li>
              <li>• Verify contact authenticity regularly</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Reset Security Settings */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-red-900 mb-4">Reset Security Settings</h3>
        <p className="text-red-700 mb-4">
          This will reset all security settings to default values and generate a new encryption key.
          Your emergency contacts and alert history will remain intact.
        </p>
        <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-xl font-semibold transition-all duration-200">
          Reset Security Settings
        </button>
      </div>
    </div>
  );
};

export default SecuritySettings;