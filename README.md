# Village360 🏘️

**Empowering Rural Communities through Digital Solutions**

Village360 is a comprehensive web application designed to track, manage, and improve various aspects of rural village life including education, healthcare, infrastructure, and economic development.

## 🌟 Features

- **Education Tracking** - Monitor educational statistics and progress
- **Healthcare Management** - Track healthcare facilities and services
- **Economic Data** - Analyze village economic indicators
- **Infrastructure Monitoring** - Electricity, water, sanitation, and road connectivity
- **Waste Management** - Environmental tracking and management
- **Social Metrics** - Community social development indicators
- **Management Dashboard** - Centralized administration interface

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- MongoDB (for database functionality)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/anandpriyadarshini/Village-360.git 
   cd village
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Create .env file and add:
   MONGODB_URI=mongodb://localhost:27017/village360_dev
   PORT=3000
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Access the application**
   - Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
village/
├── public/                     # Frontend assets
│   ├── index.html             # Main landing page
│   ├── styles.css             # Global styles
│   ├── script.js              # Main JavaScript
│   ├── signin.html            # Authentication
│   ├── economics/             # Economic data module
│   ├── education/             # Education tracking
│   ├── electricity/           # Power infrastructure
│   ├── management/            # Admin dashboard
│   ├── roadconnectivity/      # Transportation data
│   ├── sanitation/            # Sanitation tracking
│   ├── social/                # Social metrics
│   ├── wastemanagement/       # Environmental management
│   └── water/                 # Water resources
├── config/                    # Configuration files
│   └── database.js           # Database configuration
├── server.js                 # Express server
└── package.json              # Dependencies and scripts
```

## 🏗️ Modules

### 📚 Education Module
- Track educational facilities
- Monitor student enrollment
- Analyze literacy rates
- **Data Source**: `andhra_pradesh_villages_education.csv`

### 🏥 Healthcare Module
- Healthcare facility mapping
- Medical services tracking
- Health statistics monitoring

### 💡 Infrastructure Modules

#### Electricity
- Power supply monitoring
- **Data Source**: `andhra_pradesh_villages_electricity_500.csv`

#### Water Management
- Clean water access tracking
- **Data Source**: `andhra_pradesh_villages_clean_water_500.csv`

#### Sanitation
- Sanitation facilities monitoring
- **Data Source**: `andhra_pradesh_villages_sanitation.csv`

#### Road Connectivity
- Transportation infrastructure tracking
- **Data Source**: `andhra_pradesh_villages_road_connectivity.csv`

### 🗑️ Waste Management
- Environmental monitoring
- **Data Source**: `andhra_pradesh_villages_waste_management.csv`

### 💰 Economics Module
- Economic indicators tracking
- **Data Source**: `andhra_pradesh_villages_economic.csv`

### 👥 Social Module
- Community development metrics
- **Data Source**: `andhra_pradesh_villages_social.csv`

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Development Server**: live-server
- **Data Format**: CSV files for village statistics

## 📊 Data Sources

The application uses CSV datasets containing information about villages in Andhra Pradesh, India, covering various development indicators.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 📧 Contact

For questions or support, please open an issue in the repository.

## 🙏 Acknowledgments

- Data sources from Andhra Pradesh village development programs
- Community contributors and testers

---

**Made with ❤️ for rural development**
 