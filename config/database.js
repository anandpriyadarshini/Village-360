// config/database.js
const mongoose = require('mongoose');

// Database configuration
const DB_CONFIG = {
  development: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/village360_dev',
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      family: 4
    }
  },
  production: {
    uri: process.env.MONGODB_URI,
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 50,
      wtimeoutMS: 2500,
      useNewUrlParser: true
    }
  }
};

// Database connection function
const connectDatabase = async () => {
  try {
    const env = process.env.NODE_ENV || 'development';
    const config = DB_CONFIG[env];
    
    if (!config.uri) {
      throw new Error('MongoDB URI is not defined in environment variables');
    }
    
    const conn = await mongoose.connect(config.uri, config.options);
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);
    console.log(`Environment: ${env}`);
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('Database connection error:', err);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.log('Database disconnected');
    });
    
    mongoose.connection.on('reconnected', () => {
      console.log('Database reconnected');
    });
    
    // Graceful exit
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('Database connection closed through app termination');
      process.exit(0);
    });
    
    return conn;
    
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
};

// Database seeding function
const seedDatabase = async () => {
  const Village = require('../models/Village');
  
  try {
    // Check if database is already seeded
    const count = await Village.countDocuments();
    if (count > 0) {
      console.log('Database already contains village data');
      return;
    }
    
    console.log('Seeding database with sample village data...');
    
    const sampleVillages = [
      {
        name: {
          en: "Green Hills Village",
          hi: "हरी पहाड़ियों का गाँव",
          ta: "பச்சை மலைகள் கிராமம்",
          te: "పచ్చని కొండల గ్రామం"
        },
        code: "GHV001",
        state: "Telangana",
        district: "Hyderabad",
        block: "Serilingampally",
        population: 2500,
        area: 15.5,
        coordinates: {
          latitude: 17.3850,
          longitude: 78.4867
        },
        water: {
          qualityScore: 85,
          availabilityHours: 18,
          contaminationLevel: 15,
          sourceTypes: ["groundwater", "rainwater"],
          treatmentFacilities: true,
          storageCapacity: 50000,
          issues: ["Seasonal shortage", "Old pipeline leaks"],
          improvements: ["New treatment plant", "Pipeline renovation"]
        },
        agriculture: {
          cropYield: 78,
          soilQuality: 82,
          irrigationCoverage: 75,
          majorCrops: ["Rice", "Cotton", "Vegetables"],
          farmingTechnology: 65,
          organicFarming: 40,
          marketAccess: 70,
          climateDamageFrequency: 20,
          subsidiesReceived: 125000,
          issues: ["Market price volatility", "Pest management"],
          improvements: ["Drip irrigation", "Organic farming training"]
        },
        healthcare: {
          accessScore: 82,
          facilityDistance: 5,
          doctorAvailability: 70,
          medicineAvailability: 85,
          vaccinationCoverage: 92,
          maternalMortality: 2,
          childMortality: 1.5,
          commonDiseases: ["Diabetes", "Hypertension", "Respiratory issues"],
          preventiveProgramsActive: true,
          emergencyServices: false,
          issues: ["Specialist doctor shortage", "Emergency transport"],
          improvements: ["Ambulance service", "Telemedicine setup"]
        },
        education: {
          accessScore: 78,
          literacyRate: 85,
          schoolsCount: 3,
          teacherStudentRatio: 1.2,
          infrastructureQuality: 75,
          digitalLiteracy: 65,
          dropoutRate: 8,
          higherEducationAccess: 60,
          vocationalTraining: true,
          libraryAccess: true,
          issues: ["Digital divide", "Higher education access"],
          improvements: ["Computer lab", "Internet connectivity"]
        },
        infrastructure: {
          overallScore: 75,
          roadQuality: 80,
          electricityAvailability: 90,
          internetConnectivity: 60,
          publicTransport: 70,
          wasteManagement: 65,
          sanitationFacilities: 85,
          communityCenter: true,
          bankAccess: true,
          postOffice: true,
          issues: ["Internet speed", "Waste segregation"],
          improvements: ["Fiber optic cables", "Composting facility"]
        },
        dataCollector: "Village Development Officer",
        verificationStatus: "verified",
        verifiedBy: "District Collector",
        verifiedAt: new Date()
      },
      {
        name: {
          en: "Sunrise Village",
          hi: "सूर्योदय गाँव",
          ta: "சூர்யோதய கிராமம்",
          te: "సూర్యోదయ గ్రామం"
        },
        code: "SRV002",
        state: "Telangana",
        district: "Rangareddy",
        block: "Shamshabad",
        population: 1800,
        area: 12.3,
        coordinates: {
          latitude: 17.4065,
          longitude: 78.4772
        },
        water: {
          qualityScore: 72,
          availabilityHours: 14,
          contaminationLevel: 25,
          sourceTypes: ["groundwater", "piped_water"],
          treatmentFacilities: false,
          storageCapacity: 30000,
          issues: ["Water contamination", "Irregular supply"],
          improvements: ["Water testing facility", "Purification system"]
        },
        agriculture: {
          cropYield: 85,
          soilQuality: 78,
          irrigationCoverage: 80,
          majorCrops: ["Rice", "Maize", "Pulses"],
          farmingTechnology: 72,
          organicFarming: 55,
          marketAccess: 75,
          climateDamageFrequency: 15,
          subsidiesReceived: 150000,
          issues: ["Soil erosion", "Water logging"],
          improvements: ["Soil conservation", "Drainage system"]
        },
        healthcare: {
          accessScore: 79,
          facilityDistance: 3,
          doctorAvailability: 80,
          medicineAvailability: 75,
          vaccinationCoverage: 88,
          maternalMortality: 1.8,
          childMortality: 2.1,
          commonDiseases: ["Malaria", "Diarrhea", "Anemia"],
          preventiveProgramsActive: true,
          emergencyServices: true,
          issues: ["Medicine shortages", "Equipment maintenance"],
          improvements: ["Medical equipment upgrade", "Pharmacy expansion"]
        },
        education: {
          accessScore: 85,
          literacyRate: 88,
          schoolsCount: 4,
          teacherStudentRatio: 1.15,
          infrastructureQuality: 82,
          digitalLiteracy: 72,
          dropoutRate: 6,
          higherEducationAccess: 65,
          vocationalTraining: false,
          libraryAccess: true,
          issues: ["Vocational training", "Science lab equipment"],
          improvements: ["Skill development center", "Laboratory upgrade"]
        },
        infrastructure: {
          overallScore: 68,
          roadQuality: 65,
          electricityAvailability: 85,
          internetConnectivity: 55,
          publicTransport: 60,
          wasteManagement: 70,
          sanitationFacilities: 80,
          communityCenter: false,
          bankAccess: false,
          postOffice: true,
          issues: ["Road conditions", "Banking services"],
          improvements: ["Road repair", "Banking correspondent"]
        },
        dataCollector: "NGO Survey Team",
        verificationStatus: "verified",
        verifiedBy: "Block Development Officer",
        verifiedAt: new Date()
      },
      {
        name: {
          en: "Golden Valley Village",
          hi: "स्वर्ण घाटी गाँव",
          ta: "பொன் பள்ளத்தாக்கு கிராமம்",
          te: "బంగారు లోయ గ్రామం"
        },
        code: "GVV003",
        state: "Andhra Pradesh",
        district: "Krishna",
        block: "Machilipatnam",
        population: 3200,
        area: 20.8,
        coordinates: {
          latitude: 16.1875,
          longitude: 81.1389
        },
        water: {
          qualityScore: 68,
          availabilityHours: 12,
          contaminationLevel: 35,
          sourceTypes: ["surface_water", "groundwater"],
          treatmentFacilities: true,
          storageCapacity: 75000,
          issues: ["High fluoride content", "Summer shortages"],
          improvements: ["Reverse osmosis plant", "Bore well maintenance"]
        },
        agriculture: {
          cropYield: 92,
          soilQuality: 88,
          irrigationCoverage: 95,
          majorCrops: ["Paddy", "Sugarcane", "Coconut"],
          farmingTechnology: 80,
          organicFarming: 35,
          marketAccess: 85,
          climateDamageFrequency: 25,
          subsidiesReceived: 200000,
          issues: ["Cyclone damage", "Price fluctuations"],
          improvements: ["Crop insurance", "Cold storage facility"]
        },
        healthcare: {
          accessScore: 75,
          facilityDistance: 8,
          doctorAvailability: 65,
          medicineAvailability: 80,
          vaccinationCoverage: 90,
          maternalMortality: 3.2,
          childMortality: 2.8,
          commonDiseases: ["Vector-borne diseases", "Water-borne diseases"],
          preventiveProgramsActive: false,
          emergencyServices: false,
          issues: ["Distance to hospital", "Specialist consultations"],
          improvements: ["Mobile clinic", "Referral system"]
        },
        education: {
          accessScore: 70,
          literacyRate: 75,
          schoolsCount: 5,
          teacherStudentRatio: 1.4,
          infrastructureQuality: 68,
          digitalLiteracy: 45,
          dropoutRate: 12,
          higherEducationAccess: 50,
          vocationalTraining: true,
          libraryAccess: false,
          issues: ["Teacher shortage", "Digital infrastructure"],
          improvements: ["Teacher recruitment", "Digital classroom"]
        },
        infrastructure: {
          overallScore: 62,
          roadQuality: 55,
          electricityAvailability: 75,
          internetConnectivity: 40,
          publicTransport: 65,
          wasteManagement: 58,
          sanitationFacilities: 70,
          communityCenter: true,
          bankAccess: true,
          postOffice: false,
          issues: ["Road connectivity", "Power outages"],
          improvements: ["Highway connection", "Solar installation"]
        },
        dataCollector: "District Survey Team",
        verificationStatus: "pending"
      }
    ];
    
    await Village.insertMany(sampleVillages);
    console.log(`Successfully seeded ${sampleVillages.length} villages`);
    
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

// Export functions
module.exports = {
  connectDatabase,
  seedDatabase,
  DB_CONFIG
};