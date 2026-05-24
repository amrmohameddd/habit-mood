// Quick validation check - run with: node validate-sensor-dashboard.js

const fs = require('fs');
const path = require('path');

const filesToCheck = [
  'src/services/sensorService.js',
  'src/hooks.js',
  'src/components/SensorCard.jsx',
  'src/components/SensorStatus.jsx',
  'src/components/SensorChart.jsx',
  'src/pages/SensorDashboard.jsx',
  'src/routes/AppRoutes.jsx',
  'src/components/NavbarComponents/NavbarLinks/NavbarLinks.jsx',
];

console.log('🔍 Validating Sensor Dashboard Files...\n');

let allValid = true;

filesToCheck.forEach(file => {
  const filePath = path.join(__dirname, 'client', file);
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Check for basic syntax issues
    const hasUnclosedBrace = (content.match(/{/g) || []).length !== (content.match(/}/g) || []).length;
    const hasUnclosedParen = (content.match(/\(/g) || []).length !== (content.match(/\)/g) || []).length;
    const hasUnclosedBracket = (content.match(/\[/g) || []).length !== (content.match(/\]/g) || []).length;
    
    if (hasUnclosedBrace || hasUnclosedParen || hasUnclosedBracket) {
      console.log(`❌ ${file} - Syntax Error Detected`);
      allValid = false;
    } else {
      console.log(`✅ ${file} - OK`);
    }
  } else {
    console.log(`❌ ${file} - FILE NOT FOUND`);
    allValid = false;
  }
});

if (allValid) {
  console.log('\n✨ All files validated successfully!');
  console.log('\nNext steps:');
  console.log('1. npm install (if needed)');
  console.log('2. npm run dev (to start development server)');
  console.log('3. Navigate to http://localhost:5173/sensor-dashboard');
} else {
  console.log('\n⚠️  Some files have issues. Please check above.');
}
