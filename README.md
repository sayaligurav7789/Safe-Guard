# SafeGuard - Safety + Security + Accessibility Web Application

A comprehensive web-based safety application built for hackathons, featuring emergency alerts, AR navigation, and AI-powered safety predictions.

## 🚀 Features

### Safety & Emergency
- **Voice-Activated SOS**: Trigger emergency alerts using voice commands ("help", "emergency", "SOS")
- **Location Sharing**: Automatic GPS location sharing with encrypted transmission
- **Custom Emergency Messages**: Text or voice-recorded emergency details
- **Multiple Emergency Types**: Medical, safety threat, lost/stranded, general emergency

### Security  
- **End-to-End Encryption**: AES-256-GCM encryption for all emergency data
- **Digital Guardian System**: Verified emergency contacts only
- **Biometric Authentication**: Fingerprint/face recognition support
- **Secure Local Storage**: No sensitive data stored on external servers

### Accessibility
- **Voice Control**: Complete voice navigation and commands
- **AR Navigation Overlay**: Augmented reality-style safety path visualization
- **High Contrast Design**: Accessible color schemes and typography
- **Emergency-Optimized UI**: Large touch targets and clear visual hierarchy

### AI Features
- **Predictive Safety Alerts**: AI warns users before entering unsafe areas
- **Safe Route Optimization**: AI recommends safest paths based on real-time data
- **Intelligent Contact Management**: Priority-based alert distribution

## 🛠️ Technical Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Voice Recognition**: Web Speech API
- **Location Services**: Geolocation API
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design system

## 📱 Demo Scenario (3 minutes)

1. **Voice Activation** (30s)
   - Say "Emergency" to trigger SOS alert
   - Demonstrate voice navigation with "Dashboard", "Map"

2. **Emergency Alert** (60s)
   - Show custom message creation
   - Display encrypted data transmission
   - Verify contact notification system

3. **AR Navigation** (60s)
   - Enable AR overlay showing safe paths
   - Demonstrate hazard detection
   - Show AI predictive warnings

4. **Security Features** (30s)
   - Show encryption status
   - Demonstrate contact verification
   - Display privacy settings

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Modern web browser (Chrome/Edge recommended for voice features)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd safeguard-app
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open your browser and navigate to the provided local URL

### Browser Permissions Required
- **Location Access**: For emergency location sharing
- **Microphone Access**: For voice commands and voice messages
- **Camera Access**: For AR navigation features (optional)

## 🎯 Usage

### Voice Commands
- **"Help"**, **"Emergency"**, **"SOS"**: Trigger emergency alert
- **"Dashboard"**: Navigate to main dashboard
- **"Map"**: Open safety map view
- **"Contacts"**: Manage emergency contacts
- **"Settings"**: Open security settings

### Emergency Alert Process
1. Voice command or manual trigger
2. Location automatically captured
3. Data encrypted with AES-256
4. Alerts sent to priority-ordered contacts
5. Confirmation displayed to user

### AR Navigation
1. Enable camera access when prompted
2. Point device camera forward
3. Safe paths and hazards overlaid on camera view
4. AI predictions shown in real-time

## 🔒 Security Features

- **AES-256-GCM Encryption**: Military-grade encryption for all data
- **Local Storage**: Sensitive data never leaves your device
- **Contact Verification**: Prevents spoofed alerts
- **Biometric Locks**: Secure app access
- **HTTPS Only**: Encrypted data transmission

## 📊 Project Structure

```
src/
├── components/
│   ├── Dashboard.tsx          # Main dashboard with status overview
│   ├── VoiceControl.tsx       # Voice recognition and commands
│   ├── AROverlay.tsx          # Augmented reality navigation
│   ├── EmergencyPanel.tsx     # Emergency alert interface
│   ├── ContactsManager.tsx    # Emergency contacts management
│   ├── SafetyMap.tsx          # Safety zones and AI predictions
│   └── SecuritySettings.tsx   # Security and privacy controls
├── App.tsx                    # Main application component
├── main.tsx                   # Application entry point
└── index.css                  # Global styles and Tailwind
```

## 🎨 Design System

- **Colors**: Safety-focused palette (emergency red, safe green, warning yellow, trust blue)
- **Typography**: High contrast, accessible fonts
- **Spacing**: 8px grid system for consistency  
- **Components**: Modular, reusable design elements
- **Animations**: Subtle micro-interactions for feedback

## 🚨 Emergency Features

### SOS Alert System
- One-tap emergency button
- Voice activation with "SOS", "Help", "Emergency"
- Custom message recording
- Automatic location capture
- Encrypted transmission to all contacts

### Contact Management
- Priority-based contact ordering
- Multiple contact types (family, medical, authority)
- Contact verification system
- Bulk alert sending

## 🤖 AI Safety Intelligence

### Predictive Alerts
- Analyzes location patterns
- Warns of high-risk areas
- Confidence scoring (70-95%)
- Real-time safety recommendations

### Safe Route Planning
- AI-optimized path calculation
- Hazard avoidance routing
- Emergency exit identification
- Dynamic re-routing based on conditions

## 📱 Mobile Optimization

- Touch-friendly interface
- Responsive breakpoints
- Offline capability preparation
- Battery-optimized location tracking
- Emergency mode with simplified UI

## 🔧 Development

### Adding New Features
1. Create component in `src/components/`
2. Add to main navigation in `App.tsx`
3. Implement voice commands in `VoiceControl.tsx`
4. Update README with new features

### Testing Voice Features
- Use Chrome or Edge for best compatibility
- Allow microphone permissions
- Test in quiet environment
- Commands work in English

### Deployment Considerations
- HTTPS required for location and microphone access
- PWA setup for mobile installation
- Service worker for offline functionality
- Push notifications for alerts

## 🎯 Hackathon Tips

### Demo Preparation
1. Test all voice commands beforehand
2. Have backup demo data ready
3. Prepare 3-minute walkthrough script
4. Test in demo environment/network
5. Have screenshots ready if live demo fails

### Judge Presentation Points
- **Innovation**: AI-powered safety predictions
- **Technical Merit**: End-to-end encryption, voice control, AR
- **User Impact**: Life-saving emergency features
- **Accessibility**: Voice-first, inclusive design
- **Security**: Privacy-focused, encrypted communication

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes with tests
4. Submit pull request

## 📞 Support

For technical issues or questions:
- Check browser console for errors
- Verify microphone/location permissions
- Ensure HTTPS connection
- Test in supported browsers (Chrome, Edge, Safari)

---

**Built for Hackathons** • **Privacy-First** • **Life-Saving Technology**